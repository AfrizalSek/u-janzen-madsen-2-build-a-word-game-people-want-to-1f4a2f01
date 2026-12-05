// Cermin Kata — config: semua angka penyeimbang game di satu tempat.
export const GAME_TITLE = 'CERMIN KATA';
export const GAME_TAGLINE = 'Susun palindrom — kata yang terbaca sama dari depan dan belakang.';

// Ronde: target panjang palindrom naik 3 -> 5 -> 7 -> 9 huruf.
export const ROUND_LENGTHS = [3, 5, 7, 9];
export const LIVES = 3;
// Waktu total satu permainan (detik). Habis = game over.
export const TOTAL_TIME_SECONDS = 180;
// Jumlah huruf pengecoh di pool tiap ronde (di luar huruf target).
export const DISTRACTOR_COUNT = 3;
// Skor: tiap huruf target + bonus ronde bersih (tanpa salah susun).
export const POINTS_PER_LETTER = 100;
export const CLEAN_ROUND_BONUS = 50;
// Bonus kecepatan: sisa detik total x poin ini saat ronde selesai.
export const SPEED_POINTS_PER_SECOND = 2;

export const BEST_KEY = 'cermin-kata-best';
export const SHOT_PARAM = 'shot';

// Warna tema cermin (dipakai render.js + index.html).
export const COLORS = {
  bg: '#0d1b2a',
  panel: '#13293d',
  gold: '#ffd166',
  mirror: '#4cc9f0',
  ink: '#f4f1de',
  danger: '#ef476f',
  good: '#06d6a0',
};

// RNG deterministik (mulberry32) supaya ?seed=N mengulang ronde yang sama.
export function createSeededRandom(seed) {
  let a = seed >>> 0;
  return function nextRandom() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pickFrom(random, list) {
  return list[Math.floor(random() * list.length)];
}
