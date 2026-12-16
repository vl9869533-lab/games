// Pezzi condivisi da tutti i giochi: tema scuro, intestazione, statistiche, aiuto al primo avvio.
const $ = id => document.getElementById(id);
// Il salvataggio nel browser può mancare (es. pagina incorporata): in quel caso si usa la memoria della pagina.
const LS = (() => {
  try { localStorage.setItem('_t', '1'); localStorage.removeItem('_t'); return localStorage; }
  catch { const m = {}; return { getItem: k => k in m ? m[k] : null, setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, clear: () => { for (const k in m) delete m[k]; } }; }
})();
// Tema: la scelta salvata vince; altrimenti si segue quella della pagina che ci ospita o del sistema.
const root = document.documentElement;
if (LS.getItem('theme')) root.dataset.theme = LS.getItem('theme');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;

function header(title, helpId) {
  const h = document.createElement('header');
  h.innerHTML = `<div class="side"><a class="icon" href="index.html" title="Tutti i giochi">⌂</a>${helpId ? '<button class="icon" id="helpBtn" title="Come si gioca">?</button>' : ''}</div>
    <h1><a href="index.html">${title}</a></h1>
    <div class="side"><button class="icon" id="themeBtn" title="Tema chiaro/scuro">◐</button></div>`;
  document.body.prepend(h);
  $('themeBtn').onclick = () => { root.dataset.theme = isDark() ? 'light' : 'dark'; LS.setItem('theme', root.dataset.theme); };
  if (helpId) {
    $('helpBtn').onclick = () => $(helpId).showModal();
    if (!LS.getItem('seen-' + helpId + location.pathname)) { LS.setItem('seen-' + helpId + location.pathname, '1'); $(helpId).showModal(); }
  }
}

// Statistiche per gioco salvate nel browser.
function getStats(game) { return JSON.parse(LS.getItem('stats-' + game) || '{"played":0,"won":0,"streak":0,"best":0,"dist":{}}'); }
function addStat(game, won, bucket) {
  const s = getStats(game); s.played++;
  if (won) { s.won++; s.streak++; s.best = Math.max(s.best, s.streak); } else s.streak = 0;
  if (bucket != null) s.dist[bucket] = (s.dist[bucket] || 0) + 1;
  LS.setItem('stats-' + game, JSON.stringify(s));
  return s;
}
function statsHtml(s, labels = ['Giocate', '% vinte', 'Serie', 'Record']) {
  const vals = [s.played, s.played ? Math.round(100 * s.won / s.played) : 0, s.streak, s.best];
  return '<div class="stats">' + labels.map((l, i) => `<div><b>${vals[i]}</b>${l}</div>`).join('') + '</div>';
}

// Copia negli appunti; se il browser non lo permette, mostra il testo da copiare a mano.
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; }
  catch {
    const d = document.createElement('dialog');
    d.innerHTML = '<p>Copia questo testo:</p><textarea readonly rows="6" style="width:100%;font:inherit"></textarea><form method="dialog"><button>Chiudi</button></form>';
    d.querySelector('textarea').value = t;
    d.addEventListener('close', () => d.remove());
    document.body.appendChild(d); d.showModal(); d.querySelector('textarea').select();
    return false;
  }
}
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => s.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
