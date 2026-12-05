// Cermin Kata — audio: bunyi WebAudio tanpa file (ketuk, benar, salah, menang).
// Dibuat saat interaksi pertama; tombol 🔊/🔇 di HUD mematikan.
let audioCtx = null;

export function ensureAudio() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') void audioCtx.resume();
  } catch { /* tanpa suara: game tetap jalan */ }
}

function beep(freq, ms, type = 'sine', gain = 0.08) {
  if (!audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + ms / 1000);
    osc.connect(g).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + ms / 1000);
  } catch { /* abaikan */ }
}

export function playTap(muted) { if (!muted) { ensureAudio(); beep(520, 60, 'triangle'); } }
export function playGood(muted) {
  if (muted) return;
  ensureAudio();
  beep(660, 90); setTimeout(() => beep(880, 140), 90);
}
export function playBad(muted) {
  if (muted) return;
  ensureAudio();
  beep(180, 200, 'sawtooth', 0.06);
}
export function playWin(muted) {
  if (muted) return;
  ensureAudio();
  [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, 160), i * 120));
}
