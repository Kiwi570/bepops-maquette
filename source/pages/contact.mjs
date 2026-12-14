/* Contact. Ouverture scindée : la question du client en très grand à gauche, coordonnées et photo à droite.
   Formulaire (particulier ou entreprise, prérempli depuis la sélection ou un bouton), bouton qui éclate en popcorn
   à l'envoi, puis « bon à savoir ». */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'contact-sachet-1168.webp' };

export default (c) => html`
<section class="ct-tete fond-creme" id="debut" aria-labelledby="ct-titre">
  <div class="conteneur ct-tete-grille">
    <div>
      <h1 id="ct-titre" data-titre-ouverture><span class="ligne"><span>${c.t('ct.titre1')}</span></span> <span class="ligne"><span>${c.t('ct.titre2')}</span></span> <span class="ligne"><span class="caramel">${c.t('ct.titre3')}</span></span></h1>
      <p class="ct-intro">${c.t('ct.intro')}</p>
      <p class="ct-info" data-info-cle>${c.t('ct.info')} · <a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
      <p class="ct-actions"><a class="bouton" href="#demande" data-action-principale data-sans-transition>${c.t('ct.action')}</a></p>
    </div>
    <div class="ct-carte fond-chocolat">
      ${c.media({ nom: 'contact-sachet', alt: c.s('ct.alt'), ratio: '4 / 5', priorite: true, classe: 'ct-media', sizes: '(max-width: 760px) 40vw, 260px', attrs: 'data-iris-centre data-fx="parallaxe"' })}
      <dl class="ct-coord">
        <dt>${c.t('ct.tel')}</dt><dd><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></dd>
        <dt>${c.t('ct.email')}</dt><dd><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></dd>
        <dt>${c.t('ct.adresse')}</dt><dd>${c.site.contact.adresse}</dd>
      </dl>
    </div>
  </div>
</section>

<section class="demande fond-creme" id="demande" aria-labelledby="demande-titre">
  <div class="conteneur demande-grille">
    <h2 id="demande-titre" data-anime="lignes">${c.t('ct.form.titre')}</h2>
    <form class="formulaire" data-formulaire data-envoi-pop action="#" novalidate>
      <fieldset class="champ profil-choix"><legend>${c.t('ct.form.profil')}</legend>
        <label><input type="radio" name="profil" value="particulier" checked data-profil><span>${c.t('ct.form.particulier')}</span></label>
        <label><input type="radio" name="profil" value="entreprise" data-profil><span>${c.t('ct.form.entreprise')}</span></label>
      </fieldset>
      <div class="champs-deux" data-entreprise>
        <div class="champ"><label for="ct-societe">${c.t('ct.form.societe')}</label><input id="ct-societe" name="societe" autocomplete="organization"></div>
        <div class="champ"><label for="ct-siren">${c.t('ct.form.siren')}</label><input id="ct-siren" name="siren" inputmode="numeric" maxlength="11"></div>
      </div>
      <div class="champ"><label for="ct-sujet">${c.t('ct.form.sujet')}</label>
        <select id="ct-sujet" name="sujet">
          <option value="commande">${c.t('ct.form.sujetCommande')}</option>
          <option value="evenement">${c.t('ct.form.sujetEvenement')}</option>
          <option value="revendeur">${c.t('ct.form.sujetRevendeur')}</option>
          <option value="autre">${c.t('ct.form.sujetAutre')}</option>
        </select></div>
      <div class="champs-deux">
        <div class="champ"><label for="ct-prenom">${c.t('ct.form.prenom')}</label><input id="ct-prenom" name="prenom" autocomplete="given-name" required></div>
        <div class="champ"><label for="ct-nom">${c.t('ct.form.nom')}</label><input id="ct-nom" name="nom" autocomplete="family-name"></div>
        <div class="champ"><label for="ct-tel">${c.t('ct.form.tel')}</label><input id="ct-tel" name="tel" type="tel" autocomplete="tel"></div>
        <div class="champ"><label for="ct-email">${c.t('ct.form.email')}</label><input id="ct-email" name="email" type="email" autocomplete="email" required></div>
      </div>
      <div class="champ"><label for="ct-message">${c.t('ct.form.message')}</label><textarea id="ct-message" name="message" rows="5" required></textarea></div>
      <p class="mention-donnees">${c.t('ct.form.donnees')} <span>${c.t('commun.confidentialite')}</span></p>
      <div class="envoi-zone"><button type="submit" class="bouton envoi-bouton" data-effet="envoi-pop">${c.t('ct.form.envoyer')}</button><span class="envoi-flocons" aria-hidden="true" data-audit-ignorer>${[1, 2, 3, 4, 5, 6].map((i) => html`<img src="/assets/images/flocon-${(i % 3) + 1}.png" alt="" width="120" height="120" style="--i:${i}">`)}</span></div>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="infos fond-kraft" id="infos" aria-labelledby="infos-titre">
  <div class="conteneur">
    <h2 id="infos-titre" data-anime="lignes">${c.t('ct.infos.titre')}</h2>
    <dl class="infos-grille" data-anime="cascade">
      ${[1, 2, 3, 4].map((i) => html`<div><dt>${c.t(`ct.infos.i${i}t`)}</dt><dd>${c.t(`ct.infos.i${i}`)}</dd></div>`)}
    </dl>
  </div>
</section>
`;
