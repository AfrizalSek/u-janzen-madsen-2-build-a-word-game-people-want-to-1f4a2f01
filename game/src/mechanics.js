// Cermin Kata — mechanics: aturan inti palindrom + cermin + Cermin Pecah.
// Pemain hanya mengisi separuh kiri (+ huruf tengah). Cermin mengisi kanan
// secara simetris. Kunci jawaban: kata cermin harus sama dengan kata target
// dari petunjuk. Satu ubin "Cermin Pecah" (huruf X retak) merusak simetri:
// kalau dipakai, jawaban pasti gagal sampai dihapus.
import {
  CLEAN_ROUND_BONUS,
  DISTRACTOR_COUNT,
  LIVES,
  POINTS_PER_LETTER,
  ROUND_LENGTHS,
  SPEED_POINTS_PER_SECOND,
  TOTAL_TIME_SECONDS,
  createSeededRandom,
  pickFrom,
} from './config.js';
import { ALPHABET, PALINDROME_WORDS, isPalindrome } from './words.js';

export const BREAKER_LETTER = 'X'; // ubin Cermin Pecah
export const EMPTY_SLOT = '';

export function halfLength(wordLength) {
  return Math.ceil(wordLength / 2);
}

// Kata penuh dari slot kiri: slot + cerminannya (tanpa mengulang huruf tengah).
export function mirrorWord(slots) {
  const left = slots.join('');
  const mirror = slots.slice(0, -1).reverse().join('');
  return left + mirror;
}

export function createGameState(seed) {
  const random = createSeededRandom(seed);
  const state = {
    random,
    screen: 'title', // title | howto | play | paused | end
    roundIndex: 0,
    target: null, // { word, clue }
    pool: [], // { id, letter, kind: 'letter' | 'breaker', used }
    slots: [],
    lives: LIVES,
    score: 0,
    roundMistakes: 0,
    solvedCount: 0,
    bestWord: '',
    bestLength: 0,
    timeLeft: TOTAL_TIME_SECONDS,
    feedback: { text: 'Ketuk huruf di pool untuk mengisi cermin.', kind: 'info' },
    result: null, // 'win' | 'lose' | null
    resultReason: '',
    muted: false,
    paused: false,
  };
  startRound(state);
  return state;
}

// Pool ronde: huruf separuh kata target + pengecoh + satu ubin Cermin Pecah.
export function buildPool(random, targetWord) {
  const half = targetWord.slice(0, halfLength(targetWord.length)).split('');
  const tiles = half.map((letter, i) => ({ id: `t${i}`, letter, kind: 'letter', used: false }));
  const usedLetters = new Set(targetWord.split(''));
  const distractors = [];
  while (distractors.length < DISTRACTOR_COUNT) {
    const letter = ALPHABET[Math.floor(random() * ALPHABET.length)];
    if (!usedLetters.has(letter) && !distractors.includes(letter)) distractors.push(letter);
  }
  distractors.forEach((letter, i) => tiles.push({ id: `d${i}`, letter, kind: 'letter', used: false }));
  tiles.push({ id: 'breaker', letter: BREAKER_LETTER, kind: 'breaker', used: false });
  // Acak urutan ubin (Fisher-Yates).
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  return tiles;
}

export function startRound(state) {
  const length = ROUND_LENGTHS[state.roundIndex];
  state.target = pickFrom(state.random, PALINDROME_WORDS[length]);
  state.pool = buildPool(state.random, state.target.word);
  state.slots = Array(halfLength(length)).fill(EMPTY_SLOT);
  state.roundMistakes = 0;
  state.feedback = {
    text: `Ronde ${state.roundIndex + 1}: susun palindrom ${length} huruf. Petunjuk: ${state.target.clue}`,
    kind: 'info',
  };
}

