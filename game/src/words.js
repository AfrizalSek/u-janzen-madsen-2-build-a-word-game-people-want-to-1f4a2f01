// Roda Kata Nusantara — data level: 15 tantangan tervalidasi (3 tema x 5).
// Tiap kata grid & bonus: huruf BERBEDA, subset multiset roda level itu.
// Grid: setiap run mendatar/menurun panjang >=2 tepat satu kata grid.
// Dihasilkan dari levels.json (gen_levels.py + validate_levels.py).
export const LEVELS = [
 {
  "id": "J1",
  "theme": "JAWA",
  "num": 1,
  "hard": false,
  "wheel": "BATISK",
  "bonus": [
   "SITA",
   "BAKTI",
   "SAKIT",
   "SABIT",
   "SIKAT",
   "TAKSI",
   "BAIK",
   "IKAT",
   "TASIK",
   "TABIK"
  ],
  "rows": 5,
  "cols": 7,
  "word_score": 100,
  "bonus_score": 250,
  "timer": null,
  "words": [
   {
    "n": 1,
    "dir": "across",
    "word": "BISA",
    "r": 0,
    "c": 2,
    "clue": "Dapat; mampu melakukan"
   },
   {
    "n": 2,
    "dir": "down",
    "word": "SAKTI",
    "r": 0,
    "c": 4,
    "clue": "Punya kekuatan gaib"
   },
   {
    "n": 3,
    "dir": "down",
    "word": "TIBA",
    "r": 1,
    "c": 6,
    "clue": "Sampai; datang tiba-tiba"
   },
   {
    "n": 4,
    "dir": "across",
    "word": "BATIK",
    "r": 2,
    "c": 0,
    "clue": "Kain bermotif dengan canting"
   },
   {
    "n": 5,
    "dir": "across",
    "word": "KITA",
    "r": 4,
    "c": 3,
    "clue": "Kami semua; kita bersama"
   }
  ]
 },
 {
  "id": "J2",
  "theme": "JAWA",
  "num": 2,
  "hard": false,
  "wheel": "SURJAN",
  "bonus": [
   "JANUR",
   "ANJUR",
   "ARUS",
   "RUSA",
   "RUAS",
   "SARU",
   "SUAR",
   "ANU",
   "JAS",
   "NUR"
  ],
  "rows": 4,
  "cols": 7,
  "word_score": 100,
  "bonus_score": 250,
  "timer": null,
  "words": [
   {
    "n": 1,
    "dir": "down",
    "word": "NUSA",
    "r": 0,
    "c": 2,
    "clue": "Pulau; tanah air"
   },
   {
    "n": 2,
    "dir": "down",
    "word": "RANU",
    "r": 0,
    "c": 5,
    "clue": "Danau dalam bahasa Jawa kuno"
   },
   {
    "n": 3,
    "dir": "across",
    "word": "SURJAN",
    "r": 1,
    "c": 1,
    "clue": "Baju adat Jawa berkerah tegak"
   },
   {
    "n": 4,
    "dir": "across",
    "word": "UJAR",
    "r": 3,
    "c": 0,
    "clue": "Kata; ucapan"
   }
  ]
 },
 {
  "id": "J3",
  "theme": "JAWA",
  "num": 3,
  "hard": false,
  "wheel": "SERABI",
  "bonus": [
   "BERAS",
   "BARIS",
   "BESAR",
   "SERAI",
   "BIRAS",
   "SERBA",
   "SERI",
   "RIBA",
   "RASI",
   "BASI"
  ],
  "rows": 5,
  "cols": 8,
  "word_score": 100,
  "bonus_score": 250,
  "timer": null,
  "words": [
   {
    "n": 1,
    "dir": "down",
    "word": "BISA",
    "r": 0,
    "c": 0,
    "clue": "Dapat; mampu melakukan"
   },
   {
    "n": 2,
    "dir": "down",
    "word": "SARI",
    "r": 0,
    "c": 2,
    "clue": "Inti; bagian terbaik"
   },
   {
    "n": 3,
    "dir": "down",
    "word": "SEBAR",
    "r": 0,
    "c": 4,
    "clue": "Menyebarkan ke mana-mana"
   },
   {
    "n": 4,
    "dir": "across",
    "word": "SERABI",
    "r": 2,
    "c": 0,
    "clue": "Kue santan dari tepung beras"
   },
   {
    "n": 5,
    "dir": "across",
    "word": "RABI",
    "r": 4,
    "c": 4,
    "clue": "Menikah; pengantin (Jawa)"
   }
  ]
 },
 {
  "id": "J4",
  "theme": "JAWA",
  "num": 4,
  "hard": false,
  "wheel": "CANDIRU",
  "bonus": [
   "URAI",
   "DURIAN",
   "DUNIA",
   "RACUN",
   "RINDU",
   "DINAR",
   "INCAR",
   "RANDU",
   "CAIR",
   "DAUN"
  ],
  "rows": 7,
  "cols": 8,
  "word_score": 100,
  "bonus_score": 250,
  "timer": null,
  "words": [
   {
    "n": 1,
    "dir": "down",
    "word": "CARI",
    "r": 0,
    "c": 5,
    "clue": "Mencari sesuatu"
   },
   {
    "n": 2,
    "dir": "across",
    "word": "DANU",
    "r": 1,
    "c": 4,
    "clue": "Danau; nama raja kuno"
   },
   {
    "n": 3,
    "dir": "down",
    "word": "CANDU",
    "r": 2,
    "c": 2,
    "clue": "Zat yang membuat ketagihan"
   },
   {
    "n": 4,
    "dir": "across",
    "word": "CANDI",
    "r": 3,
    "c": 1,
    "clue": "Bangunan suci batu kuno"
   },
   {
    "n": 5,
    "dir": "across",
    "word": "NADI",
    "r": 5,
    "c": 0,
    "clue": "Denyut pembuluh darah"
   }
  ]
 },
 {
  "id": "J5",
  "theme": "JAWA",
  "num": 5,
  "hard": true,
  "wheel": "BANGKIT",
  "bonus": [
   "AKTING",
   "INGAT",
   "TIANG",
   "BATIN",
   "KABIN",
   "ANTI",
   "BAGI",
   "NABI",
   "NAIK",
   "TIGA"
  ],
  "rows": 6,
  "cols": 8,
  "word_score": 150,
  "bonus_score": 500,
  "timer": 300,
  "words": [
   {
    "n": 1,
    "dir": "across",
    "word": "GANTI",
    "r": 0,
    "c": 0,
    "clue": "Tukar; pengganti"
   },
   {
    "n": 2,
    "dir": "down",
    "word": "TANGKI",
    "r": 0,
    "c": 3,
    "clue": "Wadah besar untuk cairan"
   },
   {
    "n": 3,
    "dir": "across",
    "word": "BANGKIT",
    "r": 2,
    "c": 1,
    "clue": "Berdiri lagi; bangun kembali"
   },
   {
    "n": 4,
    "dir": "across",
    "word": "KITAB",
    "r": 5,
    "c": 2,
    "clue": "Buku suci; buku tua"
   }
  ]
 },
 {
  "id": "K1",
  "theme": "KALIMANTAN",
  "num": 1,
  "hard": false,
  "wheel": "KUTAIS",
  "bonus": [
   "KITA",
   "TIKUS",
   "KUAT",
   "SUKA",
   "IKUT",
   "SATU",
   "KASUT",
   "SIKUT",
   "TISU",
   "USIA"
  ],
  "rows": 5,
  "cols": 5,
  "word_score": 100,
  "bonus_score": 250,
  "timer": null,
  "words": [
   {
    "n": 1,
    "dir": "down",
    "word": "TUKAS",
    "r": 0,
    "c": 1,
    "clue": "Menjawab dengan tajam"
   },
   {
    "n": 2,
    "dir": "down",
    "word": "KISTA",
    "r": 0,
    "c": 4,
    "clue": "Benjolan berisi cairan"
   },
   {
    "n": 3,
    "dir": "across",
    "word": "KUTAI",
    "r": 1,
    "c": 0,
    "clue": "Kerajaan tertua di Kalimantan"
   },
   {
    "n": 4,
    "dir": "across",
    "word": "SAKIT",
    "r": 3,
    "c": 0,
    "clue": "Tidak sehat; nyeri"
   }
  ]
 },
 {
  "id": "K2",
  "theme": "KALIMANTAN",
  "num": 2,
  "hard": false,
  "wheel": "LAMINS",
  "bonus": [
   "LAIN",
   "LIMAS",
   "MISAL",
   "SALIM",
   "SILAM",
   "ALIM",
   "AMIN",
   "ASLI",
   "IMAN",
   "NASI"
  ],
  "rows": 9,
  "cols": 5,
  "word_score": 100,
  "bonus_score": 250,
  "timer": null,
  "words": [
   {
    "n": 1,
    "dir": "down",
    "word": "SALIN",
    "r": 0,
    "c": 0,
    "clue": "Menyalin; mengganti pakaian"
   },
   {
    "n": 2,
    "dir": "across",
    "word": "LAMIN",
    "r": 2,
    "c": 0,
    "clue": "Rumah panjang suku Dayak"
   },
   {
    "n": 3,
    "dir": "across",
    "word": "NILAM",
    "r": 4,
    "c": 0,
    "clue": "Tanaman penghasil minyak wangi"
   },
   {
    "n": 4,
    "dir": "down",
    "word": "ISLAM",
    "r": 4,
    "c": 1,
    "clue": "Agama yang dianut mayoritas"
   },
   {
    "n": 5,
    "dir": "down",
    "word": "MANIS",
    "r": 4,
    "c": 4,
    "clue": "Rasa seperti gula"
   }
  ]
 },
 {
  "id": "K3",
  "theme": "KALIMANTAN",
  "num": 3,
  "hard": false,
  "wheel": "PUNASER",
  "bonus": [
   "PARU",
   "SERUPA",
   "SERUAN",
   "NAPSU",
   "PERAN",
   "PUSAR",
   "SENAR",
   "SAPU",
   "RUPA",
   "PENA"
  ],
  "rows": 8,
  "cols": 7,
  "word_score": 100,
  "bonus_score": 250,
  "timer": null,
  "words": [
   {
    "n": 1,
    "dir": "down",
    "word": "PASER",
    "r": 0,
    "c": 3,
    "clue": "Suku di Kalimantan Timur"
   },
   {
    "n": 2,
    "dir": "across",
    "word": "PESAN",
    "r": 1,
    "c": 0,
    "clue": "Berita yang disampaikan"
   },
   {
    "n": 2,
    "dir": "down",
    "word": "PUNAS",
    "r": 1,
    "c": 0,
    "clue": "Menghapus; mengusap bersih"
   },
   {
    "n": 3,
    "dir": "across",
    "word": "PERAS",
    "r": 3,
    "c": 2,
    "clue": "Memeras untuk mengambil airnya"
   },
   {
    "n": 4,
    "dir": "down",
    "word": "SUPER",
    "r": 3,
    "c": 6,
    "clue": "Luar biasa hebat"
   }
  ]
 },
 {
  "id": "K4",
  "theme": "KALIMANTAN",
  "num": 4,
  "hard": false,
  "wheel": "BERAUT",
  "bonus": [
   "BETA",
   "BATU",
   "BARU",
   "TEBAR",
   "TABUR",
   "BUAT",
   "REBUT",
   "RAUT",
   "RATU",
   "ATUR"
  ],
  "rows": 6,
  "cols": 7,
  "word_score": 100,
  "bonus_score": 250,
  "timer": null,
  "words": [
   {
    "n": 1,
    "dir": "down",
    "word": "RUTE",
    "r": 0,
    "c": 0,
    "clue": "Jalur perjalanan"
   },
   {
    "n": 2,
    "dir": "down",
    "word": "BARET",
    "r": 1,
    "c": 3,
    "clue": "Goresan tipis di permukaan"
   },
   {
    "n": 3,
    "dir": "down",
    "word": "BERAT",
    "r": 1,
    "c": 5,
    "clue": "Berbobot; sulit dipikul"
   },
   {
    "n": 4,
    "dir": "across",
    "word": "TUBA",
    "r": 2,
    "c": 0,
    "clue": "Racun ikan dari tumbuhan"
   },
   {
    "n": 5,
    "dir": "across",
    "word": "BERAU",
    "r": 4,
    "c": 2,
    "clue": "Kabupaten di Kalimantan Timur"
   }
  ]
 },
 {
  "id": "K5",
  "theme": "KALIMANTAN",
  "num": 5,
  "hard": true,
  "wheel": "SORBANT",
  "bonus": [
   "SOBAT",
   "ROTAN",
   "SANTO",
   "BOSAN",
   "OBAT",
   "NOTA",
   "RONA",
   "BROS",
   "ABON",
   "NOBAR"
  ],
  "rows": 9,
  "cols": 6,
  "word_score": 150,
  "bonus_score": 500,
  "timer": 300,
  "words": [
   {
    "n": 1,
    "dir": "down",
    "word": "BARON",
    "r": 0,
    "c": 4,
    "clue": "Gelar bangsawan"
   },
   {
    "n": 2,
    "dir": "across",
    "word": "SORBAN",
    "r": 1,
    "c": 0,
    "clue": "Kain lilit kepala"
   },
   {
    "n": 3,
    "dir": "across",
    "word": "BATON",
    "r": 4,
    "c": 0,
    "clue": "Tongkat komando; tongkat estafet"
   },
   {
    "n": 3,
    "dir": "down",
    "word": "BOTAN",
    "r": 4,
    "c": 0,
    "clue": "Berhubungan dengan tumbuhan"
   }
  ]
 },
 {
  "id": "B1",
  "theme": "BALI",
  "num": 1,
  "hard": false,
  "wheel": "KUTACE",
  "bonus": [
   "TEKA",
   "CETAK",
   "TAUKE",
   "KECUT",
   "KAU",
   "AKTE",
   "CEKAT",
   "KUE",
   "EKA",
   "AKUT"
  ],
  "rows": 5,
  "cols": 6,
  "word_score": 100,
  "bonus_score": 250,
  "timer": null,
  "words": [
   {
    "n": 1,
    "dir": "down",
    "word": "CUKA",
    "r": 0,
    "c": 5,
    "clue": "Cairan asam untuk masakan"
   },
   {
    "n": 2,
    "dir": "across",
    "word": "CUEK",
    "r": 1,
    "c": 0,
    "clue": "Acuh tak acuh; tidak peduli"
   },
   {
    "n": 3,
    "dir": "down",
    "word": "KUTA",
    "r": 1,
    "c": 3,
    "clue": "Pantai ramai di Bali selatan"
   },
   {
    "n": 4,
    "dir": "across",
    "word": "KETUA",
    "r": 3,
    "c": 1,
    "clue": "Pemimpin kelompok"
   }
  ]
 },
 {
  "id": "B2",
  "theme": "BALI",
  "num": 2,
  "hard": false,
  "wheel": "PENDARI",
  "bonus": [
   "ANDI",
   "INDERA",
   "PENARI",
   "DEPAN",
   "DERAI",
   "RADEN",
   "PANDIR",
   "DIARE",
   "EDAN",
   "PRIA"
  ],
  "rows": 8,
  "cols": 8,
  "word_score": 100,
  "bonus_score": 250,
  "timer": null,
  "words": [
   {
    "n": 1,
    "dir": "across",
    "word": "NADIR",
    "r": 0,
    "c": 0,
    "clue": "Titik terendah"
   },
   {
    "n": 2,
    "dir": "down",
    "word": "RENDA",
    "r": 0,
    "c": 4,
    "clue": "Kain berenda halus"
   },
   {
    "n": 3,
    "dir": "across",
    "word": "PENDAR",
    "r": 2,
    "c": 2,
    "clue": "Cahaya yang memancar"
   },
   {
    "n": 4,
    "dir": "across",
    "word": "PANDE",
    "r": 4,
    "c": 3,
    "clue": "Tukang besi; pandai besi"
   },
   {
    "n": 4,
    "dir": "down",
    "word": "PADI",
    "r": 4,
    "c": 3,
    "clue": "Tanaman penghasil beras"
   }
  ]
 },
 {
  "id": "B3",
  "theme": "BALI",
  "num": 3,
  "hard": false,
  "wheel": "JANUREG",
  "bonus": [
   "RANGU",
   "JURANG",
   "JERANG",
   "RUANG",
   "JUANG",
   "ANGUR",
   "ERANG",
   "GARU",
   "UANG",
   "REGU"
  ],
  "rows": 6,
  "cols": 7,
  "word_score": 100,
  "bonus_score": 250,
  "timer": null,
  "words": [
   {
    "n": 1,
    "dir": "across",
    "word": "REJANG",
    "r": 0,
    "c": 1,
    "clue": "Tarian suci perempuan Bali"
   },
   {
    "n": 2,
    "dir": "down",
    "word": "JANUR",
    "r": 0,
    "c": 3,
    "clue": "Daun kelapa muda untuk upacara"
   },
   {
    "n": 3,
    "dir": "across",
    "word": "JENAR",
    "r": 2,
    "c": 1,
    "clue": "Kuning (bahasa Jawa kuno)"
   },
   {
    "n": 4,
    "dir": "down",
    "word": "RAGU",
    "r": 2,
    "c": 5,
    "clue": "Tidak yakin; bimbang"
   },
   {
    "n": 5,
    "dir": "across",
    "word": "UJAR",
    "r": 4,
    "c": 0,
    "clue": "Kata; ucapan"
   }
  ]
 },
 {
  "id": "B4",
  "theme": "BALI",
  "num": 4,
  "hard": false,
  "wheel": "WAKILSU",
  "bonus": [
   "WALI",
   "KUALI",
   "LUKIS",
   "SILAU",
   "LUWAK",
   "IKLAS",
   "LAKI",
   "LAUK",
   "LUKA",
   "SAKU"
  ],
  "rows": 7,
  "cols": 7,
  "word_score": 100,
  "bonus_score": 250,
  "timer": null,
  "words": [
   {
    "n": 1,
    "dir": "down",
    "word": "LAKU",
    "r": 0,
    "c": 0,
    "clue": "Berjalan; berlaku"
   },
   {
    "n": 2,
    "dir": "down",
    "word": "KILAU",
    "r": 1,
    "c": 3,
    "clue": "Berkilau; bersinar"
   },
   {
    "n": 3,
    "dir": "across",
    "word": "KALIS",
    "r": 2,
    "c": 0,
    "clue": "Kebal; tidak tembus"
   },
   {
    "n": 4,
    "dir": "down",
    "word": "KILAS",
    "r": 2,
    "c": 6,
    "clue": "Sekilas; kilatan cepat"
   },
   {
    "n": 5,
    "dir": "across",
    "word": "WAKIL",
    "r": 4,
    "c": 2,
    "clue": "Orang yang mewakili"
   }
  ]
 },
 {
  "id": "B5",
  "theme": "BALI",
  "num": 5,
  "hard": true,
  "wheel": "BESAKIH",
  "bonus": [
   "SEBAIK",
   "KIBAS",
   "KISAH",
   "HISAB",
   "KESAH",
   "BIAS",
   "HIAS",
   "KEBAS",
   "SEKA",
   "ASIH"
  ],
  "rows": 5,
  "cols": 7,
  "word_score": 150,
  "bonus_score": 500,
  "timer": 300,
  "words": [
   {
    "n": 1,
    "dir": "across",
    "word": "HABIS",
    "r": 0,
    "c": 0,
    "clue": "Sudah tidak ada lagi"
   },
   {
    "n": 2,
    "dir": "down",
    "word": "BEKAS",
    "r": 0,
    "c": 2,
    "clue": "Jejak; yang sudah dipakai"
   },
   {
    "n": 3,
    "dir": "down",
    "word": "SEBAK",
    "r": 0,
    "c": 4,
    "clue": "Sesak menahan tangis"
   },
   {
    "n": 4,
    "dir": "down",
    "word": "KASIH",
    "r": 0,
    "c": 6,
    "clue": "Cinta; sayang"
   },
   {
    "n": 5,
    "dir": "across",
    "word": "BESAKIH",
    "r": 4,
    "c": 0,
    "clue": "Pura terbesar di lereng Agung"
   }
  ]
 }
];

export function getLevel(id) { return LEVELS.find((l) => l.id === id) || null; }
export function levelsOf(theme) { return LEVELS.filter((l) => l.theme === theme); }
export const THEMES = [
  { name: 'JAWA', scene: 'scenes/jawa.jpg', landmark: 'Borobudur',
    desc: 'Candi Buddha terbesar di dunia, berdiri di Magelang sejak abad ke-9.' },
  { name: 'KALIMANTAN', scene: 'scenes/kalimantan.jpg', landmark: 'Lamin',
    desc: 'Rumah panjang suku Dayak di tepi sungai, tempat hidup satu kampung.' },
  { name: 'BALI', scene: 'scenes/bali.jpg', landmark: 'Candi Bentar',
    desc: 'Gerbang terbelah pura Bali, dengan Gunung Agung di kejauhan.' },
];
