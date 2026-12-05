// Cermin Kata — render: menggambar semua layar ke DOM (huruf raksasa, cermin jelas).
// Layar: title | howto | play | paused | end. Slot kiri = input pemain,
// bayangan cermin di bawah = kata penuh yang terbentuk.
import { GAME_TAGLINE, GAME_TITLE, ROUND_LENGTHS } from './config.js';
import { mirrorWord } from './mechanics.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_HOWTO = 'howto';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_END = 'end';

function el(id) { return document.getElementById(id); }

function showScreen(name) {
  for (const s of [SCREEN_TITLE, SCREEN_HOWTO, SCREEN_PLAY, SCREEN_PAUSED, SCREEN_END]) {
    const node = el(`screen-${s}`);
    if (node) node.hidden = s !== name;
  }
}

function hearts(lives) {
  return '❤'.repeat(Math.max(0, lives)) + '♡'.repeat(Math.max(0, 3 - lives));
}

function slotRowHTML(state) {
  return state.slots.map((s) => {
    const cls = s === '' ? 'slot empty' : s === '✖' ? 'slot broken' : 'slot filled';
    return `<span class="${cls}">${s === '' ? '·' : s}</span>`;
  }).join('<span class="mirror-mark">⇄</span>');
}

function mirrorPreview(state) {
  const shown = state.slots.map((s) => (s === '' ? '·' : s === '✖' ? '✖' : s));
  return mirrorWord(shown);
}

export function createRenderer() {
  function draw(state) {
    showScreen(state.screen);
    // HUD selalu terlihat saat bermain.
    el('hud-score').textContent = String(state.score);
    el('hud-round').textContent = `${state.roundIndex + 1}/4`;
    el('hud-lives').textContent = hearts(state.lives);
    const t = Math.max(0, Math.ceil(state.timeLeft));
    el('hud-time').textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
    el('hud-target').textContent = `${ROUND_LENGTHS[state.roundIndex]} huruf`;

    // Feedback selalu sinkron dengan state, di layar mana pun.
    const fb = el('feedback');
    fb.textContent = state.feedback.text;
    fb.className = `feedback ${state.feedback.kind}`;
    el('status').textContent = state.feedback.text;

    if (state.screen === SCREEN_PLAY || state.screen === SCREEN_PAUSED) {
      el('cover-banner').hidden = !state.coverMode;
      el('clue-text').textContent = state.target.clue;
      el('slots').innerHTML = slotRowHTML(state);
      el('mirror-word').textContent = mirrorPreview(state);
      el('mirror-word').classList.toggle('broken', state.slots.includes('✖'));
      el('pool').innerHTML = state.pool.map((tile) => {
        const cls = tile.kind === 'breaker' ? 'tile breaker' : 'tile';
        const label = tile.kind === 'breaker' ? '💥 X' : tile.letter;
        return `<button class="${cls}" data-tile="${tile.id}" ${tile.used ? 'disabled' : ''} aria-label="huruf ${tile.letter}">${label}</button>`;
      }).join('');
    }
    if (state.screen === SCREEN_END) {
      el('end-title').textContent = state.result === 'win' ? '🏆 MENANG!' : '💔 GAME OVER';
      el('end-reason').textContent = state.resultReason;
      el('end-score').textContent = String(state.score);
      el('end-best').textContent = state.bestWord ? `${state.bestWord} (${state.bestLength} huruf)` : '—';
      el('end-solved').textContent = `${state.solvedCount} dari 4 cermin`;
      el('status').textContent = `${el('end-title').textContent} Skor ${state.score}.`;
    }
    if (state.screen === SCREEN_TITLE) {
      el('title-best').textContent = `Skor terbaik: ${readBest()}`;
    }
  }
  return { draw };
}

export function readBest() {
  try { return Number.parseInt(window.localStorage.getItem('cermin-kata-best') ?? '0', 10) || 0; } catch { return 0; }
}

export function saveBest(value) {
  try { window.localStorage.setItem('cermin-kata-best', String(value)); } catch { /* penyimpanan mati: skor hanya sesi ini */ }
}

export { GAME_TAGLINE, GAME_TITLE };
