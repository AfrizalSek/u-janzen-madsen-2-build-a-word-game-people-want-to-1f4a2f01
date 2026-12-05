// Roda Kata Nusantara — mechanics: roda huruf, skor, progres tema, petunjuk.
// Satu tantangan = satu roda (5-7 huruf berbeda) + grid silang. Pemain ketuk
// huruf berurutan atau geser pointer membentuk kata, lalu CEK. Kata cocok =
// grid terisi + skor + pita pujian. Kata bonus (di luar grid, dari huruf roda)
// = +50. Petunjuk lampu membuka 1 huruf kata tersembunyi (maks 3/level).
import { BONUS_SCORE, HINTS_START, PRAISE, PROGRESS_KEY, THEME_ORDER } from './config.js';
import { getLevel, levelsOf } from './words.js';

export function createGameState() {
  return {
    screen: 'map', // map | howto | play | paused | end
    progress: loadProgress(),
    level: null,
    // roda: urutan huruf tampil (bisa diacak ACAK), pilihan = indeks roda
    wheelOrder: [],
    picked: [], // indeks ke wheelOrder, berurutan
    dragging: false,
    filled: {}, // "r,c" -> huruf (huruf benar yang sudah masuk)
    locked: {}, // "r,c" -> 'word' | 'hint'
    doneWords: new Set(), // kata grid yang sudah selesai
    doneBonus: new Set(), // kata ekstra yang sudah ditemukan
    score: 0,
    coins: 0,
    hintsLeft: HINTS_START, // pool GLOBAL seluruh game (tidak isi ulang per level)
    praiseIdx: 0,
    timeLeft: null,
    result: null, // 'win' | 'timeout' | null
    resultReason: '',
    muted: false,
    paused: false,
    shake: 0, // timestamp goyang terakhir
    ribbon: '', // pita pujian aktif
    ribbonAt: 0,
    feedback: { text: 'Ketuk huruf di roda berurutan — kata valid langsung masuk, tanpa tekan apa-apa.', kind: 'info' },
    lastFound: '', // kata terakhir yang ditemukan (untuk pita)
    unlockedTheme: null, // tema yang baru terbuka (layar SELAMAT!)
  };
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return { done: [] };
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.done)) return { done: [] };
    return { done: parsed.done.filter((id) => getLevel(id)) };
  } catch { return { done: [] }; }
}

export function saveProgress(progress) {
  try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); } catch { /* abaikan */ }
}

export function isDone(progress, id) { return progress.done.includes(id); }
export function themeDone(progress, theme) {
  return levelsOf(theme).every((l) => isDone(progress, l.id));
}
export function themeUnlocked(progress, theme) {
  if (theme === 'JAWA') return true;
  if (theme === 'KALIMANTAN') return themeDone(progress, 'JAWA');
  return themeDone(progress, 'KALIMANTAN');
}
export function currentLevelId(progress) {
  for (const theme of THEME_ORDER) {
    if (!themeUnlocked(progress, theme)) continue;
    const next = levelsOf(theme).find((l) => !isDone(progress, l.id));
    if (next) return next.id;
  }
  return null;
}
export function totalScore(progress) {
  return progress.done.reduce((sum, id) => {
    const l = getLevel(id);
    return sum + (l ? l.words.length * l.word_score + l.bonus_score : 0);
  }, 0);
}

export function cellsOf(word) {
  const out = [];
  for (let i = 0; i < word.word.length; i++) {
    out.push({
      r: word.r + (word.dir === 'down' ? i : 0),
      c: word.c + (word.dir === 'across' ? i : 0),
      ch: word.word[i],
    });
  }
  return out;
}

export function startLevel(state, id) {
  const level = getLevel(id);
  if (!level) return false;
  state.level = level;
  state.wheelOrder = level.wheel.split('');
  state.picked = [];
  state.dragging = false;
  state.filled = {};
  state.locked = {};
  state.doneWords = new Set();
  state.doneBonus = new Set();
  state.score = 0;
  state.coins = 0;
  // Petunjuk TIDAK diisi ulang: pool global (state.hintsLeft) dipertahankan
  // antar level — habis ya habis, sampai melengkapi 10 kata ekstra
  // satu level menambahnya 1.
  state.praiseIdx = 0;
  state.timeLeft = level.timer;
  state.result = null;
  state.resultReason = '';
  state.paused = false;
  state.ribbon = '';
  state.lastFound = '';
  state.unlockedTheme = null;
  state.screen = 'play';
  state.feedback = {
    text: level.hard
      ? `HARD MODE — roda 7 huruf, timer 05:00. ${level.words.length} kata tersembunyi + 10 kata ekstra (tiap ekstra = +50; lengkap 10/10 = +1 💡).`
      : `Roda ${level.wheel.length} huruf — bentuk ${level.words.length} kata tersembunyi + 10 kata ekstra (tiap ekstra = +50; lengkap 10/10 = +1 💡).`,
    kind: 'info',
  };
  return true;
}

