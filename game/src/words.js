// Cermin Kata — words: daftar kata palindrom + petunjuknya, per panjang target.
// Semua kata di sini palindrom asli (terbaca sama depan/belakang). Kata 7-9 huruf
// memakai kata serapan yang umum dikenal, dengan petunjuk berbahasa Indonesia.
export const PALINDROME_WORDS = {
  3: [
    { word: 'APA', clue: 'Kata tanya — “... kabar?”' },
    { word: 'ADA', clue: 'Lawan dari tiada' },
    { word: 'OTO', clue: 'Mobil zaman dulu' },
    { word: 'INI', clue: 'Kata tunjuk untuk yang dekat' },
  ],
  5: [
    { word: 'KATAK', clue: 'Hewan amfibi yang melompat' },
    { word: 'MALAM', clue: 'Lawan dari siang' },
    { word: 'RADAR', clue: 'Alat pemindai pesawat di langit' },
    { word: 'KODOK', clue: 'Katak besar berkulit kasar' },
  ],
  7: [
    { word: 'ROTATOR', clue: 'Mesin yang berputar (serapan)' },
    { word: 'RACECAR', clue: 'Mobil balap (bahasa Inggris)' },
    { word: 'REVIVER', clue: 'Yang menghidupkan kembali' },
  ],
  9: [
    { word: 'MALAYALAM', clue: 'Bahasa di India Selatan' },
    { word: 'ROTAVATOR', clue: 'Mesin bajak yang berputar' },
  ],
};

// Huruf pengecoh: tidak pernah sama dengan huruf target ronde itu.
export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// Benar-benar palindrom? (pengaman: dipakai mechanics saat mengunci jawaban)
export function isPalindrome(word) {
  const w = String(word).toUpperCase().replace(/[^A-Z]/g, '');
  return w.length > 1 && w === [...w].reverse().join('');
}
