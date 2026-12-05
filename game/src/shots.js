// Cermin Kata — shots: pementasan 4 screenshot (cover, how-to, play, end).
// ?shot=cover|howto|play|end&seed=N menggambar satu adegan lalu menandai
// window.__shotReady. Semua adegan dari kode game yang sama, tanpa edit gambar.
import { lockWord, startRound } from './mechanics.js';

export function stageShot(name, state, renderer) {
  state.screen = 'title';
  if (name === 'cover') {
    // Judul + aturan + twist + satu ronde berjalan (KATAK setengah terisi).
    state.screen = 'play';
    state.roundIndex = 0;
    state.target = { word: 'KATAK', clue: 'Hewan amfibi yang melompat' };
    state.pool = [
      { id: 't0', letter: 'K', kind: 'letter', used: true },
      { id: 't1', letter: 'A', kind: 'letter', used: true },
      { id: 't2', letter: 'T', kind: 'letter', used: false },
      { id: 'd0', letter: 'S', kind: 'letter', used: false },
      { id: 'd1', letter: 'R', kind: 'letter', used: false },
      { id: 'd2', letter: 'B', kind: 'letter', used: false },
      { id: 'breaker', letter: 'X', kind: 'breaker', used: false },
    ];
    state.slots = ['K', 'A', ''];
    state.score = 250;
    state.feedback = { text: 'Cermin: KA·AK — satu huruf lagi: KATAK!', kind: 'good' };
    state.coverMode = true;
  } else if (name === 'howto') {
    state.screen = 'howto';
  } else if (name === 'play') {
    // Ronde 2 berjalan: MALAM hampir lengkap + feedback besar.
    state.screen = 'play';
    state.roundIndex = 1;
    state.score = 650;
    state.lives = 3;
    startRound(state);
    state.target = { word: 'MALAM', clue: 'Lawan dari siang' };
    // Paksa pool berisi huruf MALAM agar adegan konsisten.
    state.pool = [
      { id: 't0', letter: 'M', kind: 'letter', used: true },
      { id: 't1', letter: 'A', kind: 'letter', used: true },
      { id: 't2', letter: 'L', kind: 'letter', used: false },
      { id: 'd0', letter: 'S', kind: 'letter', used: false },
      { id: 'd1', letter: 'R', kind: 'letter', used: false },
      { id: 'd2', letter: 'B', kind: 'letter', used: false },
      { id: 'breaker', letter: 'X', kind: 'breaker', used: false },
    ];
    state.slots = ['M', 'A', ''];
    state.feedback = { text: 'Bagus! “MALAM” hampir jadi — ketuk L lalu KUNCI.', kind: 'good' };
  } else if (name === 'end') {
    // Layar akhir: menang, skor + kata terbaik terbaca besar.
    state.screen = 'play';
    state.roundIndex = 3;
    state.score = 2400;
    state.solvedCount = 3; // tiga cermin sebelumnya sudah selesai
    startRound(state);
    state.target = { word: 'MALAYALAM', clue: 'Bahasa di India Selatan' };
    state.pool = [
      { id: 't0', letter: 'M', kind: 'letter', used: true },
      { id: 't1', letter: 'A', kind: 'letter', used: true },
      { id: 't2', letter: 'L', kind: 'letter', used: true },
      { id: 't3', letter: 'A', kind: 'letter', used: true },
      { id: 't4', letter: 'Y', kind: 'letter', used: true },
      { id: 'd0', letter: 'S', kind: 'letter', used: false },
      { id: 'breaker', letter: 'X', kind: 'breaker', used: false },
    ];
    state.slots = ['M', 'A', 'L', 'A', 'Y'];
    lockWord(state); // menang -> layar end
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
