// Roda Kata Nusantara — hud: toast singkat + flash feedback.
export function showToast(text) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = text;
  el.style.display = 'block';
  clearTimeout(showToast.t);
  showToast.t = setTimeout(() => { el.style.display = 'none'; }, 2600);
}
export function flashHud(text) {
  const el = document.getElementById('feedback');
  if (!el) return;
  el.textContent = text;
  el.className = 'bad';
  el.id = 'feedback';
}
