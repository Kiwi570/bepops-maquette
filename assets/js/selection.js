/* Sélection de Nos popcorns : une seule source (localStorage, la même dans tous les onglets), donnée abîmée nettoyée,
   tiroir ouvert par un vrai bouton, envoi = lien vers le contact avec la demande déjà écrite. Rien n'est payé.
   Petite animation « vol-vers-selection » : la vignette du sachet vole jusqu'au bouton de la sélection. */
import { suivre, lacher } from './socle/index.js?v=2';

const CLE = 'bepops-selection';
const gsap = window.gsap;

function lire() {
  try {
    const v = JSON.parse(localStorage.getItem(CLE) || '[]');
    return Array.isArray(v) ? v.filter((x) => x && typeof x.id === 'string' && typeof x.taille === 'string' && Number.isFinite(x.qte) && x.qte > 0 && x.qte < 100) : [];
  } catch { try { localStorage.removeItem(CLE); } catch {} return []; }
}
function ecrire(v) { try { localStorage.setItem(CLE, JSON.stringify(v)); } catch {} }

export function initSelection() {
  const tiroir = document.querySelector('[data-selection]');
  const bouton = document.querySelector('[data-selection-bouton]');
  if (!tiroir || !bouton) return;
  const liste = tiroir.querySelector('[data-selection-liste]');
  const vide = tiroir.querySelector('[data-selection-vide]');
  const envoyer = tiroir.querySelector('[data-selection-envoyer]');
  const compte = bouton.querySelector('[data-selection-compte]');
  const noms = Object.fromEntries([...document.querySelectorAll('[data-parfum]')].map((f) => [f.dataset.parfum, f.dataset.nom]));
  const textes = { retirer: tiroir.dataset.retirer || 'Retirer', ajoute: tiroir.dataset.ajoute || 'ajouté à votre sélection' };
  const annonce = document.createElement('p'); annonce.className = 'visuellement-cache'; annonce.setAttribute('role', 'status'); document.body.append(annonce);
  let sel = lire();
  bouton.hidden = !sel.length;

  function afficher() {
    const n = sel.reduce((a, x) => a + x.qte, 0);
    compte.textContent = String(n);
    if (n > 0) bouton.hidden = false;
    else if (tiroir.hidden) bouton.hidden = true;
    liste.replaceChildren(...sel.map((x, i) => {
      const li = document.createElement('li');
      const nom = document.createElement('span'); nom.textContent = `${noms[x.id] || x.id} · ${x.taille}`;
      const q = document.createElement('span'); q.className = 'selection-qte'; q.textContent = `× ${x.qte}`;
      const r = document.createElement('button'); r.type = 'button'; r.textContent = textes.retirer; r.className = 'selection-retirer';
      r.setAttribute('aria-label', `${textes.retirer} ${noms[x.id] || x.id} ${x.taille}`);
      r.addEventListener('click', () => { sel.splice(i, 1); ecrire(sel); afficher(); });
      li.append(nom, q, r); return li;
    }));
    vide.hidden = sel.length > 0;
    const msg = sel.map((x) => `${x.qte} × ${noms[x.id] || x.id} (${x.taille})`).join(', ');
    const u = new URL(envoyer.getAttribute('href'), location.href);
    u.search = sel.length ? new URLSearchParams({ profil: 'particulier', sujet: 'commande', message: `Ma sélection : ${msg}.` }).toString() : '';
    envoyer.setAttribute('href', u.pathname + u.search + u.hash);
    envoyer.toggleAttribute('hidden', !sel.length);
  }

  function ouvrir() {
    tiroir.hidden = false; bouton.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => tiroir.classList.add('ouvert'));
    suivre(tiroir); document.documentElement.classList.add('selection-ouverte');
    tiroir.querySelector('[data-selection-fermer]').focus();
  }
  function fermer() {
    tiroir.classList.remove('ouvert'); bouton.setAttribute('aria-expanded', 'false');
    lacher(tiroir); document.documentElement.classList.remove('selection-ouverte');
    setTimeout(() => { if (!tiroir.classList.contains('ouvert')) tiroir.hidden = true; }, 320);
    bouton.focus();
  }
  bouton.addEventListener('click', () => (tiroir.hidden ? ouvrir() : fermer()));
  tiroir.querySelector('[data-selection-fermer]').addEventListener('click', fermer);
  tiroir.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fermer();
    if (e.key === 'Tab') {
      const f = [...tiroir.querySelectorAll('a[href]:not([hidden]), button')].filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  function voler(depuis) {
    bouton.hidden = false;
    const img = depuis && depuis.querySelector('img');
    if (!img || !gsap) { bouton.classList.remove('rebond'); void bouton.offsetWidth; bouton.classList.add('rebond'); return; }
    const a = img.getBoundingClientRect(), b = bouton.getBoundingClientRect();
    const c = img.cloneNode(); c.removeAttribute('srcset'); c.src = img.currentSrc || img.src; c.alt = ''; c.className = 'vol-vers-selection'; c.dataset.auditIgnorer = '';
    Object.assign(c.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
    document.body.append(c);
    gsap.to(c, { x: b.left + b.width / 2 - (a.left + a.width / 2), y: b.top + b.height / 2 - (a.top + a.height / 2), scale: .12, rotation: 18, duration: .75, ease: 'power2.in',
      onComplete: () => { c.remove(); bouton.classList.remove('rebond'); void bouton.offsetWidth; bouton.classList.add('rebond'); } });
  }

  document.querySelectorAll('[data-ajouter]').forEach((b) => b.addEventListener('click', () => {
    const fiche = b.closest('[data-parfum]');
    const taille = (fiche.querySelector('input[type="radio"]:checked') || {}).value || 'M';
    const id = b.dataset.ajouter;
    const x = sel.find((y) => y.id === id && y.taille === taille);
    if (x) x.qte = Math.min(99, x.qte + 1); else sel.push({ id, taille, qte: 1 });
    ecrire(sel); afficher(); voler(fiche.querySelector('.fiche-visuel'));
    annonce.textContent = `${noms[id] || id} ${taille} ${textes.ajoute}`;
  }));
  window.addEventListener('storage', (e) => { if (e.key === CLE) { sel = lire(); afficher(); } });
  afficher();
}
