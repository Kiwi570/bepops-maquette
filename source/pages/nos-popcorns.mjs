/* Nos popcorns (page de catégorie). Ouverture « titre puis bandeau » : très grand titre, puis le rang de sachets en
   bandeau large qui glisse au défilement. Catalogue filtrable, fiches complètes, sélection en tiroir qui part en
   demande de commande (aucun total : le site actuel ne donne pas de prix par taille). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'nos-popcorns', fichier: 'nos-popcorns', imagePartage: 'gamme-rang-1280.webp' };

export default (c) => html`
<section class="catalogue-tete fond-creme" id="debut" aria-labelledby="np-titre">
  <div class="conteneur catalogue-tete-texte">
    <h1 id="np-titre" data-titre-ouverture><span class="ligne"><span>${c.t('np.titre1')}</span></span> <span class="ligne"><span class="caramel">${c.t('np.titre2')}</span></span></h1>
    <div>
      <p class="catalogue-intro">${c.t('np.intro')}</p>
      <p class="catalogue-actions"><a class="bouton" href="#catalogue" data-action-principale data-sans-transition>${c.t('np.action')}</a><span data-info-cle>${c.t('np.info')}</span></p>
    </div>
  </div>
  <div class="bandeau-rang">
    ${c.media({ nom: 'gamme-rang', alt: c.s('np.alt'), ratio: '2 / 1', priorite: true, classe: 'bandeau-rang-media', sizes: '100vw', attrs: 'data-iris-centre data-effet="rang-qui-glisse"' })}
  </div>
</section>

<section class="catalogue fond-creme" id="catalogue" aria-labelledby="catalogue-titre">
  <div class="conteneur">
    <div class="section-tete">
      <h2 id="catalogue-titre" data-anime="lignes">${c.t('np.catalogue.titre')}</h2>
      <div>
        <p data-anime>${c.t('np.catalogue.texte')}</p>
        <div class="filtres" role="group" aria-label="${c.s('accueil.parfums.filtrer')}" data-filtres="catalogue">
          <button type="button" data-filtre="tout" aria-pressed="true">${c.t('accueil.parfums.tout')}</button>
          <button type="button" data-filtre="sucre" aria-pressed="false">${c.t('accueil.parfums.sucres')}</button>
          <button type="button" data-filtre="sale" aria-pressed="false">${c.t('accueil.parfums.sales')}</button>
          <button type="button" data-filtre="nouveau" aria-pressed="false">${c.t('np.nouveautes')}</button>
        </div>
      </div>
    </div>
    <ul class="fiches">
      ${c.donnees.parfums.map((p) => html`<li class="fiche" id="${p.id}" data-famille="${p.famille}" data-nouveau="${p.statut === 'Nouveauté' ? 'oui' : 'non'}" data-parfum="${p.id}" data-nom="${p.nom}">
        <div class="fiche-visuel">
          ${c.media({ nom: p.image, alt: c.s('np.altFiche') + ' ' + p.nom, ratio: '4 / 5', classe: 'fiche-media', sizes: '(max-width: 760px) 40vw, 220px', attrs: 'data-anime="rideau"' })}
          ${p.statut ? html`<span class="badge${p.statut === 'À venir' ? ' badge--avenir' : ''}">${p.statut}</span>` : ''}
        </div>
        <div class="fiche-corps">
          <h3>${p.nom}</h3>
          <p class="fiche-prix" data-prix>${p.prix}</p>
          <p class="fiche-court">${p.court}</p>
          <details class="fiche-details">
            <summary>${c.t('np.composition')}</summary>
            <p><strong>${c.t('np.ingredients')}</strong> ${p.ingredients || c.s('np.ingredientsAVenir')}</p>
            <p><strong>${c.t('np.allergenes')}</strong> ${p.allergenes || c.s('np.allergenesSurDemande')}</p>
          </details>
          ${p.statut === 'À venir'
            ? html`<p class="fiche-avenir">${c.lien('contact', { params: { sujet: 'autre', message: c.s('np.prevenirMessage') + ' ' + p.nom }, classe: 'bouton bouton--contour', texte: c.t('np.prevenir') })}</p>`
            : html`<fieldset class="fiche-tailles"><legend>${c.t('np.taille')}</legend>
                ${['S', 'M', 'L', 'XL'].map((t, i) => html`<label><input type="radio" name="taille-${p.id}" value="${t}"${i === 1 ? html` checked` : ''}><span>${t}</span></label>`)}
              </fieldset>
              <button type="button" class="bouton fiche-ajouter" data-ajouter="${p.id}" aria-label="${c.s('np.ajouterAria')} ${p.nom}">${c.t('np.ajouter')}</button>`}
        </div>
      </li>`)}
    </ul>
    <p class="catalogue-note">${c.t('np.note')}</p>
  </div>
</section>

<section class="bientot fond-kraft" id="livraison" aria-labelledby="bientot-titre">
  <div class="conteneur bientot-grille">
    <h2 id="bientot-titre" data-anime="lignes">${c.t('np.bientot.titre')}</h2>
    <ul class="bientot-liste" data-anime="cascade">
      ${['b1', 'b2', 'b3'].map((k) => html`<li><strong>${c.t(`np.bientot.${k}t`)}</strong><span>${c.t(`np.bientot.${k}`)}</span></li>`)}
    </ul>
  </div>
</section>

<section class="bande-fin fond-chocolat" id="suite" aria-labelledby="np-fin-titre">
  <div class="conteneur bande-fin-grille">
    <h2 id="np-fin-titre" data-anime="mots">${c.t('np.fin.titre')}</h2>
    <p>${c.lien('evenements', { classe: 'bouton bouton--dore', texte: c.t('np.fin.action') })}</p>
  </div>
</section>

<button type="button" class="selection-bouton" data-selection-bouton aria-controls="selection" aria-expanded="false" hidden>
  <span>${c.t('commun.selection')}</span><span class="selection-compte" data-selection-compte>0</span>
</button>
<aside id="selection" class="selection fond-creme" data-selection data-recouvrement data-retirer="${c.s('np.selection.retirer')}" data-ajoute="${c.s('np.selection.ajoute')}" role="dialog" aria-modal="true" aria-labelledby="selection-titre" hidden>
  <div class="selection-tete"><h2 id="selection-titre">${c.t('commun.selection')}</h2><button type="button" class="selection-fermer" data-selection-fermer>${c.t('commun.fermer')}</button></div>
  <p class="selection-vide" data-selection-vide>${c.t('np.selection.vide')}</p>
  <ul class="selection-liste" data-selection-liste></ul>
  <p class="selection-note">${c.t('np.selection.note')}</p>
  <a class="bouton selection-envoyer" href="${c.url('contact', 'demande')}" data-selection-envoyer data-libelle="${c.libelle('contact')}">${c.t('np.selection.envoyer')}</a>
</aside>
`;
