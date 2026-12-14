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
    <svg viewBox="0 0 100 125" aria-hidden="true"><defs><radialGradient id="g404" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#ffe08a"/><stop offset=".55" stop-color="#e7a020"/><stop offset="1" stop-color="#9b590c"/></radialGradient></defs>
      <path d="M50 122 C10 97 2 37 22 12 C38 -2 62 -2 78 12 C98 37 90 97 50 122 Z" fill="url(#g404)"/><ellipse cx="50" cy="107" rx="13" ry="11" fill="rgba(250,236,200,.75)"/></svg>
  </button>
</section>
`;
