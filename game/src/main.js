// Roda Kata Nusantara — main: boot + satu loop rAF + mesin layar.
// Anti-freeze: rAF dipasang di AWAL, tiap frame try/catch, delta dibatasi.
// Auto-pause saat tab blur/hidden; ketuk LANJUT untuk lanjut. Touch-first.
import { SHOT_PARAM } from './config.js';
import {
  clearPicked, createGameState, currentLevelId, pickLetter, shuffleWheel,
  startLevel, submitPicked, timeOut, tryAutoSubmit, unpickLast, useHint,
} from './mechanics.js';
import { HINTS_START } from './config.js';
import { ACTION_MUTE, ACTION_PAUSE, createInput } from './input.js';
import { createRenderer } from './render.js';
import { flashHud, showToast } from './hud.js';
import { playBad, playGood, playTap, playWin } from './audio.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get(SHOT_PARAM);

const state = createGameState();
const renderer = createRenderer(handleAction);
let lastFrame = performance.now();
let lastTimerSecond = -1;

function handleAction(action) {
  try {
    if (action.type === ACTION_MUTE) {
      state.muted = !state.muted;
      refreshGear();
      return;
    }
    if (action.type === ACTION_PAUSE) {
      if (state.screen === 'play') { state.screen = 'paused'; state.paused = true; }
      else if (state.screen === 'paused') { state.screen = 'play'; state.paused = false; }
      renderer.draw(state);
      refreshGear();
      return;
    }
    if (action.type === 'resume') {
      state.screen = 'play'; state.paused = false;
      renderer.draw(state);
      refreshGear();
      return;
    }
    if (action.type === 'map') { state.screen = 'map'; state.paused = false; renderer.draw(state); return; }
    if (action.type === 'howto') { state.screen = 'howto'; renderer.draw(state); return; }
    if (action.type === 'howto-back') { state.screen = 'map'; renderer.draw(state); return; }
    if (action.type === 'howto-play') {
      const id = currentLevelId(state.progress);
      if (id) startLevel(state, id);
      renderer.draw(state);
      return;
    }
    if (action.type === 'locked-node') {
      showToast(`Terkunci — selesaikan tema sebelumnya dulu.`);
      return;
    }
    if (action.type === 'start') {
      if (startLevel(state, action.id)) playTap(state.muted);
      renderer.draw(state);
      return;
    }
    if (action.type === 'next') {
      const id = currentLevelId(state.progress);
      if (id) startLevel(state, id);
      else state.screen = 'map';
      renderer.draw(state);
      return;
    }
    if (action.type === 'retry') {
      if (state.level) startLevel(state, state.level.id);
      renderer.draw(state);
      return;
    }
    if (action.type === 'reset-progress') {
      try { localStorage.removeItem('roda-kata-nusantara-v3-progress'); } catch { /* abaikan */ }
      state.progress = { done: [] };
      state.hintsLeft = HINTS_START; // progres baru = pool petunjuk baru
      state.screen = 'map';
      renderer.draw(state);
      showToast('Progres direset — mulai lagi dari JAWA 1.');
      return;
    }
    if (state.screen !== 'play' || !state.level) return;
    // Pilih huruf baru -> cek otomatis ala WoW (tryAutoSubmit): kata valid
    // langsung masuk tanpa tombol; seleksi tak valid dibiarkan supaya bisa
    // dibatalkan (ketuk huruf terakhir / geser balik).
    const afterPick = () => {
      const r = tryAutoSubmit(state);
      if (r === 'word' || r === 'bonus') playGood(state.muted);
      else if (r === 'wrong') { playBad(state.muted); flashHud(state.feedback.text); }
      if (r === 'pending') { playTap(state.muted); renderer.updatePicked(state); return r; }
      if (state.screen === 'end' && r === 'word') playWin(state.muted);
      renderer.draw(state);
      return r;
    };
    if (action.type === 'wheel-pick') {
      const pos = state.picked.indexOf(action.idx);
      if (pos >= 0) {
        // Geser balik melewati huruf yang sudah terpilih = lepas huruf itu
        // dan semua huruf sesudahnya (ala Words of Wonders).
        if (pos < state.picked.length - 1) {
          state.picked = state.picked.slice(0, pos);
          renderer.updatePicked(state);
        }
      } else if (pickLetter(state, action.idx)) { return afterPick(); }
    } else if (action.type === 'wheel-tap') {
      // Ketuk: pilih huruf baru, atau lepas huruf terakhir bila itu yang diketuk.
      const last = state.picked[state.picked.length - 1];
      if (last === action.idx) { unpickLast(state); renderer.updatePicked(state); }
      else if (pickLetter(state, action.idx)) { return afterPick(); }
    } else if (action.type === 'wheel-release') {
      // Lepas jari setelah geser: seleksi yang masih menggantung dianggap
      // satu percobaan — salah = goyang + bersih (tanpa tombol CEK).
      if (!state.picked.length) return;
      const result = submitPicked(state);
      if (result === 'word') playGood(state.muted);
      else if (result === 'bonus') playGood(state.muted);
      else if (result === 'wrong') { playBad(state.muted); flashHud(state.feedback.text); }
      if (state.screen === 'end' && result === 'word') playWin(state.muted);
      renderer.draw(state);
    } else if (action.type === 'wheel-submit') {
      const result = submitPicked(state);
      if (result === 'word') playGood(state.muted);
      else if (result === 'bonus') playGood(state.muted);
      else if (result === 'wrong') { playBad(state.muted); flashHud(state.feedback.text); }
      if (state.screen === 'end' && result === 'word') playWin(state.muted);
      renderer.draw(state);
    } else if (action.type === 'wheel-clear') {
      clearPicked(state);
      renderer.updatePicked(state);
    } else if (action.type === 'wheel-clear-one') {
      unpickLast(state);
      renderer.updatePicked(state);
    } else if (action.type === 'wheel-shuffle') {
      shuffleWheel(state);
      state.feedback = { text: 'Posisi huruf roda diacak — hurufnya sama.', kind: 'info' };
      renderer.draw(state);
    } else if (action.type === 'wheel-hint') {
      const r = useHint(state);
      if (r === 'empty') showToast('Lampu petunjuk habis — lengkapi 10 kata ekstra di satu tantangan untuk +1 💡.');
      else if (r === 'word') playGood(state.muted);
      else if (r === 'ok') playTap(state.muted);
      renderer.draw(state);
    } else if (action.type === 'key-letter') {
      const idx = state.wheelOrder.findIndex((c, i) => c === action.letter && !state.picked.includes(i));
      if (idx >= 0 && pickLetter(state, idx)) { afterPick(); }
    }
  } catch (err) {
    // Satu aksi gagal tidak boleh membekukan game.
    console.error(err);
  }
}

