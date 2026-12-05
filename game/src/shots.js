// Roda Kata Nusantara — shots: pementasan 4 screenshot.
// ?shot=cover|howto|play|end&seed=N menggambar satu adegan lalu menandai
// window.__shotReady. Semua adegan dari kode game yang sama, tanpa edit gambar.
import { getLevel } from './words.js';
import { pickLetter, startLevel, submitPicked } from './mechanics.js';

function pickWord(state, word) {
  for (const ch of word) {
    const idx = state.wheelOrder.findIndex((c, i) => c === ch && !state.picked.includes(i));
    if (idx >= 0) pickLetter(state, idx);
  }
  submitPicked(state);
}

export function stageShot(name, state, renderer) {
  if (name === 'cover') {
    // Layar main J1: scene Jawa + grid putih + roda + judul terbaca,
    // kata BATIK sudah selesai (hijau) + pita HEBAT.
    state.screen = 'map';
    state.progress = { done: [] };
    startLevel(state, 'J1');
    pickWord(state, 'BATIK');
    pickWord(state, 'SAKTI');
    // Pilih huruf K-I-T-A (kata KITA) tanpa submit — tampil di tengah roda.
    for (const ch of 'KITA') {
      const idx = state.wheelOrder.findIndex((c, i) => c === ch && !state.picked.includes(i));
      if (idx >= 0) pickLetter(state, idx);
    }
    state.feedback = { text: 'HEBAT! "SAKTI" +100! 2/5 kata. Rangkai KITA di roda — langsung masuk.', kind: 'good' };
  } else if (name === 'howto') {
    state.screen = 'howto';
  } else if (name === 'play') {
    // J3 tengah main: SERABI selesai, SARI terpilih sebagian.
    state.screen = 'map';
    state.progress = { done: ['J1', 'J2'] };
    startLevel(state, 'J3');
    pickWord(state, 'SERABI');
    for (const ch of 'SAR') {
      const idx = state.wheelOrder.findIndex((c, i) => c === ch && !state.picked.includes(i));
      if (idx >= 0) pickLetter(state, idx);
    }
    state.feedback = { text: 'HEBAT! "SERABI" +100! 1/5 kata. Lanjutkan SARI…', kind: 'good' };
  } else if (name === 'end') {
    // Jawa selesai penuh: SELAMAT! + kartu Borobudur + KALIMANTAN TERBUKA.
    state.screen = 'map';
    state.progress = { done: ['J1', 'J2', 'J3', 'J4'] };
    startLevel(state, 'J5');
    for (const w of getLevel('J5').words) pickWord(state, w.word);
    // Pita kata terakhir jangan menutupi teks skor di layar akhir.
    state.ribbon = '';
    state.ribbonAt = 0;
  } else {
    return;
  }
  let painted = 0;
  function paint() {
    try { renderer.draw(state); } catch { /* adegan tetap ditandai */ }
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}