export function pickedWord(state) {
  return state.picked.map((i) => state.wheelOrder[i]).join('');
}

// Ketuk / geser satu huruf roda (indeks ke wheelOrder). Sekali pakai per kata.
export function pickLetter(state, idx) {
  if (state.screen !== 'play' || !state.level || state.result) return false;
  if (state.picked.includes(idx)) return false;
  if (state.picked.length >= state.level.wheel.length) return false;
  state.picked.push(idx);
  return true;
}

export function unpickLast(state) {
  state.picked.pop();
}
export function clearPicked(state) { state.picked = []; }

// Acak posisi huruf roda (visual saja; hurufnya sama).
export function shuffleWheel(state) {
  if (!state.level) return;
  const order = state.wheelOrder.slice();
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  state.wheelOrder = order;
  state.picked = [];
}

// Petunjuk lampu: buka 1 huruf dari kata tersembunyi yang belum selesai.
export function useHint(state) {
  if (state.screen !== 'play' || !state.level || state.result) return 'none';
  if (state.hintsLeft <= 0) return 'empty';
  const todo = state.level.words.filter((w) => !state.doneWords.has(w.word));
  if (!todo.length) return 'none';
  const word = todo[0];
  const open = cellsOf(word).filter((cell) => !state.locked[`${cell.r},${cell.c}`]);
  if (!open.length) return 'none';
  const cell = open[Math.floor(Math.random() * open.length)];
  state.filled[`${cell.r},${cell.c}`] = cell.ch;
  state.locked[`${cell.r},${cell.c}`] = 'hint';
  state.hintsLeft -= 1;
  // Kalau petunjuk melengkapi kata, selesaikan kata itu.
  const done = cellsOf(word).every((c2) => state.filled[`${c2.r},${c2.c}`] === c2.ch);
  if (done) {
    completeWord(state, word);
    return 'word';
  }
  state.feedback = { text: `Petunjuk: huruf "${cell.ch}" terbuka di "${word.word.length} huruf". Sisa lampu (global): ${state.hintsLeft}.`, kind: 'info' };
  return 'ok';
}

function completeWord(state, word) {
  state.doneWords.add(word.word);
  for (const cell of cellsOf(word)) {
    state.filled[`${cell.r},${cell.c}`] = cell.ch;
    state.locked[`${cell.r},${cell.c}`] = 'word';
  }
  state.score += state.level.word_score;
  state.lastFound = word.word;
  state.ribbon = PRAISE[state.praiseIdx % PRAISE.length];
  state.praiseIdx += 1;
  state.ribbonAt = Date.now();
  state.feedback = {
    text: `${state.ribbon} "${word.word}" +${state.level.word_score}! ${state.doneWords.size}/${state.level.words.length} kata.`,
    kind: 'good',
  };
  if (state.doneWords.size === state.level.words.length) finishLevel(state);
}

function finishLevel(state) {
  state.score += state.level.bonus_score;
  state.result = 'win';
  state.resultReason = '';
  const theme = state.level.theme;
  const wasDone = themeDone(state.progress, theme);
  if (!state.progress.done.includes(state.level.id)) {
    state.progress.done.push(state.level.id);
    saveProgress(state.progress);
  }
  if (!wasDone && themeDone(state.progress, theme)) {
    const idx = THEME_ORDER.indexOf(theme);
    state.unlockedTheme = idx + 1 < THEME_ORDER.length ? THEME_ORDER[idx + 1] : null;
  }
  state.screen = 'end';
}

