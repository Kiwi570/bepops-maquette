/* Effets propres à Be POP's. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles,
   les mesures et la bibliothèque d'effets (posés par attributs dans les pages). Chaque effet propre porte data-effet. */
import { demarrer, versObjet } from './socle/index.js?v=1';
import { initPop } from './pop.js?v=1';
import { initEffets } from './effets-site.js?v=1';
import { initSelection } from './selection.js?v=1';

const gsap = window.gsap;
const html = document.documentElement;
let pop = null;

/* Ouverture de chaque page : lignes du titre qui montent de leur masque (état de départ en CSS). */
function lignesTitre(tl, t) {
  const lignes = document.querySelectorAll('[data-titre-ouverture] .ligne > span');
  if (!lignes.length) { html.classList.add('titre-arrive'); return; }
  const anim = { yPercent: 0, duration: .8, stagger: .1, ease: 'power3.out', onComplete: () => { html.classList.add('titre-arrive'); gsap.set(lignes, { clearProps: 'transform' }); } };
  if (tl) tl.fromTo(lignes, { yPercent: 112 }, anim, t);
  else gsap.fromTo(lignes, { yPercent: 112 }, { ...anim, delay: .15 });
}

demarrer({
  preparer() {
    try { pop = initPop(); } catch (err) { console.error('[pop]', err); }
    try { initEffets(); } catch (err) { console.error('[effets]', err); }
    try { initSelection(); } catch (err) { console.error('[selection]', err); }
  },
  /* Intro (environ 2,4 s) : le logo crème monte, trois grains sautent et éclatent sous lui, puis le logo glisse
     jusqu'à l'objet d'ouverture de la page (le bouton Air chaud sur l'accueil) et le panneau s'ouvre depuis lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-logo', { opacity: 0, y: 18, scale: .92 }, { opacity: 1, y: 0, scale: 1, duration: .5 }, .1)
      .fromTo('.ouverture-grains i', { y: 0, scale: 1 }, { y: -26, duration: .22, stagger: .12, ease: 'power2.out', yoyo: true, repeat: 1 }, .45)
      .to('.ouverture-grains i', { scale: 2.2, opacity: 0, duration: .18, stagger: .12, ease: 'power1.in' }, .85)
      .to('.ouverture-nom, .ouverture-ligne', { opacity: 0, duration: .25 }, 1.0);
    versObjet(tl, { a: 1.05 });
    lignesTitre(tl, 1.6);
    if (pop) tl.call(() => pop.un(), null, 2.2);
    return tl;
  },
  etatFinal() {
    html.classList.add('titre-arrive');
    if (gsap) gsap.set('[data-titre-ouverture] .ligne > span', { clearProps: 'transform' });
  },
  arrivee() { if (gsap) lignesTitre(null); },
});
