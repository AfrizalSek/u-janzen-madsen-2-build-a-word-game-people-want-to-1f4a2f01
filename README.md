# Roda Kata Nusantara

[![Bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/AfrizalSek/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/AfrizalSek/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

[Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) — $100, 10 tempat, gratis.

Game kata gaya roda huruf edisi Nusantara: 3 tema (JAWA → KALIMANTAN → BALI)
× 5 tantangan = 15 level tervalidasi, 70 kata tentang budaya, kuliner, dan
tempat Indonesia. Tiap tema punya scene 3D full-screen sendiri (Borobudur
saat fajar, rumah Lamin di sungai senja, candi bentar + Gunung Agung),
tile putih di atas scene, dan roda huruf melingkar di bawah.

## Twist — Roda Huruf, Tanpa Petunjuk

**Tidak ada petunjuk mendatar/menurun.** Tiap tantangan menampilkan SATU
roda huruf melingkar berisi 5–7 huruf berbeda. Semua kata tersembunyi
hanya bisa dibentuk dari huruf roda itu (tiap huruf dipakai maksimal
1× per kata — dijamin oleh validator otomatis di `validate_levels.py`).
Ketuk huruf berurutan atau geser jari melewati huruf, tekan CEK: kata
cocok → grid terisi + pita **HEBAT / SUPER / LUAR BIASA**; kata salah →
goyang, tanpa skor. Kata bonus (dari huruf roda, di luar grid) tetap
berhadiah +50.

## Progres & Hard Mode

Tema berikut terbuka setelah 5 tantangan tema sebelumnya selesai
(tersimpan di localStorage), lengkap dengan layar **SELAMAT!** + kartu
landmark (Borobudur / Lamin / Candi Bentar). Tantangan 5 tiap tema =
**HARD MODE**: roda 7 huruf, kata 6–9 huruf, timer **05:00** — habis =
WAKTU HABIS, bisa ulang.

## Cara main

- Ketuk huruf di roda berurutan, atau geser jari melewati huruf (pointer
  drag); tiap huruf sekali pakai per kata
- Tekan **✓ CEK KATA** (atau lepas jari setelah menggeser) untuk mengecek
- **🔀 ACAK** = acak posisi huruf roda; **💡 PETUNJUK** = lampu membuka
  1 huruf kata tersembunyi (maks 3 per tantangan)
- Keyboard: A–Z pilih huruf, Enter = cek, Backspace = hapus, H = petunjuk,
  S = acak, P = jeda, M = bisu
- Touch-first: tombol besar, playable landscape di HP; auto-pause saat tab
  blur/hidden, ketuk LANJUT untuk lanjut

## Skor

| Tantangan | Kata | Per kata | Bonus selesai | Kata bonus | Total |
| --- | --- | --- | --- | --- | --- |
| Normal (1–4) | 4–5 | 100 | 250 | +50 | 650–750 |
| Hard (5) | 4–5 | 150 | 500 | +50 | 1100–1250 |

## Main

```sh
node serve.ts
# buka http://localhost:8080
```

Tanpa build, tanpa network — file statis di `game/` (scene lokal di
`game/scenes/`).

## Struktur

```
game/
  index.html            # halaman + gaya scene full-screen
  scenes/               # jawa.jpg, kalimantan.jpg, bali.jpg (lokal)
  src/
    config.js           # angka, kunci, warna, pujian
    words.js            # 15 level tervalidasi + tema & landmark
    mechanics.js        # aturan roda + progres tema + skor + petunjuk
    input.js            # ketuk + geser pointer roda + keyboard
    render.js           # gambar peta, grid putih, roda, kartu, akhir
    hud.js              # toast + flash
    audio.js            # bunyi WebAudio tanpa file
    shots.js            # pementasan 4 screenshot
    main.js             # boot + loop rAF + auto-pause
main.ts                 # entrypoint: tulis dossier.json
vendor/makefun-game.ts  # library dossier make.fun (tidak diubah)
screenshots/            # 1-cover, 2-howto, 3-play, 4-end (1280x720)
```
