/* Professionnels. Ouverture « grand chiffre » : 30 km en très grand sur le cercle dessiné qui se trace autour de l'atelier.
   Pour qui (trois photos, trois lieux), ce qu'on vous livre (sachets qui se posent sur l'étagère), comment commander, formulaire revendeur. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'professionnels', fichier: 'professionnels', imagePartage: 'grok/pros-epicerie-1168.webp' };

const etagere = html`<svg viewBox="0 0 520 200" aria-hidden="true" class="dessin"><rect x="10" y="168" width="500" height="14" rx="4" class="d-bois"/>
  ${[0, 1, 2, 3, 4, 5].map((i) => { const h = [70, 86, 104, 124, 86, 70][i]; const w = h * .55; const x = 30 + i * 80; return html`<g transform="translate(${x} ${168 - h})"><g class="d-saute" style="--d:${i * 0.1}s"><path d="M${w * .08} 0 L${w * .92} 0 L${w} ${h} L0 ${h} Z" class="d-kraft"/><rect x="0" y="${h * .36}" width="${w}" height="${h * .2}" class="d-bande"/><path d="M${w / 2} ${h * .3} l${w * .16} ${h * .08} v${h * .16} l${-w * .16} ${h * .08} l${-w * .16} ${-h * .08} v${-h * .16} z" class="d-fenetre"/></g></g>`; })}</svg>`;

export default (c) => html`
<section class="pro-tete fond-kraft" id="debut" aria-labelledby="pro-titre">
  <div class="conteneur pro-tete-grille">
    <div>
      <h1 id="pro-titre" data-titre-ouverture><span class="ligne"><span>${c.t('pro.titre1')}</span></span> <span class="ligne"><span>${c.t('pro.titre2')}</span></span></h1>
      <p class="pro-intro">${c.t('pro.intro')}</p>
      <p class="pro-actions"><a class="bouton" href="#revendeur" data-action-principale data-sans-transition>${c.t('pro.action')}</a><span data-info-cle>${c.t('pro.info')}</span></p>
    </div>
    <figure class="pro-cercle" data-visuel data-iris-centre="disque" data-rayon>
      <svg viewBox="0 0 400 400" aria-hidden="true" data-effet="rayon-qui-se-trace">
        <circle class="cercle-fond" cx="200" cy="200" r="190"/>
        <circle class="cercle-trait" cx="200" cy="200" r="178" pathLength="100"/>
        <circle class="cercle-interieur" cx="200" cy="200" r="118"/>
        <circle class="cercle-centre" cx="200" cy="292" r="9"/><circle class="cercle-onde" cx="200" cy="292" r="9"/>
      </svg>
      <figcaption><span class="pro-chiffre">30<small>km</small></span><span class="pro-legende">${c.t('pro.legende')}</span></figcaption>
    </figure>
  </div>
</section>

<section class="pour-qui fond-creme" id="pour-qui" aria-labelledby="pour-qui-titre">
  <div class="conteneur">
    <h2 id="pour-qui-titre" data-anime="lignes">${c.t('pro.pourQui.titre')}</h2>
    <ul class="lieux">
      ${[['grok/pros-epicerie', 'epicerie'], ['grok/pros-cafe', 'cafe'], ['grok/pros-hotel', 'hotel']].map(([img, k]) => html`<li class="lieu">
        ${c.media({ nom: img, alt: c.s(`pro.pourQui.${k}Alt`), ratio: '3 / 2', classe: 'lieu-media', sizes: '(max-width: 760px) 100vw, 30vw', attrs: 'data-anime="rideau"' })}
        <h3>${c.t(`pro.pourQui.${k}`)}</h3>
        <p>${c.t(`pro.pourQui.${k}Texte`)}</p>
      </li>`)}
    </ul>
    <ul class="lieux-autres" data-anime="cascade">
      ${['autre1', 'autre2', 'autre3'].map((k) => html`<li><strong>${c.t(`pro.pourQui.${k}`)}</strong><span>${c.t(`pro.pourQui.${k}Texte`)}</span></li>`)}
    </ul>
  </div>
</section>

<section class="livre fond-chocolat" id="formats" aria-labelledby="livre-titre">
  <div class="conteneur livre-grille">
    <div>
      <h2 id="livre-titre" data-anime="lignes">${c.t('pro.livre.titre')}</h2>
      <p data-anime>${c.t('pro.livre.texte')}</p>
      <ul class="livre-liste" data-anime="cascade">
        ${['l1', 'l2', 'l3'].map((k) => html`<li>${c.t(`pro.livre.${k}`)}</li>`)}
      </ul>
    </div>
    <svg width="0" height="0" class="motifs" aria-hidden="true" focusable="false"><defs><pattern id="motif-pop" width="26" height="22" patternUnits="userSpaceOnUse"><rect width="26" height="22" fill="#f2c867"/><g fill="#fff4dc" stroke="#d6a95c" stroke-width="1.2"><circle cx="6" cy="6" r="4.5"/><circle cx="10" cy="9" r="4"/><circle cx="19" cy="15" r="4.6"/><circle cx="22" cy="11" r="3.4"/><circle cx="4" cy="18" r="3.6"/></g><circle cx="9" cy="5" r="1.4" fill="#c4781f"/><circle cx="20" cy="13" r="1.3" fill="#c4781f"/></pattern></defs></svg>
    <div class="etagere" data-dessins data-visuel data-effet="comptoir-qui-se-remplit">${etagere}</div>
  </div>
</section>

<section class="commander fond-creme" id="commander" aria-labelledby="commander-titre">
  <div class="conteneur">
    <h2 id="commander-titre" data-anime="lignes">${c.t('pro.commander.titre')}</h2>
    <ol class="commander-liste" data-anime="cascade">
      ${['c1', 'c2', 'c3'].map((k) => html`<li><strong>${c.t(`pro.commander.${k}t`)}</strong><span>${c.t(`pro.commander.${k}`)}</span></li>`)}
    </ol>
  </div>
</section>

<section class="revendeur fond-creme" id="revendeur" aria-labelledby="revendeur-titre">
  <div class="conteneur revendeur-grille">
    <div>
      <h2 id="revendeur-titre" data-anime="lignes">${c.t('pro.form.titre')}</h2>
      <p data-anime>${c.t('pro.form.texte')}</p>
      <p class="revendeur-contact"><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a><br><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
    </div>
    <form class="formulaire" data-formulaire action="#" novalidate>
      <div class="champs-deux">
        <div class="champ"><label for="pr-societe">${c.t('pro.form.societe')}</label><input id="pr-societe" name="societe" autocomplete="organization" required></div>
        <div class="champ"><label for="pr-siren">${c.t('pro.form.siren')}</label><input id="pr-siren" name="siren" inputmode="numeric" maxlength="11"></div>
      </div>
      <div class="champ"><label for="pr-lieu">${c.t('pro.form.lieu')}</label><select id="pr-lieu" name="lieu">${c.donnees.pros.map((p) => html`<option>${p}</option>`)}<option>${c.t('pro.form.autreLieu')}</option></select></div>
      <div class="champs-deux">
        <div class="champ"><label for="pr-nom">${c.t('pro.form.nom')}</label><input id="pr-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="pr-tel">${c.t('pro.form.tel')}</label><input id="pr-tel" name="tel" type="tel" autocomplete="tel"></div>
      </div>
      <div class="champ"><label for="pr-email">${c.t('pro.form.email')}</label><input id="pr-email" name="email" type="email" autocomplete="email" required></div>
      <div class="champ"><label for="pr-message">${c.t('pro.form.message')}</label><textarea id="pr-message" name="message" rows="4"></textarea></div>
      <p class="mention-donnees">${c.t('pro.form.donnees')} <span>${c.t('commun.confidentialite')}</span></p>
      <button type="submit" class="bouton">${c.t('pro.form.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="carte-fin fond-kraft" id="suivre" aria-labelledby="pro-fin-titre">
  <div class="conteneur carte-fin-boite">
    <h2 id="pro-fin-titre" data-anime="mots">${c.t('pro.fin.titre')}</h2>
    <p><a class="bouton bouton--chocolat" href="${c.site.contact.instagram}" target="_blank" rel="noopener">${c.t('commun.instagram')}</a></p>
  </div>
</section>
`;