// Kata ekstra ditemukan: +50 skor. +1 petunjuk HANYA saat set 10 kata
// ekstra satu level lengkap (10/10) — sekali per level.
function completeBonus(state, word) {
  state.doneBonus.add(word);
  state.coins += BONUS_SCORE;
  state.score += BONUS_SCORE;
  const completedSet = state.doneBonus.size === state.level.bonus.length;
  if (completedSet) state.hintsLeft += 1;
  state.lastFound = word;
  state.ribbon = 'KATA EKSTRA!';
  state.ribbonAt = Date.now();
  state.feedback = completedSet
    ? { text: `KATA EKSTRA "${word}" +${BONUS_SCORE}! Ekstra 10/10 lengkap — +1 💡!`, kind: 'good' }
    : { text: `KATA EKSTRA "${word}" +${BONUS_SCORE}! Ekstra ${state.doneBonus.size}/${state.level.bonus.length} di tantangan ini.`, kind: 'good' };
}

// Panjang kata valid terpanjang level (grid + ekstra) — seleksi sepanjang
// ini yang tidak cocok pasti salah, jadi boleh langsung goyang + bersih.
export function maxValidLen(level) {
  let m = 0;
  for (const w of level.words) m = Math.max(m, w.word.length);
  for (const b of level.bonus) m = Math.max(m, b.length);
  return m;
}

// Submit OTOMATIS ala Words of Wonders: dipanggil tiap huruf baru terpilih
// (ketuk maupun geser). Kata valid langsung masuk; seleksi tidak valid
// dibiarkan (pemain bisa batalkan lewat ketuk huruf terakhir / geser balik);
// bila seleksi sudah sepanjang kata terpanjang level tapi tidak cocok,
// goyang + bersih otomatis. Hasil: 'word' | 'bonus' | 'done' | 'wrong' |
// 'pending' (belum putus) | 'none'.
// Aman dari bentrok prefix: validator menjamin tidak ada kata valid yang
// jadi prefix kata valid lain di level yang sama.
export function tryAutoSubmit(state) {
  if (state.screen !== 'play' || !state.level || state.result) return 'none';
  const word = pickedWord(state);
  if (word.length < 3) return 'pending';
  const gridWord = state.level.words.find((w) => w.word === word);
  if (gridWord) {
    state.picked = [];
    if (state.doneWords.has(word)) {
      state.feedback = { text: `"${word}" sudah selesai.`, kind: 'info' };
      return 'done';
    }
    completeWord(state, gridWord);
    return 'word';
  }
  if (state.level.bonus.includes(word)) {
    state.picked = [];
    if (state.doneBonus.has(word)) {
      state.feedback = { text: `Kata ekstra "${word}" sudah ditemukan.`, kind: 'info' };
      return 'done';
    }
    completeBonus(state, word);
    return 'bonus';
  }
  if (word.length >= maxValidLen(state.level)) {
    state.picked = [];
    state.shake = Date.now();
    state.feedback = { text: `"${word}" bukan kata tersembunyi — coba rangkai lagi dari roda.`, kind: 'bad' };
    return 'wrong';
  }
  return 'pending';
}

// Cek kata yang dirangkai dari roda. Hasil: 'word' | 'bonus' | 'wrong' | 'short' | 'done'.
// Dipakai lepas-geser (pointerup) dan tombol Enter: seleksi yang masih
// menggantung dianggap percobaan — salah = goyang + bersih.
export function submitPicked(state) {
  if (state.screen !== 'play' || !state.level || state.result) return 'none';
  const word = pickedWord(state);
  state.picked = [];
  if (word.length < 3) {
    state.feedback = { text: 'Kata terlalu pendek — rangkai minimal 3 huruf.', kind: 'info' };
    return 'short';
  }
  const gridWord = state.level.words.find((w) => w.word === word);
  if (gridWord) {
    if (state.doneWords.has(word)) {
      state.feedback = { text: `"${word}" sudah selesai.`, kind: 'info' };
      return 'done';
    }
    completeWord(state, gridWord);
    return 'word';
  }
  if (state.level.bonus.includes(word)) {
    if (state.doneBonus.has(word)) {
      state.feedback = { text: `Kata ekstra "${word}" sudah ditemukan.`, kind: 'info' };
      return 'done';
    }
    completeBonus(state, word);
    return 'bonus';
  }
  state.shake = Date.now();
  state.feedback = { text: `"${word}" bukan kata tersembunyi — coba rangkai lagi dari roda.`, kind: 'bad' };
  return 'wrong';
}

export function timeOut(state) {
  if (state.result) return;
  state.result = 'timeout';
  state.resultReason = 'Waktu habis — coba lagi!';
  state.screen = 'end';
}
