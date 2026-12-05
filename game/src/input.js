// Cermin Kata — input: keyboard + tombol sentuh besar (touch-first, Ahmad main di HP).
// Keyboard: A-Z isi slot, Backspace hapus, Enter kunci, R reset slot, P jeda, M bisu.
export const ACTION_CONFIRM = 'confirm';
export const ACTION_DELETE = 'delete';
export const ACTION_RESET = 'reset';
export const ACTION_PAUSE = 'pause';
export const ACTION_MUTE = 'mute';

export function createInput(onAction) {
  function onKeyDown(event) {
    if (event.repeat) return;
    const key = event.key.toUpperCase();
    if (key >= 'A' && key <= 'Z' && key.length === 1) onAction({ type: 'letter', letter: key });
    else if (key === 'ENTER') onAction({ type: ACTION_CONFIRM });
    else if (key === 'BACKSPACE') { event.preventDefault(); onAction({ type: ACTION_DELETE }); }
    else if (key === 'R') onAction({ type: ACTION_RESET });
    else if (key === 'P' || key === 'ESCAPE') onAction({ type: ACTION_PAUSE });
    else if (key === 'M') onAction({ type: ACTION_MUTE });
  }
  window.addEventListener('keydown', onKeyDown);
  return { destroy() { window.removeEventListener('keydown', onKeyDown); } };
}

// Ketuk ubin pool berdasarkan hurufnya (dipakai tombol sentuh + keyboard).
// Pilih ubin huruf yang belum dipakai; ubin breaker hanya lewat tombolnya sendiri.
export function findUsableTile(state, letter) {
  return state.pool.find((t) => t.kind === 'letter' && !t.used && t.letter === letter);
}
