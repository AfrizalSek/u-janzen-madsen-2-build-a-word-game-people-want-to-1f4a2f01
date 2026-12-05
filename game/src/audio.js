// Roda Kata Nusantara — audio: bunyi WebAudio tanpa file.
function tone(muted, freq, dur, type = 'sine', when = 0) {
  if (muted) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = tone.ctx || (tone.ctx = new Ctx());
    if (ctx.state === 'suspended') void ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.12, ctx.currentTime + when);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + when + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(ctx.currentTime + when);
    osc.stop(ctx.currentTime + when + dur);
  } catch { /* suara opsional */ }
}
export function playTap(muted) { tone(muted, 660, 0.07, 'sine'); }
export function playGood(muted) { tone(muted, 523, 0.12); tone(muted, 784, 0.16, 'sine', 0.09); }
export function playBad(muted) { tone(muted, 160, 0.18, 'square'); }
export function playWin(muted) {
  [523, 659, 784, 1047].forEach((f, i) => tone(muted, f, 0.18, 'sine', i * 0.11));
}
