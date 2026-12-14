/* Notre histoire. Ouverture typographique : le trait pointillé du Canada à l'Auvergne se dessine sous le titre.
   Le voyage (photo des épis en parallaxe), les règles de la maison (coches qui se cochent), du grain au sachet
   (photo des grains en plein cadre), fin : les neuf parfums en vignettes. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'notre-histoire', fichier: 'notre-histoire', imagePartage: 'grok/grains-1280.webp' };

export default (c) => html`
<section class="hi-tete fond-chocolat" id="debut" aria-labelledby="hi-titre">
  <div class="conteneur hi-tete-texte">
    <h1 id="hi-titre" data-titre-ouverture><span class="ligne"><span>${c.t('hi.titre1')}</span></span> <span class="ligne"><span>${c.t('hi.titre2')}</span></span> <span class="ligne"><span class="dore">${c.t('hi.titre3')}</span></span></h1>
    <div class="hi-tete-bas">
      <p class="hi-intro">${c.t('hi.intro')}</p>
      <p class="hi-actions">${c.lien('nos-popcorns', { classe: 'bouton bouton--dore', texte: c.t('hi.action'), attrs: 'data-action-principale' })}<span data-info-cle>${c.t('hi.info')}</span></p>
    </div>
  </div>
  <figure class="hi-trajet" data-visuel data-iris-centre>
    <svg viewBox="0 0 1200 220" preserveAspectRatio="xMidYMid meet" role="img" aria-labelledby="hi-carte" data-trajet>
      <title id="hi-carte">${c.t('hi.carte')}</title>
      <path class="hi-arc" data-trajet-arc d="M120 170 C 360 20 840 20 1080 150"/>
      <g class="hi-voyageur" data-trajet-voyageur data-effet="trace-canada"><circle r="16" class="hi-voyageur-halo"/><image href="/assets/images/flocon-1.png" x="-20" y="-20" width="40" height="40"/></g>
      <circle class="hi-point" cx="120" cy="170" r="12"/><circle class="hi-point hi-point--arrivee" cx="1080" cy="150" r="14"/>
      <text class="hi-lieu" x="120" y="212" text-anchor="middle">${c.t('hi.canada')}</text>
      <text class="hi-lieu" x="1080" y="200" text-anchor="middle">${c.t('hi.auvergne')}</text>
      <text class="hi-mer" x="600" y="128" text-anchor="middle">${c.t('hi.atlantique')}</text>
    </svg>
  </figure>
</section>

<section class="voyage fond-creme" id="voyage" aria-labelledby="voyage-titre">
  <div class="conteneur voyage-grille">
    ${c.media({ nom: 'epis', alt: c.s('hi.voyage.alt'), ratio: '4 / 5', classe: 'voyage-media', sizes: '(max-width: 760px) 100vw, 38vw', cadrage: '60% 50%', attrs: 'data-fx="parallaxe"' })}
    <div>
      <h2 id="voyage-titre" data-anime="lignes">${c.t('hi.voyage.titre')}</h2>
      <p data-anime>${c.t('hi.voyage.texte')}</p>
      <p data-anime>${c.t('hi.voyage.texte2')}</p>
    </div>
  </div>
</section>

<section class="regles fond-kraft" id="regles" aria-labelledby="regles-titre">
  <div class="conteneur regles-grille">
    <h2 id="regles-titre" data-anime="lignes">${c.t('hi.regles.titre')}</h2>
    <ul class="regles-liste" data-coches data-visuel>
      ${[1, 2, 3, 4, 5].map((i) => html`<li style="--i:${i}"><span class="coche" aria-hidden="true" data-effet="recette-testee"></span><span>${c.t(`hi.regles.r${i}`)}</span></li>`)}
    </ul>
  </div>
</section>

<section class="grain fond-chocolat" id="grain" aria-labelledby="grain-titre">
  ${c.media({ nom: 'grok/grains', alt: c.s('hi.grain.alt'), classe: 'grain-fond', sizes: '100vw', cadrage: '55% 50%', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur grain-boite">
    <h2 id="grain-titre" data-anime="lignes">${c.t('hi.grain.titre')}</h2>
    <p data-anime>${c.t('hi.grain.texte')}</p>
  </div>
</section>

<section class="vignettes fond-creme" id="parfums" aria-labelledby="hi-fin-titre">
  <div class="conteneur">
    <div class="vignettes-tete">
      <h2 id="hi-fin-titre" data-anime="mots">${c.t('hi.fin.titre')}</h2>
      ${c.lien('nos-popcorns', { classe: 'bouton', texte: c.t('hi.fin.action') })}
    </div>
    <ul class="vignettes-rang" data-anime="cascade">
      ${c.donnees.parfums.map((p) => html`<li><a href="${c.url('nos-popcorns', p.id)}" data-libelle="${c.libelle('nos-popcorns')}">${c.media({ nom: p.image, alt: '', ratio: '1 / 1', classe: 'vignette-media', sizes: '140px' })}<span>${p.nom}</span></a></li>`)}
    </ul>
  </div>
</section>
`;
