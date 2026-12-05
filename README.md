# 🪞 Cermin Kata — Susun Palindrom

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/AfrizalSek/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/AfrizalSek/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Game kata palindrom: susun kata yang terbaca sama dari depan dan belakang.
Baca petunjuk, ketuk huruf di pool untuk mengisi slot kiri — cermin mengisi
kanan secara simetris — lalu tekan **KUNCI**.

## Twist — 💥 Cermin Pecah

Satu ubin **X** retak di pool merusak simetri. Kalau terpakai, kata tidak bisa
jadi palindrom sampai dihapus dengan **HAPUS**.

## Ronde

Target palindrom naik tiap ronde: **3 → 5 → 7 → 9 huruf**
(KATAK, MALAM, ROTATOR, MALAYALAM, dan lainnya).
Nyawa 3, waktu 3 menit. Salah susun = nyawa −1.
Menang saat 4 cermin selesai; kalah saat nyawa habis atau waktu habis.
Skor = panjang kata × 100 + bonus ronde bersih + bonus kecepatan.
Kata terbaik tampil di layar akhir.

## Kontrol

- Ketuk tombol huruf / keyboard A–Z
- Enter = KUNCI, Backspace = HAPUS, R = RESET, P = jeda, M = bisu
- Touch-first: tombol besar, playable landscape di HP
- Auto-pause saat tab blur/hidden; ketuk LANJUT untuk lanjut

## Main

```sh
node serve.ts
# buka http://localhost:8080
```

Tanpa build, tanpa network — file statis di `game/`.

## Struktur

```
game/
  index.html            # halaman + gaya
  src/
    config.js           # angka penyeimbang + RNG seed
    words.js            # daftar palindrom + petunjuk
    mechanics.js        # aturan cermin + kunci jawaban + skor
    input.js            # keyboard + tombol sentuh
    render.js           # gambar semua layar ke DOM
    hud.js              # HUD angka besar + flash
    audio.js            # bunyi WebAudio tanpa file
    shots.js            # pementasan 4 screenshot
    main.js             # boot + loop rAF + auto-pause
main.ts                 # entrypoint: tulis dossier.json
vendor/makefun-game.ts  # library dossier make.fun (tidak diubah)
screenshots/            # 1-cover, 2-howto, 3-play, 4-end (1280x720)
```

## Kompetisi

[Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) — $100, 10 tempat, gratis. R2 5 Des 18:53 WIB, final 7 Des 03:00 WIB.

## Lisensi

MIT — lihat [LICENSE](LICENSE).
