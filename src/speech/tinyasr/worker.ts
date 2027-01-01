// Runs TinyASR (https://github.com/dkaraush/tinyasr) away from the page, so that the animation stays smooth.
// With several cores, this same file also runs as the helpers that share the work.
import type { FromWorker, HeardWord, ToWorker } from './messages';

/** TinyASR's own functions, as described in its include/tinyasr.h. The numbers are places in its memory. */
interface Engine {
  memory: WebAssembly.Memory;
  __stack_pointer: WebAssembly.Global;
  __tls_size: WebAssembly.Global;
  __wasm_init_tls(at: number): void;
  tinyasr_alloc(bytes: number): number;
  tinyasr_dealloc(at: number, bytes: number): void;
  tinyasr_load(model: number, size: number, voice: number, voiceSize: number, why: number, whySize: number): number;
  tinyasr_free(model: number): void;
  tinyasr_set_parallel_for(model: number, run: number, user: number, cores: number): void;
  tinyasr_web_parallel_for(): number;
  tinyasr_web_task(task: number, context: number, i: number): void;
  tinyasr_file_new(model: number, language: number, beam: number, why: number, whySize: number): number;
  tinyasr_file_push(file: number, sound: number, samples: number): void;
  tinyasr_file_finish(file: number): void;
  tinyasr_file_next(file: number): number;
  tinyasr_file_free(file: number): void;
}
interface HelperStart {
  type: 'help';
  module: WebAssembly.Module;
  memory: WebAssembly.Memory;
  shared: Int32Array;
  stack: number;
  storage: number;
}
const scope = self as unknown as {
  onmessage: ((e: MessageEvent<ToWorker | HelperStart>) => void) | null;
  postMessage(message: FromWorker | 'up'): void;
};
const now = () => performance.now() / 1000;

// --- Sharing one step of the work between cores ---
// `shared` holds: step number, how many tasks, next task, helpers done, task, context.
const SPIN = 2000;
const STACK = 1 << 20;
const doTasks = (engine: Engine, shared: Int32Array) => {
  for (let i; (i = Atomics.add(shared, 2, 1)) < shared[1];) engine.tinyasr_web_task(shared[4], shared[5], i);
};

const help = ({ module, memory, shared, stack, storage }: HelperStart): never => {
  const engine = new WebAssembly.Instance(module, { env: { memory, now, parallel_for() {} } })
    .exports as unknown as Engine;
  engine.__stack_pointer.value = stack;
  engine.__wasm_init_tls(storage);
  scope.postMessage('up');
  for (let seen = 0; ;) {
    for (let k = 0; Atomics.load(shared, 0) === seen; k++) if (k > SPIN) Atomics.wait(shared, 0, seen);
    seen = Atomics.load(shared, 0);
    doTasks(engine, shared);
    Atomics.add(shared, 3, 1);
    Atomics.notify(shared, 3);
  }
};

const startWithCores = async (module: WebAssembly.Module, cores: number): Promise<Engine> => {
  const memory = new WebAssembly.Memory({ initial: 1024, maximum: 16384, shared: true });
  const shared = new Int32Array(new SharedArrayBuffer(64));
  const helpers: Worker[] = [];
  const share = (tasks: number, task: number, context: number) => {
    shared[1] = tasks;
    shared[4] = task;
    shared[5] = context;
    Atomics.store(shared, 2, 0);
    Atomics.store(shared, 3, 0);
    Atomics.add(shared, 0, 1);
    Atomics.notify(shared, 0);
    doTasks(engine, shared);
    for (let k = 0, done; (done = Atomics.load(shared, 3)) < helpers.length; k++)
      if (k > SPIN) Atomics.wait(shared, 3, done, 1);
  };
  const engine = new WebAssembly.Instance(module, { env: { memory, now, parallel_for: share } })
    .exports as unknown as Engine;
  const up = Array.from({ length: cores - 1 }, () => {
    const helper = new Worker(self.location.href, { type: 'module' });
    helpers.push(helper);
    return new Promise<void>((ready, fail) => {
      helper.onmessage = () => ready();
      helper.onerror = () => fail(new Error('a helper did not start'));
      setTimeout(() => fail(new Error('a helper was too slow to start')), 10_000);
      const start: HelperStart = {
        type: 'help',
        module,
        memory,
        shared,
        stack: engine.tinyasr_alloc(STACK) + STACK,
        storage: engine.tinyasr_alloc(engine.__tls_size.value as number),
      };
      helper.postMessage(start);
    });
  });
  try {
    await Promise.all(up);
  } catch (e) {
    helpers.forEach((helper) => helper.terminate());
    throw e;
  }
  return { ...engine, memory };
};

