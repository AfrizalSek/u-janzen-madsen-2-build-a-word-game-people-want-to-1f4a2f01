// Cermin Kata — hud: angka besar yang terbaca sekilas (skor, ronde, nyawa, waktu).
// Dipakai main.js untuk pesan kilat di atas feedback (mis. nyawa berkurang).
export function flashHud(message) {
  const node = document.getElementById('hud-flash');
  if (!node) return;
  node.textContent = message;
  node.classList.remove('show');
  void node.offsetWidth; // restart animasi
  node.classList.add('show');
}

export function formatTime(seconds) {
  const t = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
}
