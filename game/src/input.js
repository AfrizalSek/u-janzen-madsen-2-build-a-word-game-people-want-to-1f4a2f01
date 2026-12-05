// Roda Kata Nusantara — input: ketuk huruf roda, geser pointer melewati
// huruf (pointermove + elementFromPoint, tanpa pointer capture supaya
// huruf berikutnya tetap menerima event), keyboard fisik.
// - Ketuk = pointerdown lalu pointerup tanpa geser berarti (<=10px):
//   pilih huruf, atau lepas huruf terakhir bila itu yang diketuk.
// - Geser = pointerdown lalu gerak: huruf awal + yang dilewati terpilih;
//   garis ekor mengikuti jari selama drag (ekor #wheel-tail).
// - Geser balik melewati huruf yang sudah terpilih = lepas huruf itu dan
//   sesudahnya (ditangani main.js di 'wheel-pick').
export const ACTION_LETTER = 'letter';
export const ACTION_DELETE = 'delete';
export const ACTION_MUTE = 'mute';
export const ACTION_PAUSE = 'pause';

export function createInput(handleAction) {
  let dragging = false;
  let moved = false;
  let downIdx = null;
  let downX = 0;
  let downY = 0;
  let lastSubmitAt = 0;
  // Kata sudah masuk otomatis di tengah drag (ala WoW) → abaikan huruf
  // berikutnya sampai jari diangkat, supaya garis lurus antar huruf tidak
  // ikut memilih huruf lain dan memulai seleksi baru.
  let dragSubmitted = false;

  function wheelButtonFromPoint(x, y) {
    const el = document.elementFromPoint(x, y);
    return el && el.closest ? el.closest('[data-wheel-idx]') : null;
  }

  // Ekor garis drag: dari huruf terakhir terpilih ke posisi jari.
  function updateTail(x, y) {
    const tail = document.getElementById('wheel-tail');
    const wheel = document.getElementById('wheel');
    if (!tail || !wheel) return;
    const picked = [...document.querySelectorAll('.wletter.picked')];
    if (!picked.length) { tail.style.display = 'none'; return; }
    let last = picked[0];
    for (const b of picked) {
      if (Number(b.dataset.pickOrder || 0) > Number(last.dataset.pickOrder || 0)) last = b;
    }
    const wr = wheel.getBoundingClientRect();
    tail.setAttribute('x1', String(last.offsetLeft));
    tail.setAttribute('y1', String(last.offsetTop));
    tail.setAttribute('x2', String(x - wr.left));
    tail.setAttribute('y2', String(y - wr.top));
    tail.style.display = '';
  }
  function hideTail() {
    const tail = document.getElementById('wheel-tail');
    if (tail) tail.style.display = 'none';
  }

  document.addEventListener('pointerdown', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('[data-wheel-idx]') : null;
    if (!btn) return;
    dragging = true;
    moved = false;
    dragSubmitted = false;
    downIdx = Number(btn.dataset.wheelIdx);
    downX = e.clientX;
    downY = e.clientY;
  });
  document.addEventListener('pointermove', (e) => {
    if (!dragging || dragSubmitted) return;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 10) moved = true;
    if (!moved) return;
    // Huruf awal drag ikut terpilih begitu jari mulai bergerak.
    if (downIdx !== null) {
      const r0 = handleAction({ type: 'wheel-pick', idx: downIdx });
      downIdx = null;
      if (r0 === 'word' || r0 === 'bonus' || r0 === 'wrong' || r0 === 'done') { dragSubmitted = true; return; }
    }
    const btn = wheelButtonFromPoint(e.clientX, e.clientY);
    if (btn) {
      const r = handleAction({ type: 'wheel-pick', idx: Number(btn.dataset.wheelIdx) });
      if (r === 'word' || r === 'bonus' || r === 'wrong' || r === 'done') dragSubmitted = true;
    }
    updateTail(e.clientX, e.clientY);
  });
  function endDrag(submit) {
    if (!dragging) return;
    dragging = false;
    dragSubmitted = false;
    hideTail();
    if (submit && moved) {
      // Lepas jari setelah geser = satu percobaan (tanpa tombol CEK).
      lastSubmitAt = Date.now();
      handleAction({ type: 'wheel-release' });
    } else if (!moved && downIdx !== null) {
      handleAction({ type: 'wheel-tap', idx: downIdx });
    }
    downIdx = null;
  }
  document.addEventListener('pointerup', () => endDrag(true));
  document.addEventListener('pointercancel', () => endDrag(false));

  // Tombol layar (delegasi: tombol dibuat ulang tiap draw).
  document.addEventListener('click', (e) => {
    // Abaikan klik yang mengikuti drag-submit (klik sintetis pointerup).
    if (Date.now() - lastSubmitAt < 300) return;
    const t = e.target && e.target.closest ? e.target.closest('button') : null;
    if (!t) return;
    const id = t.id;
    if (id === 'btn-acak') handleAction({ type: 'wheel-shuffle' });
    else if (id === 'btn-hint') handleAction({ type: 'wheel-hint' });
  });

  document.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    const k = e.key.toUpperCase();
    if (k >= 'A' && k <= 'Z' && k.length === 1) handleAction({ type: 'key-letter', letter: k });
    else if (e.key === 'Enter') handleAction({ type: 'wheel-submit' });
    else if (e.key === 'Backspace') handleAction({ type: 'wheel-clear-one' });
    else if (k === 'H') handleAction({ type: 'wheel-hint' });
    else if (k === 'S') handleAction({ type: 'wheel-shuffle' });
    else if (k === 'P') handleAction({ type: ACTION_PAUSE });
    else if (k === 'M') handleAction({ type: ACTION_MUTE });
  });
}
