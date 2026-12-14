/* Page 404 : un grain qui n'a pas éclaté (dessiné), qui tremble et éclate au clic. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable fond-chocolat" id="debut">
  <div class="introuvable-texte">
    <h1 data-titre-ouverture><span class="ligne"><span>${c.t('introuvable.titre')}</span></span></h1>
    <p data-info-cle>${c.t('introuvable.texte')}</p>
    <p class="introuvable-actions">${c.lien('accueil', { classe: 'bouton bouton--dore', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('nos-popcorns', { classe: 'bouton bouton--contour-clair', texte: c.t('introuvable.parfums') })}</p>
  </div>
  <button type="button" class="grain-404" data-grain-404 data-effet="grain-404" data-visuel data-iris-centre aria-label="${c.s('introuvable.grain')}">
    <svg viewBox="0 0 100 120" aria-hidden="true"><defs><linearGradient id="g404" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd45e"/><stop offset=".55" stop-color="#eaa21f"/><stop offset="1" stop-color="#a8600f"/></linearGradient><clipPath id="c404"><path d="M50 116 C20 103 4 60 10 26 C16 2 84 2 90 26 C96 60 80 103 50 116 Z"/></clipPath></defs>
      <path d="M50 116 C20 103 4 60 10 26 C16 2 84 2 90 26 C96 60 80 103 50 116 Z" fill="url(#g404)" stroke="rgba(120,70,10,.45)" stroke-width="2"/>
      <g clip-path="url(#c404)"><ellipse cx="50" cy="108" rx="20" ry="24" fill="rgba(255,240,205,.82)"/><ellipse cx="36" cy="29" rx="16" ry="11" transform="rotate(-28 36 29)" fill="rgba(255,255,240,.55)"/></g></svg>
  </button>
</section>
`;
