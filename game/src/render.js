// Roda Kata Nusantara — render: gambar peta, grid putih di atas scene,
// roda huruf melingkar, kartu landmark, layar cara main & akhir.
// DOM penuh digambar ulang tiap ganti layar; pilihan huruf roda hanya update
// target (supaya drag pointer tidak putus di tengah jalan).
import { THEME_ORDER } from './config.js';
import { THEMES, levelsOf } from './words.js';
import {
  cellsOf, isDone, themeDone, themeUnlocked, totalScore,
} from './mechanics.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export function createRenderer(onAction) {
  const screen = document.getElementById('screen');
  const feedbackEl = document.getElementById('feedback');
  const scoreEl = document.getElementById('score-line');
  const timerEl = document.getElementById('timer-line');
  const ribbonEl = document.getElementById('ribbon');
  let lastRibbonAt = 0;
  // Geometri roda terakhir (pusat huruf per indeks) untuk garis penghubung.
  let wheelGeom = null;

  function setTheme(name) {
    document.body.dataset.theme = name;
  }

  function draw(state) {
    document.body.classList.toggle('playing', state.screen === 'play');
    scoreEl.textContent = `SKOR TOTAL: ${totalScore(state.progress)}`;
    timerEl.textContent = state.screen === 'play' && state.level && state.level.timer
      ? `⏱ ${fmtTime(state.timeLeft)}` : '';
    feedbackEl.textContent = state.feedback.text;
    feedbackEl.className = state.feedback.kind === 'good' ? 'good' : state.feedback.kind === 'bad' ? 'bad' : '';
    feedbackEl.id = 'feedback';
    if (state.ribbon && state.ribbonAt !== lastRibbonAt) {
      lastRibbonAt = state.ribbonAt;
      ribbonEl.textContent = state.ribbon;
      ribbonEl.classList.remove('show');
      void ribbonEl.offsetWidth;
      ribbonEl.classList.add('show');
    }
    if (state.screen === 'map') drawMap(state);
    else if (state.screen === 'howto') drawHowto(state);
    else if (state.screen === 'play') drawPlay(state);
    else if (state.screen === 'paused') drawPaused(state);
    else if (state.screen === 'end') drawEnd(state);
  }

  function drawMap(state) {
    const cur = state.progress.done.length;
    setTheme('JAWA');
    let html = `<div class="map-title">PETA PERJALANAN — ${cur}/15 TANTANGAN SELESAI</div><div class="themes">`;
    for (const theme of THEMES) {
      const unlocked = themeUnlocked(state.progress, theme.name);
      const levels = levelsOf(theme.name);
      html += `<div class="theme-card${unlocked ? '' : ' locked'}">
        <div class="scene" style="background-image:url('${theme.scene}')">
          <span class="landmark">🏛 ${esc(theme.landmark)}</span><h2>${theme.name}</h2>
        </div><div class="nodes">`;
      for (const lv of levels) {
        const done = isDone(state.progress, lv.id);
        const isCurrent = unlocked && !done && levels.find((x) => !isDone(state.progress, x.id)) === lv;
        const cls = done ? 'done' : isCurrent ? 'current' : 'locked';
        const label = done ? '✓' : isCurrent ? lv.num : '🔒';
        html += `<button type="button" class="node ${cls}" data-level="${lv.id}" data-theme-name="${theme.name}" ${unlocked ? '' : 'disabled'}>${label}</button>`;
      }
      html += `</div><div class="theme-foot">${unlocked
        ? (themeDone(state.progress, theme.name) ? 'Tema selesai — kartu landmark didapat!' : `${levels.filter((l) => isDone(state.progress, l.id)).length}/5 tantangan selesai`)
        : 'Terkunci — selesaikan tema sebelumnya dulu.'}</div></div>`;
    }
    html += `</div><div class="map-actions">
      <button type="button" class="btn gold" id="btn-howto-map">CARA MAIN</button>
      <button type="button" class="btn" id="btn-reset-progress">RESET PROGRES</button>
    </div>`;
    screen.innerHTML = html;
    screen.querySelectorAll('[data-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('locked') && !btn.classList.contains('current') && !btn.classList.contains('done')) {
          onAction({ type: 'locked-node', theme: btn.dataset.themeName });
          return;
        }
        onAction({ type: 'start', id: btn.dataset.level });
      });
    });
  }

  function drawHowto(state) {
    setTheme('JAWA');
    screen.innerHTML = `<div class="howto-box"><h2>CARA MAIN</h2>
      <ol>
        <li><b>Ketuk huruf di RODA</b> berurutan — atau <b>geser jari</b> melewati huruf — untuk merangkai kata. Tiap huruf roda dipakai maksimal 1&times; per kata. Kata yang cocok <b>langsung masuk</b> tanpa tombol apa pun; ketuk huruf terakhir yang terpilih (atau geser balik) untuk melepasnya, dan lepas jari setelah menggeser untuk mencoba kata yang dirangkai.</li>
        <li>Kata cocok dengan kata tersembunyi &rarr; grid putih terisi + skor + pita <b>HEBAT / SUPER / LUAR BIASA</b>.</li>
        <li><b>Tanpa petunjuk mendatar/menurun.</b> Semua kata tersembunyi hanya bisa dibentuk dari huruf roda tantangan itu.</li>
        <li>Tombol <b>🔀 di tengah roda</b> mengacak posisi huruf roda. Tombol <b>💡 PETUNJUK</b> membuka 1 huruf kata tersembunyi. Lampu petunjuk <b>satu pool untuk seluruh game</b> (mulai 3) — habis ya habis, tidak isi ulang tiap tantangan.</li>
        <li><b>Kata ekstra:</b> 10 kata dari huruf roda yang tidak ada di grid tiap tantangan — tiap kata ekstra = <b>+50</b>. Lengkapi 10/10 kata ekstra di satu tantangan &rarr; <b>+1 💡</b>. Selesaikan semua kata &rarr; <b>+250</b> (hard +500) + kartu landmark.</li>
        <li>Tantangan ke-5 tiap tema = <b>HARD MODE</b>: roda 7 huruf, timer <b>05:00</b>. Selesaikan 5 tantangan &rarr; tema berikut terbuka. Di peta, hanya tantangan berikutnya yang bisa dimasuki — tantangan sesudahnya bergembok.</li>
      </ol>
      <div class="judge">Untuk juri: game kata lengkap 15 level (JAWA &rarr; KALIMANTAN &rarr; BALI), roda huruf menggantikan petunjuk, dimainkan dari awal sampai akhir; layar ini menunjukkan aturan + kontrol.</div>
      </div>
      <div class="howto-actions">
        <button type="button" class="btn green" id="btn-howto-play">▶ MULAI MAIN</button>
        <button type="button" class="btn" id="btn-howto-back">← KEMBALI KE PETA</button>
      </div>`;
  }

  // Lebar layout efektif = lebar #rot (di mode MIRING = 100vh, bukan
  // lebar viewport fisik). Semua ukuran layout dihitung dari sini supaya
  // grid + roda tidak pernah meluber keluar layar.
  function layoutWidth() {
    const rotEl = document.getElementById('rot');
    return (rotEl && rotEl.clientWidth) || window.innerWidth;
  }

  // Scale-to-fit layar main: kalau play-wrap melebihi ruang yang ada,
  // kecilkan proporsional (transform, tanpa ubah logika/posisi).
  // - Tegak sempit: muat vertikal di viewport (ruang di bawah header/topbar).
  // - Mode MIRING: muat horizontal di lebar #rot (layout row 1028px > 915px).
  function fitPlay() {
    const wrap = document.querySelector('.play-wrap');
    if (!wrap) return;
    wrap.style.transform = '';
    wrap.style.height = '';
    const rotEl = document.getElementById('rot');
    const rotated = !!(rotEl && rotEl.classList.contains('on'));
    const lw = layoutWidth();
    const wrapW = wrap.offsetWidth;
    const wrapH = wrap.offsetHeight;
    let s = 1;
    if (wrapW > lw - 28) s = Math.min(s, (lw - 28) / wrapW);
    if (!rotated && lw <= 760) {
      const rect = wrap.getBoundingClientRect();
      const avail = window.innerHeight - rect.top - 48; // ruang untuk #feedback
      if (avail > 0 && wrapH > 0) s = Math.min(s, avail / wrapH);
    }
    if (s < 0.999) {
      wrap.style.transform = `scale(${s.toFixed(3)})`;
      wrap.style.transformOrigin = 'top center';
      wrap.style.height = `${Math.floor(wrapH * s)}px`;
    }
  }

  // Mode MIRING: seluruh .sheet di-scale-to-fit ke jendela #rot yang
  // diputar (lebar layout sheet → lebar fisik, tinggi layout → tinggi
  // fisik). Tanpa ini, layar main setinggi ~970px cuma terlihat 412px
  // pertama dan roda/tombol harus di-scroll. Hanya layar main.
  function fitRotated() {
    const rotEl = document.getElementById('rot');
    const sheet = document.querySelector('.sheet');
    if (!rotEl || !sheet) return;
    sheet.style.transform = '';
    sheet.style.height = '';
    if (!rotEl.classList.contains('on')) return;
    const sw = sheet.scrollWidth, sh = sheet.scrollHeight;
    const s = Math.min(1, rotEl.clientWidth / sw, rotEl.clientHeight / sh);
    if (s < 0.999) {
      sheet.style.transform = `scale(${s.toFixed(3)})`;
      sheet.style.transformOrigin = 'top center';
      sheet.style.height = `${Math.floor(sh * s)}px`;
    }
  }

  function drawPlay(state) {
    const lv = state.level;
    if (!lv) return;
    setTheme(lv.theme);
    const theme = THEMES.find((t) => t.name === lv.theme);
    const gridCells = {};
    for (const w of lv.words) for (const c of cellsOf(w)) gridCells[`${c.r},${c.c}`] = c.ch;
    // Ukuran tile menyesuaikan lebar layar (dulu tetap 54/46 → grid kepotong
    // di viewport tegak ~412px). 64px = padding sheet+panel + margin aman.
    const base = lv.rows >= 8 || lv.cols >= 8 ? 46 : 54;
    const size = Math.max(24, Math.min(base,
      Math.floor((layoutWidth() - 64 - (lv.cols - 1) * 4) / lv.cols)));
    let gridHtml = '';
    for (let r = 0; r < lv.rows; r++) {
      for (let c = 0; c < lv.cols; c++) {
        const key = `${r},${c}`;
        if (!(key in gridCells)) { gridHtml += `<div class="cell blank" style="width:${size}px;height:${size}px"></div>`; continue; }
        const starts = lv.words.filter((w) => w.r === r && w.c === c);
        const num = starts.length ? `<span class="num">${starts[0].n}</span>` : '';
        const filled = state.filled[key] || '';
        const cls = state.locked[key] === 'word' ? 'done' : state.locked[key] === 'hint' ? 'hint' : '';
        gridHtml += `<div class="cell ${cls}" style="width:${size}px;height:${size}px">${num}${esc(filled)}</div>`;
      }
    }
    // Roda: ukuran + posisi huruf dihitung dari ukuran roda sebenarnya.
    // Dulu titik pusat/jari-jari tetap 150/118 (roda 300px) sementara CSS
    // sempit mengecilkan #wheel jadi 260px → huruf bawah meluber dan
    // menimpa tombol HAPUS. Kini jari-jari = setengah roda − 34px sehingga
    // huruf (58px) selalu di dalam kotak roda.
    const wheelSize = layoutWidth() <= 760 ? 240 : 300;
    const wheelC = wheelSize / 2;
    const radius = Math.round(wheelC - 34);
    // Garis penghubung huruf terpilih (ala Words of Wonders): SVG di bawah
    // huruf, polyline mengikuti urutan picked; digambar ulang di updatePicked.
    wheelGeom = {
      size: wheelSize,
      pts: state.wheelOrder.map((_, i) => {
        const ang = (2 * Math.PI * i) / state.wheelOrder.length - Math.PI / 2;
        return { x: wheelC + radius * Math.cos(ang), y: wheelC + radius * Math.sin(ang) };
      }),
    };
    let wheelHtml = `<div id="wheel" style="width:${wheelSize}px;height:${wheelSize}px">
      <svg id="wheel-lines" width="${wheelSize}" height="${wheelSize}" viewBox="0 0 ${wheelSize} ${wheelSize}" aria-hidden="true">
        <polyline id="wheel-poly" fill="none" stroke="#b3271e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" points=""/>
        <line id="wheel-tail" stroke="#b3271e" stroke-width="7" stroke-linecap="round" x1="0" y1="0" x2="0" y2="0" style="display:none"/>
      </svg>
      <button type="button" class="hub" id="btn-acak" aria-label="Acak huruf roda" title="Acak">🔀</button>`;
    state.wheelOrder.forEach((ch, i) => {
      const p = wheelGeom.pts[i];
      const picked = state.picked.includes(i) ? ' picked' : '';
      wheelHtml += `<button type="button" class="wletter${picked}" data-wheel-idx="${i}" style="left:${p.x.toFixed(1)}px;top:${p.y.toFixed(1)}px">${esc(ch)}</button>`;
    });
    wheelHtml += `</div>`;
    screen.innerHTML = `<div class="play-wrap">
      <div class="grid-panel">
        <div class="level-line">${lv.theme} ${lv.num}/5 ${lv.hard ? '<span class="hard">— HARD MODE ⏱ 05:00</span>' : ''} • ${state.doneWords.size}/${lv.words.length} kata • ⭐ Ekstra ${state.doneBonus.size}/${lv.bonus.length} • 💡 ${state.hintsLeft} • 🪙 ${state.coins}</div>
        <div id="grid" style="grid-template-columns:repeat(${lv.cols}, ${size}px)">${gridHtml}</div>
      </div>
      <div class="wheel-panel">
        <div id="current-word">${pickedHtml(state)}</div>
        ${wheelHtml}
        <div class="wheel-btns">
          <button type="button" class="btn gold" id="btn-hint">💡 PETUNJUK (${state.hintsLeft})</button>
        </div>
        <button type="button" class="btn small" id="backBtn">← PETA</button>
      </div>
    </div>`;
    if (state.shake && Date.now() - state.shake < 350) {
      const g = document.getElementById('grid');
      if (g) g.classList.add('shake');
    }
    updateWheelLine(state);
    requestAnimationFrame(() => { fitPlay(); fitRotated(); });
  }

  function pickedHtml(state) {
    const w = state.picked.map((i) => state.wheelOrder[i]).join('');
    return w ? esc(w) : '<span class="ph">Ketuk / geser huruf di roda…</span>';
  }

  // Update ringan saat huruf roda dipilih (tanpa gambar ulang penuh).
  function updatePicked(state) {
    const cw = document.getElementById('current-word');
    if (cw) cw.innerHTML = pickedHtml(state);
    document.querySelectorAll('.wletter').forEach((btn) => {
      const idx = Number(btn.dataset.wheelIdx);
      const pos = state.picked.indexOf(idx);
      btn.classList.toggle('picked', pos >= 0);
      if (pos >= 0) btn.dataset.pickOrder = String(pos);
      else delete btn.dataset.pickOrder;
    });
    updateWheelLine(state);
  }

  // Garis penghubung huruf terpilih, sesuai urutan picked. Tampil selama
  // ada seleksi, hilang saat kata dicek / seleksi dibatalkan (picked kosong).
  function updateWheelLine(state) {
    const poly = document.getElementById('wheel-poly');
    const svg = document.getElementById('wheel-lines');
    if (!poly || !svg || !wheelGeom) return;
    const pts = state.picked.map((i) => wheelGeom.pts[i]).filter(Boolean);
    poly.setAttribute('points', pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '));
    svg.querySelectorAll('.wl-dot').forEach((d) => d.remove());
    const NS = 'http://www.w3.org/2000/svg';
    for (const p of pts) {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('class', 'wl-dot');
      c.setAttribute('cx', p.x.toFixed(1));
      c.setAttribute('cy', p.y.toFixed(1));
      c.setAttribute('r', '8');
      c.setAttribute('fill', '#b3271e');
      svg.appendChild(c);
    }
  }

  function drawPaused(state) {
    setTheme(state.level ? state.level.theme : 'JAWA');
    screen.innerHTML = `<div class="end-box"><h2>JEDA ⏸</h2>
      <p>Game dijeda otomatis saat tab disembunyikan. Ketuk LANJUT untuk main lagi.</p>
      <div class="end-actions">
        <button type="button" class="btn green" id="btn-resume">▶ LANJUT</button>
        <button type="button" class="btn" id="btn-paused-map">← PETA</button>
      </div></div>`;
  }

  function drawEnd(state) {
    const lv = state.level;
    if (!lv) return;
    setTheme(lv.theme);
    const theme = THEMES.find((t) => t.name === lv.theme);
    const win = state.result === 'win';
    const title = win ? 'SELAMAT!' : 'WAKTU HABIS';
    const sub = win
      ? `Tantangan ${lv.theme} ${lv.num} selesai — skor level ${state.score} (kata ${lv.words.length}×${lv.word_score} + bonus ${lv.bonus_score}${state.doneBonus.size ? ` + kata ekstra ${state.doneBonus.size}×50` : ''}).`
      : `${state.resultReason} Skor level ${state.score}.`;
    const unlock = win && state.unlockedTheme
      ? `<div class="unlock-line">🔓 TEMA BARU TERBUKA: ${state.unlockedTheme}! Kartu landmark ${esc(theme.landmark)} didapat.</div>` : '';
    const card = win ? `<div class="card">
        <img src="${theme.scene}" alt="${esc(theme.landmark)}">
        <div class="cap"><b>🏛 ${esc(theme.landmark)} — ${lv.theme}</b><p>${esc(theme.desc)}</p></div>
      </div>` : '';
    screen.innerHTML = `<div class="end-box"><h2>${title}</h2>
      <div class="score-big">${esc(sub)}</div>
      ${unlock}${card}
      <div class="end-actions">
        ${win ? `<button type="button" class="btn green" id="btn-next">LANJUT ▶</button>` : `<button type="button" class="btn green" id="btn-retry">↻ ULANGI TANTANGAN</button>`}
        <button type="button" class="btn" id="btn-end-map">← PETA</button>
      </div></div>`;
  }

  function updateTimer(state) {
    if (state.screen === 'play' && state.level && state.level.timer) {
      timerEl.textContent = `⏱ ${fmtTime(state.timeLeft)}`;
    }
  }

  return { draw, updateTimer, updatePicked };
}
