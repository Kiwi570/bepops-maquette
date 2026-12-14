/* Petites animations propres à Be POP's, section par section (chacune marquée data-effet dans les pages).
   Déclencheurs « une seule fois » posés sur la section (jamais sur l'élément animé), avec un drapeau. */
import { rafraichir, boucle } from './socle/index.js?v=2';

const gsap = window.gsap;

/* Une classe posée quand la section arrive aux deux tiers de l'écran. */
function aLEntree(selecteur, classe, cible = (s) => s, seuil = .25) {
  document.querySelectorAll(selecteur).forEach((el) => {
    const sec = el.closest('section') || el;
    let fait = false;
    const io = new IntersectionObserver((e) => {
      if (fait || !e.some((x) => x.isIntersecting)) return;
      fait = true; cible(el).classList.add(classe); io.disconnect();
    }, { threshold: seuil, rootMargin: '0px 0px -12% 0px' });
    io.observe(sec);
  });
}

/* Filtres sucré / salé : fondu seulement (aucun déplacement), puis positions recalculées. */
function filtres() {
  document.querySelectorAll('[data-filtres]').forEach((groupe) => {
    const sec = groupe.closest('section');
    const cartes = [...sec.querySelectorAll('[data-famille]')];
    groupe.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-filtre]'); if (!b) return;
      groupe.querySelectorAll('button[data-filtre]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const f = b.dataset.filtre;
      cartes.forEach((c) => {
        const montrer = f === 'tout' || c.dataset.famille === f || (f === 'nouveau' && c.dataset.nouveau === 'oui');
        c.hidden = !montrer;
        if (montrer && gsap) gsap.fromTo(c, { opacity: 0 }, { opacity: 1, duration: .35, clearProps: 'opacity' });
      });
      sec.dispatchEvent(new CustomEvent('filtre', { detail: f }));
      rafraichir();
    });
  });
}

/* 404 : le grain tremble, puis éclate au clic (et revient). */
function grain404() {
  const g = document.querySelector('[data-grain-404]'); if (!g) return;
  g.addEventListener('click', () => {
    g.classList.remove('eclate'); void g.offsetWidth; g.classList.add('eclate');
  });
}

/* Événements : l'étiquette suit le texte tapé. */
function etiquette() {
  const champ = document.querySelector('[data-etiquette-champ]');
  const cible = document.querySelector('[data-etiquette-texte]');
  if (!champ || !cible) return;
  const defaut = cible.textContent;
  const boite = cible.closest('.etiquette');
  champ.addEventListener('input', () => {
    cible.textContent = champ.value.trim() || defaut;
    boite.classList.remove('tape'); void boite.offsetWidth; boite.classList.add('tape');
    clearTimeout(boite._t); boite._t = setTimeout(() => boite.classList.remove('tape'), 260);
  });
}

/* Nos popcorns : le rang de sachets glisse doucement au défilement (déclencheur sur le bandeau, image animée). */
function rangQuiGlisse() {
  const fig = document.querySelector('[data-effet="rang-qui-glisse"]');
  if (!fig || !gsap || !window.ScrollTrigger) return;
  const img = fig.querySelector('img');
  gsap.fromTo(img, { xPercent: -3 }, { xPercent: 3, ease: 'none', scrollTrigger: { trigger: fig.parentElement, start: 'top bottom', end: 'bottom top', scrub: .6 } });
}

/* Professionnels : le cercle des 30 km se trace, puis le chiffre compte. */
function rayon() {
  aLEntree('[data-rayon]', 'trace', (el) => el, .3);
}

/* Contact : société et SIREN seulement pour une entreprise ; le bouton éclate en popcorn à l'envoi. */
function contact() {
  const f = document.querySelector('[data-envoi-pop]'); if (!f) return;
  const bloc = f.querySelector('[data-entreprise]');
  const maj = () => { const e = f.querySelector('[data-profil]:checked'); bloc.classList.toggle('cache', !e || e.value !== 'entreprise'); };
  f.querySelectorAll('[data-profil]').forEach((r) => r.addEventListener('change', maj)); setTimeout(maj, 0);
  f.addEventListener('submit', () => setTimeout(() => {
    const b = f.querySelector('[type="submit"]');
    if (b && b.disabled) { const z = b.closest('.envoi-zone'); z.classList.remove('eclate'); void z.offsetWidth; z.classList.add('eclate'); }
  }, 0));
}

/* Notre histoire : un flocon de popcorn fait le voyage du Canada à l'Auvergne, en boucle, le long du trait. */
function trajet() {
  const svg = document.querySelector('[data-trajet]'); if (!svg) return;
  const arc = svg.querySelector('[data-trajet-arc]'), v = svg.querySelector('[data-trajet-voyageur]');
  const L = arc.getTotalLength();
  const placer = (k) => { const p = arc.getPointAtLength(L * k); v.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${(k * 540).toFixed(0)})`); };
  placer(0);
  boucle(svg, (dt, t) => { const k = (t % 4.5) / 4.5; placer(k < .85 ? k / .85 : 1); });
}

export function initEffets() {
  filtres();
  aLEntree('[data-cartes-pop]', 'poppe');
  aLEntree('[data-jauges]', 'remplies');
  aLEntree('[data-confettis]', 'lances', (el) => el, .35);
  grain404();
  etiquette();
  rangQuiGlisse();
  rayon();
  aLEntree('[data-dessins]', 'pleins');
  aLEntree('[data-fil]', 'relie');
  aLEntree('[data-coches]', 'cochees');
  contact();
  trajet();
}
