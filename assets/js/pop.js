/* Le moment de l'accueil : « Le pop ». Le visiteur maintient le bouton d'air chaud (souris, doigt ou clavier) :
   les grains chauffent, tremblent et éclatent en flocons qui volent puis retombent en tas. Un appui court donne une
   bouffée (quelques grains). Quatre engagements s'allument à 25, 50, 75 et 100 % des grains éclatés.
   Démonstration : un grain éclate tout seul toutes les 2,2 s (cinq au plus), arrêtée définitivement au premier geste.
   Dessin en canvas 2D, sprites dessinés une fois, tas mis en cache ; boucle du socle (à l'écran seulement). */
import { boucle } from './socle/index.js?v=2';

const alea = (a, b) => a + Math.random() * (b - a);
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

function spriteGrain(s, chaud) {
  /* Grain de maïs vu de face : large et arrondi en haut, pointe pâle en bas (le germe), reflet sur la couronne. */
  const c = document.createElement('canvas'); c.width = s; c.height = Math.round(s * 1.2);
  const x = c.getContext('2d'), w = s, h = c.height;
  const forme = () => {
    x.beginPath();
    x.moveTo(w * .5, h * .97);
    x.bezierCurveTo(w * .2, h * .86, w * .04, h * .5, w * .1, h * .22);
    x.bezierCurveTo(w * .16, h * .02, w * .84, h * .02, w * .9, h * .22);
    x.bezierCurveTo(w * .96, h * .5, w * .8, h * .86, w * .5, h * .97);
  };
  forme();
  const g = x.createLinearGradient(0, 0, w, h);
  if (chaud) { g.addColorStop(0, '#ffcf6a'); g.addColorStop(.5, '#ef6a1d'); g.addColorStop(1, '#93290a'); }
  else { g.addColorStop(0, '#ffd45e'); g.addColorStop(.55, '#eaa21f'); g.addColorStop(1, '#a8600f'); }
  x.fillStyle = g; x.fill();
  x.save(); forme(); x.clip();
  x.beginPath(); x.ellipse(w * .5, h * .9, w * .2, h * .2, 0, 0, Math.PI * 2); x.fillStyle = chaud ? 'rgba(255,220,170,.55)' : 'rgba(255,240,205,.82)'; x.fill();
  x.beginPath(); x.ellipse(w * .36, h * .24, w * .16, h * .09, -.5, 0, Math.PI * 2); x.fillStyle = 'rgba(255,255,240,.55)'; x.fill();
  x.restore();
  x.lineWidth = Math.max(1, s / 22); x.strokeStyle = chaud ? 'rgba(110,30,5,.5)' : 'rgba(120,70,10,.45)'; forme(); x.stroke();
  return c;
}

function spriteFlocon(s) {
  const c = document.createElement('canvas'); c.width = c.height = s;
  const x = c.getContext('2d'), m = s / 2;
  const n = 5 + Math.floor(Math.random() * 3), bosses = [{ dx: 0, dy: 0, r: s * .2 }];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + alea(-.3, .3), d = s * alea(.13, .21);
    bosses.push({ dx: Math.cos(a) * d, dy: Math.sin(a) * d, r: s * alea(.12, .17) });
  }
  x.save(); x.translate(m + s * .02, m + s * .035); x.fillStyle = 'rgba(110,64,20,.32)';
  bosses.forEach((b) => { x.beginPath(); x.arc(b.dx, b.dy, b.r, 0, Math.PI * 2); x.fill(); }); x.restore();
  bosses.forEach((b) => {
    const g = x.createRadialGradient(m + b.dx - b.r * .35, m + b.dy - b.r * .4, b.r * .1, m + b.dx, m + b.dy, b.r * 1.05);
    g.addColorStop(0, '#fffdf6'); g.addColorStop(.6, '#f7e8c6'); g.addColorStop(1, '#d9b077');
    x.fillStyle = g; x.beginPath(); x.arc(m + b.dx, m + b.dy, b.r, 0, Math.PI * 2); x.fill();
  });
  const a = alea(0, Math.PI * 2);
  x.save(); x.translate(m + Math.cos(a) * s * .1, m + Math.sin(a) * s * .1); x.rotate(a);
  x.fillStyle = '#c4781f'; x.beginPath(); x.ellipse(0, 0, s * .07, s * .045, 0, 0, Math.PI * 2); x.fill(); x.restore();
  return c;
}

