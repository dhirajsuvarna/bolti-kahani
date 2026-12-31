// Says a Hindi word with the browser's own voice. The other languages have no spoken help yet (`voice` in languages.ts).
export const say = (text: string): Promise<void> =>
  new Promise((done) => {
    const synth = window.speechSynthesis;
    if (!synth) return done();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'hi-IN';
    u.rate = 0.75;
    const voice = synth.getVoices().find((v) => /^hi/i.test(v.lang));
    if (voice) u.voice = voice;
    const end = () => {
      clearTimeout(limit);
      done();
    };
    const limit = setTimeout(end, 3500);
    u.onend = u.onerror = end;
    synth.cancel();
    synth.speak(u);
  });
// Browsers load their voices the first time they are asked for.
window.speechSynthesis?.getVoices();
