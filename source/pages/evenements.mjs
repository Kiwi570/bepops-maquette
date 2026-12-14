/* Événements. Ouverture scindée : titre et texte à gauche, photo de réception à droite (parallaxe).
   Occasions, trois formats dessinés (bocaux qui se remplissent), étapes reliées par un fil, devis avec aperçu de l'étiquette. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'evenements', fichier: 'evenements', imagePartage: 'grok/evenements-ouverture-1280.webp' };

const bar = html`<svg viewBox="0 0 240 180" aria-hidden="true" class="dessin"><rect x="18" y="128" width="204" height="14" rx="4" class="d-bois"/><rect x="34" y="142" width="10" height="34" class="d-bois"/><rect x="196" y="142" width="10" height="34" class="d-bois"/>
  ${[0, 1, 2].map((i) => html`<g transform="translate(${44 + i * 56} 40)"><rect x="0" y="12" width="44" height="76" rx="10" class="d-verre"/><rect x="3" y="15" width="38" height="70" rx="8" class="d-plein" style="--d:${i * 0.15}s"/><rect x="-2" y="2" width="48" height="12" rx="4" class="d-couvercle"/></g>`)}</svg>`;
const paquets = html`<svg viewBox="0 0 240 180" aria-hidden="true" class="dessin">${[0, 1, 2].map((i) => html`<g transform="translate(${26 + i * 66} ${60 - (i % 2) * 14})"><g class="d-saute" style="--d:${i * 0.12}s"><path d="M6 14 L52 14 L56 104 L2 104 Z" class="d-kraft"/><rect x="2" y="44" width="54" height="22" class="d-bande"/><path d="M29 40 l12 7 v14 l-12 7 l-12 -7 v-14 z" class="d-fenetre"/><rect x="34" y="78" width="26" height="16" rx="3" class="d-etiquette"/></g></g>`)}</svg>`;
const vrac = html`<svg viewBox="0 0 240 180" aria-hidden="true" class="dessin"><g class="d-saute"><path d="M70 24 L170 24 L184 166 L56 166 Z" class="d-kraft"/><rect x="58" y="72" width="124" height="38" class="d-bande"/><path d="M120 64 l22 13 v26 l-22 13 l-22 -13 v-26 z" class="d-fenetre"/></g>${[0, 1, 2, 3, 4].map((i) => html`<circle cx="${92 + i * 14}" cy="${22 - (i % 2) * 6}" r="9" class="d-flocon"/>`)}</svg>`;

export default (c) => html`
<section class="ev-tete fond-creme" id="debut" aria-labelledby="ev-titre">
  <div class="ev-tete-texte">
    <p class="surtitre">${c.t('ev.surtitre')}</p>
    <h1 id="ev-titre" data-titre-ouverture><span class="ligne"><span>${c.t('ev.titre1')}</span></span> <span class="ligne"><span>${c.t('ev.titre2')}</span></span></h1>
    <p class="ev-intro">${c.t('ev.intro')}</p>
    <p class="ev-actions"><a class="bouton" href="#devis" data-action-principale data-sans-transition>${c.t('ev.action')}</a><span data-info-cle>${c.t('ev.info')}</span></p>
  </div>
  ${c.media({ nom: 'grok/evenements-ouverture', alt: c.s('ev.alt'), priorite: true, classe: 'ev-tete-media', sizes: '(max-width: 760px) 100vw, 52vw', cadrage: '60% 50%', attrs: 'data-fx="parallaxe" data-iris-centre' })}
</section>

<section class="occasions fond-creme" id="occasions" aria-labelledby="occasions-titre">
  <div class="conteneur occasions-grille">
    <div>
      <h2 id="occasions-titre" data-anime="lignes">${c.t('ev.occasions.titre')}</h2>
      <ul class="occasions-liste" data-anime="cascade">
        ${c.donnees.occasions.map((o) => html`<li>${o}</li>`)}
      </ul>
    </div>
    ${c.media({ nom: 'grok/seminaire', alt: c.s('ev.occasions.alt'), ratio: '3 / 2', classe: 'occasions-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="zoom"' })}
  </div>
</section>

<section class="formules fond-kraft" id="formules" aria-labelledby="formules-titre">
  <div class="conteneur">
    <h2 id="formules-titre" data-anime="lignes">${c.t('ev.formules.titre')}</h2>
    <svg width="0" height="0" class="motifs" aria-hidden="true" focusable="false"><defs><pattern id="motif-pop" width="26" height="22" patternUnits="userSpaceOnUse"><rect width="26" height="22" fill="#f2c867"/><g fill="#fff4dc" stroke="#d6a95c" stroke-width="1.2"><circle cx="6" cy="6" r="4.5"/><circle cx="10" cy="9" r="4"/><circle cx="19" cy="15" r="4.6"/><circle cx="22" cy="11" r="3.4"/><circle cx="4" cy="18" r="3.6"/></g><circle cx="9" cy="5" r="1.4" fill="#c4781f"/><circle cx="20" cy="13" r="1.3" fill="#c4781f"/></pattern></defs></svg>
    <ul class="formules-grille" data-dessins>
      ${[['bar', bar], ['paquets', paquets], ['vrac', vrac]].map(([k, d]) => html`<li class="formule">
        <div class="formule-dessin" data-visuel data-effet="bocaux-qui-se-remplissent">${d}</div>
        <h3>${c.t(`ev.formules.${k}`)}</h3>
        <p>${c.t(`ev.formules.${k}Texte`)}</p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="etapes fond-creme" id="etapes" aria-labelledby="etapes-titre">
  <div class="conteneur">
    <h2 id="etapes-titre" data-anime="lignes">${c.t('ev.etapes.titre')}</h2>
    <ol class="etapes-liste" data-fil>
      ${[1, 2, 3].map((i) => html`<li><span class="etape-num">${i}</span><span class="etape-fil" aria-hidden="true" data-effet="fil-des-etapes"></span><h3>${c.t(`ev.etapes.e${i}`)}</h3><p>${c.t(`ev.etapes.e${i}Texte`)}</p></li>`)}
    </ol>
  </div>
</section>

<section class="devis fond-creme" id="devis" aria-labelledby="devis-titre">
  <div class="conteneur devis-grille">
    <div class="devis-apercu">
      <h2 id="devis-titre" data-anime="lignes">${c.t('ev.devis.titre')}</h2>
      <p>${c.t('ev.devis.texte')}</p>
      <div class="etiquette-scene fond-chocolat" data-visuel>
        <div class="etiquette-sachet" aria-hidden="true"><span class="etiquette-fenetre"></span></div>
        <p class="etiquette" data-effet="etiquette-personnalisee"><span class="etiquette-texte" data-etiquette-texte>${c.t('ev.devis.etiquetteDefaut')}</span></p>
        <p class="etiquette-note">${c.t('ev.devis.etiquetteNote')}</p>
      </div>
    </div>
    <form class="formulaire" data-formulaire action="#" novalidate>
      <div class="champs-deux">
        <div class="champ"><label for="ev-occasion">${c.t('ev.devis.occasion')}</label><select id="ev-occasion" name="occasion">${c.donnees.occasions.map((o) => html`<option>${o}</option>`)}</select></div>
        <div class="champ"><label for="ev-date">${c.t('ev.devis.date')}</label><input id="ev-date" name="date" type="date"></div>
        <div class="champ"><label for="ev-invites">${c.t('ev.devis.invites')}</label><input id="ev-invites" name="invites" type="number" min="1" inputmode="numeric"></div>
        <div class="champ"><label for="ev-format">${c.t('ev.devis.format')}</label><select id="ev-format" name="format"><option>${c.t('ev.formules.bar')}</option><option>${c.t('ev.formules.paquets')}</option><option>${c.t('ev.formules.vrac')}</option><option>${c.t('ev.devis.formatConseil')}</option></select></div>
      </div>
      <fieldset class="champ parfums-choix"><legend>${c.t('ev.devis.parfums')}</legend>
        ${c.donnees.parfums.filter((p) => p.statut !== 'À venir').map((p) => html`<label><input type="checkbox" name="parfums" value="${p.nom}"><span>${p.nom}</span></label>`)}
      </fieldset>
      <div class="champ"><label for="ev-etiquette">${c.t('ev.devis.etiquette')}</label><input id="ev-etiquette" name="etiquette" maxlength="32" data-etiquette-champ autocomplete="off"></div>
      <div class="champs-deux">
        <div class="champ"><label for="ev-nom">${c.t('ev.devis.nom')}</label><input id="ev-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="ev-tel">${c.t('ev.devis.tel')}</label><input id="ev-tel" name="tel" type="tel" autocomplete="tel"></div>
      </div>
      <div class="champ"><label for="ev-email">${c.t('ev.devis.email')}</label><input id="ev-email" name="email" type="email" autocomplete="email" required></div>
      <div class="champ"><label for="ev-message">${c.t('ev.devis.message')}</label><textarea id="ev-message" name="message" rows="4"></textarea></div>
      <p class="mention-donnees">${c.t('ev.devis.donnees')} <span>${c.t('commun.confidentialite')}</span></p>
      <button type="submit" class="bouton">${c.t('ev.devis.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="bande-fin fond-chocolat" id="question" aria-labelledby="ev-fin-titre">
  <div class="conteneur bande-fin-grille">
    <h2 id="ev-fin-titre" data-anime="mots">${c.t('ev.fin.titre')}</h2>
    <p class="bande-fin-actions"><a class="bouton bouton--dore" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a></p>
  </div>
</section>
`;