export function placeLetter(state, tileId) {
  const tile = state.pool.find((t) => t.id === tileId);
  if (!tile || tile.used) return false;
  const emptyIndex = state.slots.indexOf(EMPTY_SLOT);
  if (emptyIndex === -1) {
    state.feedback = { text: 'Slot penuh — tekan KUNCI untuk memeriksa!', kind: 'warn' };
    return false;
  }
  state.slots[emptyIndex] = tile.kind === 'breaker' ? '✖' : tile.letter;
  tile.used = true;
  state.feedback = { text: `Cermin: ${mirrorWord(state.slots.map((s) => (s === '✖' ? '?' : s)))}`, kind: 'info' };
  return true;
}

export function removeLastLetter(state) {
  for (let i = state.slots.length - 1; i >= 0; i--) {
    if (state.slots[i] !== EMPTY_SLOT) {
      const letter = state.slots[i];
      state.slots[i] = EMPTY_SLOT;
      const tile = state.pool.find((t) => t.used && (t.letter === letter || (t.kind === 'breaker' && letter === '✖')));
      if (tile) tile.used = false;
      state.feedback = { text: 'Satu huruf dihapus.', kind: 'info' };
      return true;
    }
  }
  return false;
}

export function resetRoundSlots(state) {
  state.slots = Array(state.slots.length).fill(EMPTY_SLOT);
  state.pool.forEach((t) => { t.used = false; });
  state.feedback = { text: 'Slot dikosongkan. Susun lagi dari awal.', kind: 'info' };
}

// Kunci jawaban. Balikan: 'locked-incomplete' | 'locked-broken' | 'locked-wrong' | 'locked-right' | 'round-clear' | 'win' | 'lose'
export function lockWord(state) {
  if (state.slots.includes(EMPTY_SLOT)) {
    state.feedback = { text: 'Belum lengkap — isi semua slot kiri dulu!', kind: 'warn' };
    return 'locked-incomplete';
  }
  if (state.slots.includes('✖')) {
    state.roundMistakes++;
    state.lives -= 1;
    state.feedback = { text: 'CERMIN PECAH! Ubin ✖ merusak simetri. Nyawa −1.', kind: 'bad' };
    return loseLifeOrEnd(state, 'locked-broken');
  }
  const word = mirrorWord(state.slots);
  if (!isPalindrome(word) || word !== state.target.word) {
    state.roundMistakes++;
    state.lives -= 1;
    state.feedback = {
      text: `"${word}" bukan jawabannya. Petunjuk: ${state.target.clue} — Nyawa −1.`,
      kind: 'bad',
    };
    return loseLifeOrEnd(state, 'locked-wrong');
  }
  const speedBonus = Math.round(state.timeLeft * SPEED_POINTS_PER_SECOND);
  const gained = state.target.word.length * POINTS_PER_LETTER
    + (state.roundMistakes === 0 ? CLEAN_ROUND_BONUS : 0) + speedBonus;
  state.score += gained;
  state.solvedCount++;
  if (state.target.word.length > state.bestLength) {
    state.bestLength = state.target.word.length;
    state.bestWord = state.target.word;
  }
  if (state.roundIndex >= ROUND_LENGTHS.length - 1) {
    state.result = 'win';
    state.resultReason = 'Semua 4 cermin terpecahkan!';
    state.screen = 'end';
    state.feedback = { text: `MENANG! +${gained} poin.`, kind: 'good' };
    return 'win';
  }
  state.roundIndex++;
  startRound(state);
  state.feedback = { text: `CERMIN SEMPURNA! "${word}" +${gained} poin. Ronde ${state.roundIndex + 1} menanti.`, kind: 'good' };
  return 'round-clear';
}

function loseLifeOrEnd(state, kind) {
  if (state.lives <= 0) {
    state.result = 'lose';
    state.resultReason = 'Nyawa habis.';
    state.screen = 'end';
    return 'lose';
  }
  const failMessage = state.feedback;
  resetRoundSlots(state);
  state.feedback = failMessage;
  return kind;
}

export function timeOut(state) {
  state.result = 'lose';
  state.resultReason = 'Waktu habis.';
  state.screen = 'end';
  state.timeLeft = 0;
  state.feedback = { text: 'Waktu habis!', kind: 'bad' };
}

export function restartGame(state) {
  const fresh = createGameState(Math.floor(state.random() * 4294967296));
  Object.assign(state, fresh, { screen: 'play' });
}
