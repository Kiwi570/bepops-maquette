/* Accueil Be POP's. Le moment « Le pop » est l'ouverture même (data-moment) : le visiteur maintient l'air chaud,
   les grains éclatent et les quatre engagements s'allument. Il remplace le bloc des engagements. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'gamme-1280.webp' };

export default (c) => html`
<section class="pop ecran fond-chocolat" id="debut" data-moment data-effet="pop" aria-labelledby="pop-titre">
  <canvas class="pop-canvas" data-pop-canvas aria-hidden="true" data-audit-ignorer></canvas>
  <div class="pop-texte">
    <p class="pop-surtitre">${c.t('accueil.pop.surtitre')}</p>
    <h1 class="pop-titre" id="pop-titre" data-titre-ouverture><span class="ligne"><span>${c.t('accueil.pop.titre1')}</span></span> <span class="ligne"><span class="dore">${c.t('accueil.pop.titre2')}</span></span> <span class="ligne"><span>${c.t('accueil.pop.titre3')}</span></span></h1>
    <p class="pop-intro masque-ecran-bas">${c.t('accueil.pop.texte')}</p>
    <p class="pop-actions">
      ${c.lien('nos-popcorns', { classe: 'bouton bouton--dore', texte: c.t('accueil.pop.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('contact', { ancre: 'demande', classe: 'bouton bouton--contour-clair pop-devis', texte: c.t('accueil.pop.devis') })}
    </p>
    <p class="pop-info" data-info-cle>${c.t('accueil.pop.info')}</p>
    <ul class="pop-engagements" aria-label="${c.s('accueil.pop.aide')}">
      ${[1, 2, 3, 4].map((i) => html`<li data-engagement="${i}"><span class="pop-coche" aria-hidden="true"></span><span>${c.t(`accueil.pop.e${i}`)}</span></li>`)}
    </ul>
    <p class="visuellement-cache" role="status" data-pop-annonce></p>
  </div>
  <div class="pop-machine">
    <button type="button" class="pop-bouton" data-pop-bouton data-iris-centre="disque" aria-describedby="pop-aide">
      <span class="pop-bouton-nom">${c.t('accueil.pop.bouton')}</span>
      <span class="pop-bouton-consigne">${c.t('accueil.pop.consigne')}</span>
    </button>
    <p id="pop-aide" class="visuellement-cache">${c.t('accueil.pop.aide')}</p>
    <p class="visuellement-cache" data-pop-fini hidden>${c.t('accueil.pop.fini')}</p>
    <button type="button" class="pop-rejouer" data-pop-rejouer hidden>${c.t('accueil.pop.rejouer')}</button>
    <a class="pop-suite" href="#parfums" data-pop-suite data-sans-transition hidden>${c.t('accueil.pop.suite')}</a>
  </div>
</section>

<section class="parfums fond-creme" id="parfums" aria-labelledby="parfums-titre">
  <div class="conteneur">
    <div class="section-tete">
      <h2 id="parfums-titre" data-anime="lignes">${c.t('accueil.parfums.titre1')} <span class="caramel">${c.t('accueil.parfums.titre2')}</span> ${c.t('accueil.parfums.titre3')}</h2>
      <div>
        <p data-anime>${c.t('accueil.parfums.texte')}</p>
        <div class="filtres" role="group" aria-label="${c.s('accueil.parfums.filtrer')}" data-filtres="accueil">
          <button type="button" data-filtre="tout" aria-pressed="true">${c.t('accueil.parfums.tout')}</button>
          <button type="button" data-filtre="sucre" aria-pressed="false">${c.t('accueil.parfums.sucres')}</button>
          <button type="button" data-filtre="sale" aria-pressed="false">${c.t('accueil.parfums.sales')}</button>
        </div>
      </div>
    </div>
    <div class="parfums-rail" role="region" aria-label="${c.s('accueil.parfums.rail')}" tabindex="0">
    <ul class="parfums-grille" data-cartes-pop>
      ${c.donnees.parfums.map((p, i) => html`<li class="carte-parfum" data-famille="${p.famille}" style="--i:${i}">
        <a href="${c.url('nos-popcorns', p.id)}" data-libelle="${c.libelle('nos-popcorns')}" class="carte-parfum-lien" data-survol="incline">
          ${c.media({ nom: p.image, alt: '', ratio: '4 / 5', classe: 'carte-parfum-media', sizes: '(max-width: 760px) 46vw, (max-width: 1100px) 30vw, 230px', attrs: 'data-effet="cartes-qui-poppent"' })}
          ${p.statut ? html`<span class="badge${p.statut === 'À venir' ? ' badge--avenir' : ''}">${p.statut}</span>` : ''}
          <span class="carte-parfum-nom">${p.nom}</span>
          <span class="carte-parfum-prix" data-prix>${p.prix}</span>
        </a>
      </li>`)}
      <li class="carte-parfum carte-parfum--suite">${c.lien('nos-popcorns', { classe: 'carte-suite-lien', texte: c.t('accueil.parfums.suite') })}</li>
    </ul>
    </div>
    <p class="rail-consigne" aria-hidden="true">${c.t('accueil.parfums.glisser')}</p>
  </div>
</section>

<section class="tailles fond-kraft" id="tailles" aria-labelledby="tailles-titre">
  <div class="conteneur tailles-grille">
    ${c.media({ nom: 'gamme', alt: c.s('accueil.tailles.alt'), ratio: '4 / 3', classe: 'tailles-media', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-fx="parallaxe"' })}
    <div>
      <h2 id="tailles-titre" data-anime="lignes">${c.t('accueil.tailles.titre')}</h2>
      <p data-anime>${c.t('accueil.tailles.texte')}</p>
      <ul class="jauges" data-jauges>
        ${c.donnees.tailles.map((t) => html`<li>
          <span class="jauge-lettre">${t.lettre}</span>
          <span class="jauge-corps"><span class="jauge-volume">${t.volume}</span><span class="jauge-barre"><i style="--v:${t.part}" data-effet="jauge-contenances"></i></span><span class="jauge-usage">${t.usage}</span></span>
        </li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="dedans fond-creme" id="dedans" aria-labelledby="dedans-titre">
  <div class="conteneur dedans-grille">
    <div>
      <h2 id="dedans-titre" data-anime="lignes">${c.t('accueil.dedans.titre')}</h2>
      <p data-anime>${c.t('accueil.dedans.texte')}</p>
      <ul class="voisins" data-anime="cascade">
        ${c.donnees.voisins.map((v) => html`<li><strong>${v.nom}</strong><span>${v.ou}</span></li>`)}
      </ul>
      <p>${c.lien('notre-histoire', { classe: 'lien-fleche', texte: c.t('accueil.dedans.suite') })}</p>
    </div>
    <figure class="carte-voisins" data-visuel>
      <svg viewBox="0 0 620 300" role="img" aria-labelledby="carte-voisins-titre" data-fx="trace" data-effet="circuit-court">
        <title id="carte-voisins-titre">${c.t('accueil.dedans.carte')}</title>
        <path class="carte-fond" d="M30 70 C 120 20 260 30 380 40 S 580 50 600 120 S 560 270 430 280 S 140 290 60 250 S -10 130 30 70 Z"/>
        <text class="carte-dep" x="52" y="66">${c.t('accueil.dedans.departement')}</text>
        <g class="carte-traits">
          <path data-fx-trait d="M80 220 C 200 120 330 90 446 102"/>
          <path data-fx-trait d="M550 140 C 520 112 490 104 452 102"/>
          <path data-fx-trait d="M396 186 C 410 150 430 120 446 104"/>
        </g>
        <circle class="carte-ville" cx="290" cy="132" r="6"/><text class="carte-ville-nom" x="290" y="170" text-anchor="middle">Clermont-Ferrand</text>
        <g class="carte-point carte-point--atelier"><circle cx="447" cy="102" r="14"/><circle class="carte-onde" cx="447" cy="102" r="14"/></g>
        <text class="carte-nom carte-nom--atelier" x="612" y="66" text-anchor="end">Pont-du-Château · l'atelier</text>
        <circle class="carte-point" cx="80" cy="221" r="9"/><text class="carte-nom" x="40" y="258">Olby · le chèvre</text>
        <circle class="carte-point" cx="551" cy="140" r="9"/><text class="carte-nom" x="612" y="182" text-anchor="end">Moissat · le miel</text>
        <circle class="carte-point" cx="396" cy="186" r="9"/><text class="carte-nom" x="396" y="230" text-anchor="middle">Cournon · le chocolat</text>
      </svg>
      <figcaption>${c.t('accueil.dedans.legende')}</figcaption>
    </figure>
  </div>
</section>

<section class="evenements fond-chocolat" id="evenements" aria-labelledby="evenements-titre">
  <div class="conteneur evenements-grille">
    <div class="evenements-visuel">
      ${c.media({ nom: 'grok/fete', alt: c.s('accueil.evenements.alt'), ratio: '4 / 5', classe: 'evenements-media', sizes: '(max-width: 760px) 100vw, 42vw', cadrageMobile: '50% 50%', attrs: 'data-fx="zoom"' })}
      <div class="confettis" aria-hidden="true" data-audit-ignorer data-confettis>
        ${[1, 2, 3, 4, 5, 6, 7].map((i) => html`<img src="/assets/images/flocon-${(i % 3) + 1}.png" alt="" width="120" height="120" loading="lazy" style="--i:${i}" data-effet="confettis-popcorn">`)}
      </div>
    </div>
    <div>
      <p class="surtitre">${c.t('accueil.evenements.surtitre')}</p>
      <h2 id="evenements-titre" data-anime="lignes">${c.t('accueil.evenements.titre')}</h2>
      <p data-anime>${c.t('accueil.evenements.texte')}</p>
      <ul class="formats" data-anime="cascade">
        ${c.donnees.formats.map((f) => html`<li><strong>${f.nom}</strong><span>${f.texte}</span></li>`)}
      </ul>
      <p class="evenements-actions">${c.lien('evenements', { ancre: 'devis', classe: 'bouton bouton--dore', texte: c.t('accueil.evenements.action'), attrs: 'data-survol="magnetique"' })}<span>${c.t('accueil.evenements.delai')}</span></p>
    </div>
  </div>
</section>

<section class="pros fond-creme" id="pros" aria-labelledby="pros-titre">
  <div class="conteneur pros-grille">
    <div class="pros-rayon" data-visuel aria-hidden="true">
      <span class="pros-onde" data-effet="zone-30km"></span><span class="pros-onde pros-onde--2"></span><span class="pros-onde pros-onde--3"></span>
      <span class="pros-chiffre">30<small>km</small></span>
    </div>
    <div>
      <h2 id="pros-titre" data-anime="lignes">${c.t('accueil.pros.titre')}</h2>
      <p data-anime>${c.t('accueil.pros.texte')}</p>
      <ul class="pros-liste" data-anime="cascade">
        ${c.donnees.pros.map((p) => html`<li>${p}</li>`)}
      </ul>
      <p>${c.lien('professionnels', { classe: 'bouton bouton--chocolat', texte: c.t('accueil.pros.action') })}</p>
    </div>
  </div>
</section>

<section class="appel fond-chocolat" id="appel" aria-labelledby="appel-titre">
  ${c.media({ nom: 'grok/caramel', alt: c.s('accueil.appel.alt'), classe: 'appel-fond', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur appel-boite">
    <h2 id="appel-titre" data-anime="lignes">${c.t('accueil.appel.titre1')} <span class="dore">${c.t('accueil.appel.titre2')}</span>&nbsp;?</h2>
    <p data-anime>${c.t('accueil.appel.texte')}</p>
    <p class="appel-actions">
      ${c.lien('contact', { ancre: 'demande', classe: 'bouton bouton--dore', texte: c.t('accueil.appel.action'), attrs: 'data-survol="magnetique"' })}
      <a class="bouton bouton--contour-clair" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>
    </p>
    <p class="appel-mail"><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
  </div>
</section>
`;