// --- Fetching ---
const fetched = async (address: string, onBytes: (bytes: number, all: number) => void): Promise<Uint8Array> => {
  // Kept on the device, so that the download happens once.
  const store = await caches.open('tinyasr').catch(() => null);
  let answer = await store?.match(address);
  if (!answer) {
    answer = await fetch(address);
    if (!answer.ok) throw new Error(`${address}: ${answer.status}`);
    const all = Number(answer.headers.get('content-length'));
    const parts: Uint8Array<ArrayBuffer>[] = [];
    let bytes = 0;
    for (const reader = answer.body!.getReader(); ;) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value);
      onBytes((bytes += value.length), all);
    }
    const whole = new Blob(parts);
    answer = new Response(whole);
    // A full disk only means downloading again next time.
    await store?.put(address, new Response(whole)).catch(() => {});
  }
  return new Uint8Array(await answer.arrayBuffer());
};
const unpacked = async (bytes: Uint8Array): Promise<Uint8Array> =>
  new Uint8Array(
    await new Response(
      new Blob([bytes as Uint8Array<ArrayBuffer>]).stream().pipeThrough(new DecompressionStream('gzip')),
    ).arrayBuffer(),
  );
const forgetOldVersions = async (folder: string) => {
  const store = await caches.open('tinyasr');
  for (const { url } of await store.keys()) if (!url.startsWith(folder)) await store.delete(url);
};

// --- Recognition ---
let engine: Engine | null = null;
let coresInUse = 1;
let model = 0;
let language = '';

const put = (bytes: Uint8Array): [number, number] => {
  const at = engine!.tinyasr_alloc(bytes.length);
  new Uint8Array(engine!.memory.buffer).set(bytes, at);
  return [at, bytes.length];
};
const text = (at: number): string => {
  const memory = new Uint8Array(engine!.memory.buffer);
  // `slice` copies, because text cannot be read straight from memory that cores share.
  return new TextDecoder().decode(memory.slice(at, memory.indexOf(0, at)));
};
/** Calls a function that returns 0 and writes the reason when it fails. */
const made = (make: (why: number, size: number) => number): number => {
  const [why, size] = put(new Uint8Array(512));
  const at = make(why, size);
  const reason = text(why);
  engine!.tinyasr_dealloc(why, size);
  if (!at) throw new Error(reason);
  return at;
};

const startEngine = async (folder: string, cores: number): Promise<void> => {
  const compile = async (name: string) => {
    const fast = await fetched(`${folder}/${name}-fast.wasm`, () => {});
    const works = WebAssembly.validate(fast as BufferSource);
    return WebAssembly.compile((works ? fast : await fetched(`${folder}/${name}.wasm`, () => {})) as BufferSource);
  };
  if (cores > 1 && self.crossOriginIsolated)
    try {
      engine = await startWithCores(await compile('cores'), cores);
      coresInUse = cores;
      return;
    } catch (e) {
      console.warn('Speech recognition will use one core', e);
    }
  const { exports } = await WebAssembly.instantiate(await compile('one-core'), { env: { now } });
  engine = exports as unknown as Engine;
};

const load = async (m: Extract<ToWorker, { type: 'load' }>): Promise<void> => {
  const [pack, voice] = await Promise.all([
    fetched(`${m.folder}/${m.pack}`, (bytes, all) => {
      if (all) scope.postMessage({ type: 'progress', percent: Math.floor((bytes / all) * 100) });
    }).then(unpacked),
    fetched(`${m.folder}/voice.bin`, () => {}).then(unpacked),
  ]);
  if (!engine) await startEngine(m.folder, m.cores);
  if (model) engine!.tinyasr_free(model);
  model = 0;
  const a = put(pack);
  const b = put(voice);
  try {
    model = made((why, size) => engine!.tinyasr_load(...a, ...b, why, size));
  } finally {
    engine!.tinyasr_dealloc(...a);
    engine!.tinyasr_dealloc(...b);
  }
  if (coresInUse > 1) engine!.tinyasr_set_parallel_for(model, engine!.tinyasr_web_parallel_for(), 0, coresInUse);
  language = m.language;
  await forgetOldVersions(m.folder).catch(() => {});
};

const hear = (sound: Float32Array): HeardWord[] => {
  const e = engine!;
  const code = put(new TextEncoder().encode(`${language}\0`));
  const file = made((why, size) => e.tinyasr_file_new(model, code[0], 1, why, size));
  const at = put(new Uint8Array(sound.buffer, sound.byteOffset, sound.byteLength));
  e.tinyasr_file_push(file, at[0], sound.length);
  e.tinyasr_file_finish(file);
  const words: HeardWord[] = [];
  for (let next; (next = e.tinyasr_file_next(file));) words.push(...(JSON.parse(text(next)) as HeardWord[]));
  e.tinyasr_file_free(file);
  e.tinyasr_dealloc(...at);
  e.tinyasr_dealloc(...code);
  return words;
};

// One thing at a time, in the order asked.
let queue: Promise<void> = Promise.resolve();
scope.onmessage = ({ data }) => {
  if (data.type === 'help') return help(data);
  queue = queue
    .then(async () => {
      if (data.type === 'load') {
        await load(data);
        scope.postMessage({ type: 'ready' });
      } else scope.postMessage({ type: 'heard', id: data.id, words: hear(data.sound) });
    })
    .catch((e: unknown) => scope.postMessage({ type: 'failed', why: String(e) }));
};
