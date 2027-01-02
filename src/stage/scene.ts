// One scene picture, with simple ways to move the named groups in it.
// All distances are in scene units (the picture is 800 x 400), whatever size a character is drawn at.
import type { Pose } from '../../art/art.mjs';

export interface Place {
  x?: number;
  y?: number;
  size?: number;
  sx?: number;
  sy?: number;
  turn?: number;
  skew?: number;
  o?: number;
}
export interface Timing {
  delay?: number;
  easing?: string;
  loop?: boolean;
}

const PLACES = /^(day|wet|jungle|roof|fair|eve|pond|room)-1$/;

export class Scene {
  readonly svg: SVGSVGElement;
  private last = new Map<Element, Place>();
  private timers: ReturnType<typeof setTimeout>[] = [];

  constructor(markup: string) {
    this.svg = new DOMParser().parseFromString(markup, 'image/svg+xml').documentElement as unknown as SVGSVGElement;
    this.svg.setAttribute('preserveAspectRatio', 'xMidYMax meet');
    this.svg.setAttribute('aria-hidden', 'true');
    this.svg.querySelector('title')?.remove();
    this.widen();
  }

  /** Finds a group by id, or anything else in the picture by selector. */
  find(what: string): SVGElement {
    const found = this.svg.querySelector<SVGElement>(/^[a-z][\w-]*$/.test(what) ? `[id="${what}"]` : what);
    if (!found) throw new Error(`"${what}" is not in this scene`);
    return found;
  }
  findAll(selector: string): SVGElement[] {
    return [...this.svg.querySelectorAll<SVGElement>(selector)];
  }

  /** Adds a new drawing in front of everything, or just behind another part of the picture. */
  add(id: string, drawing: string, behind?: string): void {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.id = id;
    g.innerHTML = drawing;
    let before: Element | null = behind ? this.find(behind) : null;
    while (before && before.parentNode !== this.svg) before = before.parentElement;
    this.svg.insertBefore(g, before);
  }

  /** Redraws a group, for example in another pose. */
  draw(what: string, drawing: string): void {
    this.find(what).innerHTML = drawing;
  }

  /** Puts something in place at once. */
  set(what: string | SVGElement, place: Place): void {
    const e = typeof what === 'string' ? this.find(what) : what;
    Object.assign(e.style, this.frame(e, place));
    this.last.set(e, place);
  }
  hide(...what: string[]): void {
    for (const w of what) this.find(w).style.opacity = '0';
  }
  show(what: string, ms = 1, delay = 0): void {
    this.find(what).animate([{ opacity: 1 }], { duration: ms, delay, fill: 'forwards' });
  }
  fade(what: string, ms = 1, delay = 0): void {
    this.find(what).animate([{ opacity: 0 }], { duration: ms, delay, fill: 'forwards' });
  }

  /** Moves something through the given places. It starts from where it was last put. */
  move(
    what: string | SVGElement,
    places: Place[],
    ms: number,
    { delay = 0, easing = 'ease-in-out', loop = false }: Timing = {},
  ): void {
    const e = typeof what === 'string' ? this.find(what) : what;
    const from = this.last.get(e) ?? {};
    const fades = places.some((p) => p.o !== undefined);
    const frames = [
      { ...from, o: fades ? (from.o ?? Number(e.style.opacity || 1)) : undefined },
      ...places.map((p) => ({ ...p })),
    ];
    e.animate(
      frames.map((p) => this.frame(e, p)),
      { duration: ms, delay, easing, fill: 'forwards', iterations: loop ? Infinity : 1 },
    );
    if (!loop) this.last.set(e, places[places.length - 1]);
  }

  /** Walks with small steps from where it is to `x`. */
  walk(what: string, x: number, ms = 1500, delay = 0): void {
    const from = this.last.get(this.find(what)) ?? {};
    const start = from.x ?? 0;
    const steps = Math.max(4, Math.round(ms / 190));
    const places = Array.from({ length: steps }, (_, i) => ({
      ...from,
      x: start + ((x - start) * (i + 1)) / steps,
      y: (from.y ?? 0) - (i % 2 || i === steps - 1 ? 0 : 11),
    }));
    this.move(what, places, ms, { delay, easing: 'linear' });
  }

  hop(what: string, times: number, height = 40, ms = 400, delay = 0): void {
    const from = this.last.get(this.find(what)) ?? {};
    const y = from.y ?? 0;
    this.move(
      what,
      Array.from({ length: times }, () => [
        { ...from, y: y - height },
        { ...from, y },
      ]).flat(),
      ms * times,
      { delay },
    );
  }