export function initPop() {
  const sec = document.querySelector('[data-moment].pop');
  const cv = sec && sec.querySelector('[data-pop-canvas]');
  if (!sec || !cv || !cv.getContext) return null;
  const ctx = cv.getContext('2d');
  const btn = sec.querySelector('[data-pop-bouton]');
  const rejouer = sec.querySelector('[data-pop-rejouer]');
  const annonce = sec.querySelector('[data-pop-annonce]');
  const items = [...sec.querySelectorAll('[data-engagement]')];
  const finiEl = sec.querySelector('[data-pop-fini]');
  const suite = sec.querySelector('[data-pop-suite]');
  const tas = document.createElement('canvas'), tctx = tas.getContext('2d');

  let W = 0, H = 0, dpr = 1, base = 0, cx = 0, ecart = 0, taille = 16, flo = 40, echelle = 1, plafond = 0;
  let grains = [], volants = [], poses = [], eclats = [], hauteurs = [], COL = 6;
  const vapeurs = Array.from({ length: 9 }, (_, i) => ({ dx: (i - 4) * 30, r: 40 + (i % 3) * 18, vitesse: .07 + (i % 4) * .015, phase: i / 9 }));
  let presse = false, debutAppui = 0, chaleur = 0, demo = true, prochaineDemo = 1.6, demos = 0, eclates = 0, total = 0, fini = false;
  const sprites = { grain: null, chaud: null, flocons: [] };

  function mesurer() {
    const r = sec.getBoundingClientRect();
    W = Math.round(r.width); H = Math.round(r.height);
    dpr = Math.min(window.devicePixelRatio || 1, matchMedia('(max-width: 760px)').matches ? 1.5 : 1.25);
    cv.width = W * dpr; cv.height = H * dpr; tas.width = cv.width; tas.height = cv.height;
    const telephone = W < 761;
    const barres = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--barres-h')) || 0;
    base = H - (telephone ? barres + 6 : 10);
    const b = btn.getBoundingClientRect();
    cx = b.width ? b.left - r.left + b.width / 2 : W * .72;
    ecart = telephone ? W * .4 : Math.min(W * .19, 300);
    taille = telephone ? 12 : 15;
    flo = telephone ? 38 : Math.min(56, 34 + W / 60);
    echelle = Math.sqrt(Math.max(H, 500) / 900);
    plafond = H * (telephone ? .13 : .22);
    hauteurs = new Array(Math.ceil(W / COL) + 1).fill(0);
    if (!sprites.grain) {
      sprites.grain = spriteGrain(32, false); sprites.chaud = spriteGrain(32, true);
      for (let i = 0; i < 7; i++) sprites.flocons.push(spriteFlocon(96));
    }
  }

  function placerGrains() {
    total = W < 761 ? 44 : 96;
    grains = []; volants = []; poses = []; eclats = []; eclates = 0; fini = false;
    hauteurs.fill(0); tctx.clearRect(0, 0, tas.width, tas.height);
    const butte = taille * (W < 761 ? 3.4 : 5.2);
    for (let i = 0; i < total; i++) {
      const u = Math.max(-1, Math.min(1, gauss()));
      const x = cx + u * ecart;
      const y = base - butte * (1 - u * u) * Math.random() - taille * .6;
      grains.push({ x, y, r: alea(-.6, .6), chaleur: 0, seuil: alea(.3, 1.5), vitesse: alea(.7, 1.4), eclate: false });
    }
    grains.sort((a, b) => a.y - b.y);
    items.forEach((li) => li.classList.remove('allume'));
    if (rejouer) rejouer.hidden = true;
    if (suite) suite.hidden = true;
    if (finiEl) finiEl.hidden = true;
  }

  /* Hauteur maximale du tas en dôme autour de la machine. */
  function plafondA(x) { const u = (x - cx) / (ecart * (W < 761 ? 1.6 : 1.3)); return plafond * Math.max(.14, 1 - u * u); }
  function hauteurA(x) { const i = Math.max(0, Math.min(hauteurs.length - 1, Math.round(x / COL))); return hauteurs[i]; }
  function poser(f) {
    const i0 = Math.round(f.x / COL), rc = Math.ceil(f.s * .5 / COL);
    for (let k = -rc; k <= rc; k++) {
      const i = i0 + k; if (i < 0 || i >= hauteurs.length) continue;
      const v = (1 - Math.abs(k) / (rc + 1)) * f.s * .55;
      hauteurs[i] = Math.min(plafondA(i * COL), Math.max(hauteurs[i], base - f.y + v * .42));
    }
    poses.push({ fx: f.x / W, dy: base - f.y, s: f.s, a: f.a, sp: f.sp });
    dessinerPose(f.x, f.y, f.s, f.a, f.sp);
  }
  function dessinerPose(x, y, s, a, sp) {
    tctx.save(); tctx.setTransform(dpr, 0, 0, dpr, 0, 0); tctx.translate(x, y); tctx.rotate(a);
    tctx.drawImage(sprites.flocons[sp], -s / 2, -s / 2, s, s); tctx.restore();
  }

  function eclater(g) {
    if (g.eclate) return;
    g.eclate = true; eclates++;
    const s = flo * alea(.8, 1.15);
    volants.push({ x: g.x, y: g.y, vx: alea(-1, 1) * Math.min(W * .22, 340) + (g.x - cx) * 1.3, vy: -alea(700, 1250) * echelle * (W < 761 ? .72 : 1), a: g.r, va: alea(-9, 9), s, sp: Math.floor(Math.random() * sprites.flocons.length), rebonds: 0, t: 0 });
    eclats.push({ x: g.x, y: g.y, t: 0 });
    const part = eclates / total;
    items.forEach((li, i) => {
      if (part >= (i + 1) / 4 - .001 && !li.classList.contains('allume')) {
        li.classList.add('allume');
        if (annonce) annonce.textContent = li.textContent.trim();
      }
    });
    if (eclates >= total && !fini) {
      fini = true;
      if (rejouer) rejouer.hidden = false;
      if (suite) suite.hidden = false;
      if (finiEl) finiEl.hidden = false;
      if (annonce && finiEl) annonce.textContent = finiEl.textContent;
    }
  }

  function bouffee(n) {
    const restants = grains.filter((g) => !g.eclate);
    for (let i = 0; i < Math.min(n, restants.length); i++) {
      const g = restants[Math.floor(Math.random() * restants.length)];
      setTimeout(() => eclater(g), i * 70);
    }
  }

  function arreterDemo() { if (!demo) return; demo = false; btn.classList.remove('invite'); }

  function appuyer() { arreterDemo(); presse = true; debutAppui = performance.now(); btn.classList.add('chauffe'); }
  function relacher() {
    if (!presse) return;
    presse = false;
    if (performance.now() - debutAppui < 240) bouffee(W < 761 ? 4 : 9);
  }
  btn.addEventListener('pointerdown', (e) => { e.preventDefault(); try { btn.setPointerCapture(e.pointerId); } catch {} appuyer(); });
  btn.addEventListener('pointerup', relacher);
  btn.addEventListener('pointercancel', relacher);
  btn.addEventListener('lostpointercapture', relacher);
  btn.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!presse) appuyer(); } });
  btn.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); relacher(); } });
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
  if (rejouer) rejouer.addEventListener('click', () => { placerGrains(); btn.focus(); });

  function pas(dt) {
    chaleur += ((presse ? 1 : 0) - chaleur) * Math.min(1, dt * (presse ? 3.2 : 2.2));
    sec.style.setProperty('--chaleur', chaleur.toFixed(3));
    if (!presse && chaleur < .02) btn.classList.remove('chauffe');

    if (demo && !fini) {
      prochaineDemo -= dt;
      if (prochaineDemo <= 0) {
        prochaineDemo = 2.2;
        if (demos < 10) { demos++; bouffee(1); } else arreterDemo();
      }
    }
    for (const g of grains) {
      if (g.eclate) continue;
      g.chaleur = Math.max(0, g.chaleur + (chaleur > .12 ? dt * chaleur * g.vitesse * .75 : -dt * .5));
      if (g.chaleur >= g.seuil) eclater(g);
    }
    const grav = 2300 * echelle;
    for (let i = volants.length - 1; i >= 0; i--) {
      const f = volants[i];
      f.t += dt; f.vy += grav * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.a += f.va * dt;
      const r = f.s * .45;
      const gauche = W < 761 ? r : Math.max(r, W * .5);
      if (f.x < gauche) { f.x = gauche; f.vx = Math.abs(f.vx) * .5; }
      if (f.x > W - r) { f.x = W - r; f.vx = -Math.abs(f.vx) * .5; }
      const sol = base - hauteurA(f.x) - r * .6;
      if (f.vy > 0 && f.y >= sol) {
        f.y = sol;
        if (f.vy > 260 * echelle && f.rebonds < 2) { f.vy *= -.32; f.vx *= .55; f.va *= .5; f.rebonds++; }
        else {
          /* Pente du tas : un flocon posé sur une pointe roule vers le côté le plus bas (au plus trois pas). */
          for (let k = 0; k < 3; k++) {
            const hc = hauteurA(f.x), hg = hauteurA(f.x - f.s * .5), hd = hauteurA(f.x + f.s * .5);
            if (hc - Math.min(hg, hd) <= f.s * .28 && hc < plafondA(f.x) - 2) break;
            f.x = Math.max(gauche, Math.min(W - r, f.x + (hg < hd ? -1 : 1) * f.s * .45));
          }
          f.y = base - hauteurA(f.x) - r * .6;
          volants.splice(i, 1); poser(f);
        }
      }
    }
    for (let i = eclats.length - 1; i >= 0; i--) { eclats[i].t += dt; if (eclats[i].t > .3) eclats.splice(i, 1); }
  }

  function dessiner(t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    /* Lumière chaude posée sur le plan de travail, sous la machine (plus vive quand ça chauffe). */
    const lg = ctx.createRadialGradient(cx, base, 0, cx, base, ecart * 1.7);
    lg.addColorStop(0, `rgba(242,179,61,${.2 + chaleur * .22})`); lg.addColorStop(1, 'rgba(242,179,61,0)');
    ctx.save(); ctx.translate(cx, base); ctx.scale(1, .26); ctx.translate(-cx, -base);
    ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(cx, base, ecart * 1.7, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(tas, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const kw = taille, kh = taille * 1.2;
    /* Vapeur qui monte de la machine, toujours un peu (la boucle discrète du premier écran), plus forte quand ça chauffe. */
    for (const v of vapeurs) {
      const k = ((t * v.vitesse + v.phase) % 1);
      const y = base - taille * 3 - k * H * .42 * (1 + chaleur * .4), x = cx + v.dx + Math.sin(k * 6 + v.phase * 9) * 26 * (1 + chaleur);
      const a = Math.sin(k * Math.PI) * ((W < 761 ? .11 : .17) + chaleur * .22);
      const rv = v.r * (1 + k) * (W < 761 ? 1 : 1.8);
      const gr = ctx.createRadialGradient(x, y, 0, x, y, rv);
      gr.addColorStop(0, `rgba(255,236,200,${a})`); gr.addColorStop(1, 'rgba(255,236,200,0)');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, rv, 0, Math.PI * 2); ctx.fill();
    }
    for (const g of grains) {
      if (g.eclate) continue;
      const p = Math.min(1, g.chaleur / g.seuil);
      const tremble = p > .35 ? (p - .35) * 3.2 : .35 * Math.max(0, Math.sin(t * 2.1 + g.seuil * 7));
      const x = g.x + Math.sin(t * 61 + g.seuil * 10) * tremble, y = g.y + Math.cos(t * 53 + g.vitesse * 9) * tremble * .6;
      ctx.save(); ctx.translate(x, y); ctx.rotate(g.r);
      ctx.drawImage(sprites.grain, -kw / 2, -kh / 2, kw, kh);
      if (p > .05) { ctx.globalAlpha = Math.min(1, p * 1.1); ctx.drawImage(sprites.chaud, -kw / 2, -kh / 2, kw, kh); }
      ctx.restore();
    }
    for (const e of eclats) {
      const k = e.t / .3, rr = 10 + k * 28;
      ctx.strokeStyle = `rgba(255,243,220,${(1 - k) * .7})`; ctx.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(e.x + Math.cos(a) * rr * .55, e.y + Math.sin(a) * rr * .55); ctx.lineTo(e.x + Math.cos(a) * rr, e.y + Math.sin(a) * rr); ctx.stroke();
      }
    }
    for (const f of volants) {
      ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.a);
      const sc = Math.min(1, .35 + f.t * 6);
      ctx.drawImage(sprites.flocons[f.sp], -f.s * sc / 2, -f.s * sc / 2, f.s * sc, f.s * sc);
      ctx.restore();
    }
  }

  let ancienW = 0, ancienH = 0;
  function redimensionner() {
    const r = sec.getBoundingClientRect();
    if (Math.abs(r.width - ancienW) < 2 && Math.abs(r.height - ancienH) < 40) return;
    ancienW = r.width; ancienH = r.height;
    mesurer(); placerGrains();
  }
  redimensionner();
  let attente;
  new ResizeObserver(() => { clearTimeout(attente); attente = setTimeout(redimensionner, 150); }).observe(sec);
  btn.classList.add('invite');

  boucle(sec, (dt, t) => { pas(dt); dessiner(t); });

  return {
    /** Un grain éclate (intro). */
    un() { bouffee(1); },
    /** Visiteur arrivé en retour arrière : pile prête, rien ne bouge. */
    calme() { arreterDemo(); },
  };
}