function refreshGear() {
  const mute = document.getElementById('btn-gear-mute');
  if (mute) mute.textContent = state.muted ? '🔇 Suara: Off' : '🔊 Suara: On';
  const pause = document.getElementById('btn-gear-pause');
  if (pause) {
    pause.style.display = (state.screen === 'play' || state.screen === 'paused') ? '' : 'none';
    pause.textContent = state.screen === 'paused' ? '▶ Lanjut' : '⏸ Jeda';
  }
}

function wireButtons() {
  const click = (id, fn) => {
    const node = document.getElementById(id);
    if (node) node.addEventListener('click', () => { try { fn(); } catch (e) { console.error(e); } });
  };
  // Panel gerigi: Jeda/Lanjut + Suara on/off (sistem suara sudah ada: audio.js).
  click('btn-gear', () => {
    const p = document.getElementById('gear-panel');
    if (!p) return;
    refreshGear();
    p.classList.toggle('open');
  });
  click('btn-gear-pause', () => handleAction({ type: ACTION_PAUSE }));
  click('btn-gear-mute', () => handleAction({ type: ACTION_MUTE }));
  document.addEventListener('click', (e) => {
    const p = document.getElementById('gear-panel');
    if (p && p.classList.contains('open') && !(e.target && e.target.closest && e.target.closest('.gear-wrap'))) {
      p.classList.remove('open');
    }
  });
  // Tombol di dalam #screen dibuat ulang tiap draw — delegasi:
  document.getElementById('screen').addEventListener('click', (e) => {
    const t = e.target && e.target.closest ? e.target.closest('button') : null;
    if (!t) return;
    const id = t.id;
    if (id === 'btn-howto-map') handleAction({ type: 'howto' });
    else if (id === 'btn-reset-progress') handleAction({ type: 'reset-progress' });
    else if (id === 'btn-howto-play') handleAction({ type: 'howto-play' });
    else if (id === 'btn-howto-back') handleAction({ type: 'howto-back' });
    else if (id === 'backBtn') handleAction({ type: 'map' });
    else if (id === 'btn-resume') handleAction({ type: 'resume' });
    else if (id === 'btn-paused-map') handleAction({ type: 'map' });
    else if (id === 'btn-next') handleAction({ type: 'next' });
    else if (id === 'btn-retry') handleAction({ type: 'retry' });
    else if (id === 'btn-end-map') handleAction({ type: 'map' });
  });
}

function autoPause() {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.screen === 'play') { state.screen = 'paused'; state.paused = true; renderer.draw(state); }
  });
  window.addEventListener('blur', () => {
    if (state.screen === 'play') { state.screen = 'paused'; state.paused = true; renderer.draw(state); }
  });
}

// Loop utama: rAF di awal, delta dibatasi, tiap frame try/catch.
// Timer hard mode jalan di sini; draw penuh hanya saat detik berubah.
function frame(now) {
  requestAnimationFrame(frame);
  try {
    const dt = Math.min(0.25, Math.max(0, (now - lastFrame) / 1000));
    lastFrame = now;
    if (state.screen === 'play' && !state.paused && state.level && state.level.timer) {
      state.timeLeft -= dt;
      const sec = Math.ceil(Math.max(0, state.timeLeft));
      if (sec !== lastTimerSecond) {
        lastTimerSecond = sec;
        renderer.updateTimer(state);
      }
      if (state.timeLeft <= 0) {
        timeOut(state);
        renderer.draw(state);
      }
    }
  } catch (err) {
    console.error(err);
  }
}

wireButtons();
createInput(handleAction);
autoPause();
// Ganti orientasi / ukuran / tombol MIRING → gambar ulang (ukuran grid +
// roda dihitung dari lebar layout efektif saat draw).
window.addEventListener('wow-layout', () => {
  try { renderer.draw(state); } catch (e) { console.error(e); }
});
try { renderer.draw(state); } catch (err) { console.error(err); }

if (shot) {
  stageShot(shot, state, renderer);
} else {
  requestAnimationFrame(frame);
}

// Hook uji + debug (dipakai playtest headless): state game yang sedang jalan.
window.__wow = state;