  /** Swings something from side to side around the point where it hangs. */
  sway(what: string, degrees: number, ms: number, hangs = 0): void {
    const e = this.find(what);
    e.style.transformOrigin = `0px ${hangs}px`;
    const from = this.last.get(e) ?? {};
    this.move(
      e,
      [1, -1, 0.6, 0].map((k) => ({ ...from, turn: degrees * k })),
      ms,
    );
  }

  /** Grows something from nothing, with a small bounce. */
  pop(what: string, delay = 0): void {
    const from = this.last.get(this.find(what)) ?? {};
    this.set(what, { ...from, size: 0, o: 0 });
    this.move(
      what,
      [
        { ...from, size: 1.2, o: 1 },
        { ...from, size: 1, o: 1 },
      ],
      650,
      { delay },
    );
  }

  dance(what: string, character: (pose?: Pose) => string, ms = 2000, delay = 0): void {
    const beat = 250;
    for (let i = 0; i * beat < ms; i++)
      this.later(delay + i * beat, () =>
        this.draw(what, character(i % 2 ? { l: 150, r: 100, k: 1 } : { l: 100, r: 150, k: 1 })),
      );
    const from = this.last.get(this.find(what)) ?? {};
    const x = from.x ?? 0;
    const y = from.y ?? 0;
    const steps = Math.floor(ms / beat / 2);
    this.move(
      what,
      Array.from({ length: steps }, (_, i) => [
        { ...from, x: x + (i % 2 ? -14 : 14), y: y - 26 },
        { ...from, x, y },
      ]).flat(),
      ms,
      { delay },
    );
  }

  /** Turns the still rain into rain that keeps falling. */
  rainfall(what: string): void {
    const drops = this.find(what).innerHTML;
    const copy = (x: number, y: number) => `<g transform="translate(${x} ${y})">${drops}</g>`;
    this.draw(what, [-800, 0, 800].flatMap((x) => [0, -340, -680].map((y) => copy(x - y * 0.29, y))).join(''));
    this.move(what, [{ x: -99, y: 340 }], 850, { easing: 'linear', loop: true });
  }

  later(ms: number, run: () => void): void {
    this.timers.push(setTimeout(run, ms));
  }
  dispose(): void {
    this.timers.forEach(clearTimeout);
    this.svg.remove();
  }

  private frame(e: SVGElement, p: Place): Record<string, string> {
    const out: Record<string, string> = {};
    const { x = 0, y = 0, size = 1, sx = 1, sy = 1, turn = 0, skew = 0 } = p;
    const [across, down] = this.sizeOf(e);
    out.transform = `translate(${x / across}px, ${y / down}px) rotate(${turn}deg) skewX(${skew}deg) scale(${size * sx}, ${size * sy})`;
    if (p.o !== undefined) out.opacity = String(p.o);
    return out;
  }

  /** How much the picture has already scaled this group, across and down. Across is negative when it is flipped. */
  private sizeOf(e: Element): [number, number] {
    let across = 1;
    let down = 1;
    for (let p = e.parentElement; p && p !== (this.svg as Element); p = p.parentElement) {
      const [, sx = '1', sy = sx] =
        /scale\((-?[\d.]+)(?:[ ,]+(-?[\d.]+))?/.exec(p.getAttribute('transform') ?? '') ?? [];
      across *= Number(sx);
      down *= Number(sy);
    }
    return [across, down];
  }

  /** The pictures are 800 wide. Mirror the background on both sides, so that wide windows have no empty edges. */
  private widen(): void {
    const parts = [...this.svg.children];
    const named = parts.find((p) => PLACES.test(p.id));
    const back = named ? [named] : parts.filter((p) => p.tagName === 'rect' && p.getAttribute('width') === '800');
    const sky = named?.querySelector('rect') ?? back[0];
    if (!sky) return;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    const picture = back.map((b) => b.outerHTML.replace(/ id="[^"]*"/, '')).join('');
    const tiles = [
      'translate(-1598 0)',
      'translate(1 0) scale(-1 1)',
      'translate(1599 0) scale(-1 1)',
      'translate(1598 0)',
    ];
    g.innerHTML = `<rect x="-2400" y="-2400" width="5600" height="2402" fill="${sky.getAttribute('fill')}"/>${tiles.map((t) => `<g transform="${t}">${picture}</g>`).join('')}`;
    this.svg.prepend(g);
  }
}
