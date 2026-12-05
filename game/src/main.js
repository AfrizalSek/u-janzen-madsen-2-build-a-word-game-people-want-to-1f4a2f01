// Cermin Kata — main: boot + satu loop rAF + mesin layar.
// Anti-freeze (pelajaran arcade): rAF dipasang di AWAL, tiap frame try/catch.
// Auto-pause saat tab blur/hidden; ketuk untuk lanjut.
import { BEST_KEY, SHOT_PARAM } from './config.js';
import {
  createGameState,
  lockWord,
  placeLetter,
  removeLastLetter,
  resetRoundSlots,
  restartGame,
  timeOut,
} from './mechanics.js';
import { ACTION_CONFIRM, ACTION_DELETE, ACTION_MUTE, ACTION_PAUSE, ACTION_RESET, createInput, findUsableTile } from './input.js';
import { createRenderer, readBest, saveBest } from './render.js';
import { flashHud } from './hud.js';
import { playBad, playGood, playTap, playWin } from './audio.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get(SHOT_PARAM);
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const state = createGameState(seed);
const renderer = createRenderer();
let lastFrame = performance.now();

function showBest() {
  if (state.score > readBest()) saveBest(state.score);
}

function handleAction(action) {
  try {
    if (action.type === ACTION_MUTE) {
      state.muted = !state.muted;
      document.getElementById('mute-btn').textContent = state.muted ? '🔇' : '🔊';
      return;
    }
    if (action.type === ACTION_PAUSE) {
      if (state.screen === 'play') { state.screen = 'paused'; state.paused = true; }
      else if (state.screen === 'paused') { state.screen = 'play'; state.paused = false; }
      renderer.draw(state);
      return;
    }
    if (state.screen !== 'play') return;
    if (action.type === 'letter') {
      const tile = findUsableTile(state, action.letter);
      if (tile && placeLetter(state, tile.id)) playTap(state.muted);
    } else if (action.type === 'tile') {
      if (placeLetter(state, action.tileId)) playTap(state.muted);
    } else if (action.type === ACTION_DELETE) {
      if (removeLastLetter(state)) playTap(state.muted);
    } else if (action.type === ACTION_RESET) {
      resetRoundSlots(state);
      playTap(state.muted);
    } else if (action.type === ACTION_CONFIRM) {
      const before = state.lives;
      const result = lockWord(state);
      if (result === 'round-clear' || result === 'win') {
        playGood(state.muted);
        if (result === 'win') { playWin(state.muted); showBest(); }
      } else if (result === 'locked-wrong' || result === 'locked-broken') {
        playBad(state.muted);
        flashHud(`Nyawa −1! Sisa ${state.lives}`);
        if (result === 'lose') showBest();
      } else if (result === 'locked-incomplete' || result === 'locked-wrong') {
        playBad(state.muted);
      }
      void before;
    }
    renderer.draw(state);
  } catch (err) {
    // Satu aksi gagal tidak boleh membekukan game.
    console.error(err);
  }
}

function wireButtons() {
  const click = (id, fn) => {
    const node = document.getElementById(id);
    if (node) node.addEventListener('click', () => { try { fn(); } catch (e) { console.error(e); } });
  };
  click('btn-start', () => { state.screen = 'play'; renderer.draw(state); });
  click('btn-howto', () => { state.screen = 'howto'; renderer.draw(state); });
  click('btn-howto-play', () => { state.screen = 'play'; renderer.draw(state); });
  click('btn-howto-back', () => { state.screen = 'title'; renderer.draw(state); });
  click('btn-resume', () => { state.screen = 'play'; state.paused = false; renderer.draw(state); });
  click('btn-restart', () => { restartGame(state); renderer.draw(state); });
  click('btn-again', () => { restartGame(state); renderer.draw(state); });
  click('btn-title', () => { state.screen = 'title'; renderer.draw(state); });
  click('btn-lock', () => handleAction({ type: ACTION_CONFIRM }));
  click('btn-delete', () => handleAction({ type: ACTION_DELETE }));
  click('btn-reset', () => handleAction({ type: ACTION_RESET }));
  click('mute-btn', () => handleAction({ type: ACTION_MUTE }));
  click('btn-pause', () => handleAction({ type: ACTION_PAUSE }));
  document.getElementById('pool').addEventListener('click', (event) => {
    const btn = event.target.closest('[data-tile]');
    if (btn) handleAction({ type: 'tile', tileId: btn.dataset.tile });
  });
  document.getElementById('cover-play').addEventListener('click', () => {
    state.coverMode = false;
    state.screen = 'play';
    renderer.draw(state);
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
function frame(now) {
  requestAnimationFrame(frame);
  try {
    const dt = Math.min(0.25, Math.max(0, (now - lastFrame) / 1000));
    lastFrame = now;
    if (state.screen === 'play' && !state.paused) {
      state.timeLeft -= dt;
      if (state.timeLeft <= 0) {
        timeOut(state);
        showBest();
      }
      renderer.draw(state);
    }
  } catch (err) {
    console.error(err);
  }
}

wireButtons();
createInput(handleAction);
autoPause();
try { renderer.draw(state); } catch (err) { console.error(err); }

if (shot) {
  stageShot(shot, state, renderer);
} else {
  requestAnimationFrame(frame);
}

// Skor terbaik tersimpan saat game berakhir (juga lewat showBest di atas).
window.addEventListener('beforeunload', () => { try { if (state.score > readBest()) saveBest(state.score); } catch { /* abaikan */ } });
void BEST_KEY;
