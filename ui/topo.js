// Interface « Topo » : une page de guide à gauche, la voie dessinée de bas en haut à la bonne altitude.
// Avec la vidéo 360 (ou sur un écran bas) la page se replie en bande étroite. Sur téléphone debout : panneau en bas.
import { cordee } from 'v/cordee';
import { CONF } from 'v/conf';
import { resume } from 'fiche_topo';
const $ = q => document.querySelector(q), NIV = ['', 'Peu exposé', 'Exposé', 'Passage dangereux'];
const m = x => Math.round(x).toLocaleString('fr-FR') + ' m', txt = (e, t) => { if (e.textContent !== t) e.textContent = t; }, on = (e, c, v) => { if (e.classList.contains(c) !== !!v) e.classList.toggle(c, !!v); };
function el(html, ou = document.body) { const t = document.createElement('template'); t.innerHTML = html.trim(); const e = t.content.firstElementChild; ou.append(e); return e; }
const VITS = [.5, 1, 1.5, 2, 3, 4];
export default A => {
  let K = null; // panneau Technique
  const C = document.body.classList, tel = () => innerWidth < 900 && innerHeight > innerWidth, bande = d => !tel() && (d || innerHeight < 560);
  const p = el(`<section id="topo"><header><button data-a="avant" aria-label="Passage précédent">‹</button><div><h1></h1><p class="ch"></p></div><button data-a="apres" aria-label="Passage suivant">›</button></header>
    <div id="voie"><svg></svg></div><div id="film"></div>
    <div id="vits" role="group" aria-label="Vitesse de lecture">${VITS.map(v => `<button data-v="${v}">${String(v).replace('.', ',')}</button>`).join('')}</div>
    <div class="act1"><button data-a="marcher"></button><button data-a="video"></button></div>
    <div class="act2"><button data-a="suivre"></button><button data-a="topo">Topo</button><button data-a="dangers" title="Dangers et conseils">Dangers</button><button data-a="son"></button><button data-a="reglages">Réglages</button></div></section>`);
  if (!resume()) p.querySelector('[data-a=topo]').hidden = true;
  $('#film').append($('#vtxt'), $('#vclips')); $('#reglages').insertAdjacentHTML('afterbegin', '<b>Réglages</b>'); $('#paide').textContent = 'Glisse pour regarder, clic droit ou ZQSD pour te déplacer, molette pour la vitesse';
  const retour = document.createElement('button'); retour.id = 'retour'; retour.textContent = '← Fermer'; $('#fiche').prepend(retour); retour.onclick = () => A.details(false);
  const T = { marcher: () => $('#bpov').click(), video: () => $('#bvid').click(), suivre: () => $('#lire').click(), son: () => A.son(!A.etat().son), reglages: () => $('#reglages').hidden = !$('#reglages').hidden, avant: () => $('#prec').click(), apres: () => $('#suiv').click(),
    topo: () => { A.onglet('topo'); A.details(true); },
    dangers: () => { const o = !C.contains('det'); if (o) A.onglet('passage'); A.details(o); } };
  p.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) { T[b.dataset.a](); b.blur(); A.redessine(); } });
  // curseur de la vidéo, sous les deux images
  const fr = el('<div id="frise"><button aria-label="Lecture ou pause"></button><span class="t0"></span><div class="rail"><input type="range" min="0" step="0.5" value="0" aria-label="Avancer ou reculer dans la vidéo"><div class="reps"></div></div><span class="t1"></span></div>'), fi = fr.querySelector('input'), fb = fr.querySelector('button'), mn = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; let fTire = false, fT = 0, fC = '';
  fb.onclick = () => { $('#lire').click(); fb.blur(); }; fi.addEventListener('pointerdown', () => fTire = true); for (const t of ['pointerup', 'pointercancel', 'change']) fi.addEventListener(t, () => { if (fTire || t === 'change') { fTire = false; A.filmVa(+fi.value); fi.blur(); } });
  fi.addEventListener('input', () => { txt(fr.querySelector('.t0'), mn(+fi.value)); fi.style.setProperty('--p', fi.value / fi.max * 100 + '%'); if (performance.now() - fT > 150) { fT = performance.now(); A.filmVa(+fi.value); } });
  const frise = e => { const f = A.film(); if (!f || !f.d) return; const c = f.id + Math.round(f.d); if (c !== fC) { fC = c; fi.max = f.d; txt(fr.querySelector('.t1'), mn(f.d)); fr.querySelector('.reps').innerHTML = f.reperes.map(r => `<i style="left:${r.t / f.d * 100}%" title="${r.nom.replace(/"/g, '&quot;')}"></i>`).join(''); }
    txt(fb, e.auto ? '❚❚' : '▶'); if (!fTire) { fi.value = f.t; fi.style.setProperty('--p', f.t / f.d * 100 + '%'); txt(fr.querySelector('.t0'), mn(f.t)); } };
  const bv = [...p.querySelectorAll('#vits button')]; bv.forEach(b => b.onclick = () => { A.vitesse(+b.dataset.v); b.blur(); });
  // pendant la vidéo : 3D dans ses yeux ou vue d'en haut, et une ligne de données
  const vu = el('<div id="vue3" role="group" aria-label="Vue de la 3D"><button data-h="0">Dans ses yeux</button><button data-h="1">Vu d\'en haut</button></div>'), bh = [...vu.children]; bh.forEach(b => b.onclick = () => { A.hautMet(b.dataset.h === '1'); b.blur(); });
  const dn = el('<div id="donnees"><p><b></b> altitude</p><p><b></b> pente</p><p><b></b> à monter</p><p><b></b> à parcourir</p><p class="reg"></p></div>'), db = [...dn.querySelectorAll('b')], dr = dn.querySelector('.reg'), ROSE = ['le nord', 'le nord-est', "l'est", 'le sud-est', 'le sud', 'le sud-ouest', "l'ouest", 'le nord-ouest'];
  const donnees = e => { bh.forEach(b => { const o = (b.dataset.h === '1') === e.haut; on(b, 'actif', o); b.setAttribute('aria-pressed', o); }); if (!e.duo) return; txt(db[0], m(e.alt)); txt(db[1], Math.round(e.pente) + '°'); txt(db[2], m(Math.round(e.reste / 5) * 5)); txt(db[3], e.restant < 950 ? m(Math.round(e.restant / 10) * 10) : (e.restant / 1000).toFixed(1).replace('.', ',') + ' km'); txt(dr, `Regarde vers ${ROSE[Math.round(e.az / 45) % 8]}${e.vers ? ', côté ' + e.vers : ''}`); };
  // place de la 3D ; la vidéo prend exactement la même taille à côté (ou dessous sur téléphone)
  A.MISE.marge = 20; A.MISE.rect = d => { const W = innerWidth, h = innerHeight - (d && !tel() ? 84 : 0); if (C.contains('tech') && C.contains('det')) C.remove('tech'); const D = C.contains('tech') && !tel() ? Math.min(392, W * .4) : 0, w = W - D; document.body.style.setProperty('--d', D + 'px'); on(document.body, 'bande', bande(d)); on(document.body, 'tel', tel());
    if (tel()) { const b = h - (d ? 296 : 204), v = d ? Math.floor((b - 3) * part) : b; vide(0, v + 3, w, b - v - 3); poseSep(true, 0, b, 0, v - 10, w, 23); return [0, 0, w, v]; }
    const g = C.contains('det') ? C.contains('large') && !d ? Math.min(880, Math.max(392, w * .58)) : Math.min(392, w * .45) : bande(d) ? (d && h >= 560 && w > 1000 ? 312 : 184) : 392, l = d ? Math.floor((w - g - 3) * part) : w - g; document.body.style.setProperty('--g', g + 'px'); vide(g + l + 3, 0, w - g - l - 3, h); poseSep(false, g, w - g, g + l - 5, 0, 13, h); document.body.style.setProperty('--l', l + 'px'); return [g, 0, l, h]; };
  // séparation entre la 3D et la vidéo : on la glisse, double-clic = moitié-moitié
  const sp = el('<div id="sepa" role="separator" aria-label="Glisser pour agrandir un côté" title="Glisse pour agrandir un côté, double-clic pour remettre au milieu"><i></i></div>'); let part = clampP(+localStorage.getItem('part') || .5), sR = null, sF = 0;
  function clampP(v) { return Math.min(.85, Math.max(.15, v)); }
  const partMet = v => { part = clampP(v); try { localStorage.setItem('part', part); } catch { } if (!sF) sF = requestAnimationFrame(() => { sF = 0; A.taille(); }); };
  sp.onpointerdown = e => { sR = true; sp.setPointerCapture(e.pointerId); C.add('glisse'); e.preventDefault(); }; sp.onpointermove = e => { if (sR) partMet(sp._v ? (e.clientY - sp._a) / sp._l : (e.clientX - sp._a) / sp._l); }; sp.onpointerup = sp.onpointercancel = () => { sR = null; C.remove('glisse'); }; sp.ondblclick = () => partMet(.5);
  const poseSep = (v, a, l, x, y, w, h) => { sp._v = v; sp._a = a; sp._l = l; sp.className = v ? 'v' : ''; Object.assign(sp.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' }); };
  const vide = (x, y, w, h) => Object.assign($('#video').style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', right: 'auto', bottom: 'auto' });
  const V = $('#voie'), sv = V.querySelector('svg'), h1 = p.querySelector('h1'), ch = p.querySelector('.ch'), bt = {}; p.querySelectorAll('[data-a]').forEach(b => bt[b.dataset.a] = b);
  V.after(el('<p id="legv"><span><i class="v360"></i>Vidéo 360</span><span class="d">Passage dangereux</span></p>'));
  let B = [], X, Y, der = -1;
  function dessine() { const h = V.clientHeight, w = V.clientWidth; if (h < 60) { X = null; return; } const et = C.contains('bande'), e = et ? 44 : 84, g = et ? 14 : 26, lab = et ? 74 : 124; X = s => g + s / A.LON * e; Y = z => h - 20 - (z - 1700) / 3150 * (h - 44); der = -1;
    let d = '', c = ''; A.PTS.forEach((q, i) => { if (i % 4 === 0) d += `${i ? 'L' : 'M'}${X(i * A.pas).toFixed(1)} ${Y(q.y).toFixed(1)}`; }); for (let z = 2000; z <= 4800; z += 400) c += `<path class="cn" d="M0 ${Y(z)}H${w}"/><text class="cz" x="${et ? 4 : w - 12}" y="${Y(z) - 4}" text-anchor="${et ? 'start' : 'end'}">${z}</text>`;
    sv.setAttribute('viewBox', `0 0 ${w} ${h}`); sv.innerHTML = `${c}<path class="mont" d="${d}L${X(A.LON)} ${h}L${g} ${h}Z"/><path class="tr" d="${d}"/><path class="fait"/>`;
    // noms écartés pour ne jamais se chevaucher
    const pas = Math.min(27, (h - 28) / (A.P.length - 1)), v = A.P.map(q => Y(q.pos.y)), L = v.slice(); for (let k = 0; k < 80; k++) { for (let i = 1; i < L.length; i++) { const r = pas - (L[i - 1] - L[i]); if (r > 0) { L[i - 1] += r / 2; L[i] -= r / 2; } } L[0] = Math.min(L[0], h - 14); L[L.length - 1] = Math.max(L.at(-1), 14); }
    B.forEach(b => b.remove()); B = A.P.map((q, i) => { const R = q.danger === 3 ? ' d' : ''; sv.insertAdjacentHTML('beforeend', `<path class="lien" d="M${X(q.s)} ${v[i]}L${lab} ${L[i]}"/><circle class="pt${R}" cx="${X(q.s)}" cy="${v[i]}" r="4"/>`);
      const b = el(`<button class="lieu${R}" title="${q.nom.replace(/"/g, '&quot;')}" style="top:${L[i]}px;height:${pas}px;left:${lab + 2}px">${A.avec360[i] ? '<i class="v360" aria-label="Vidéo 360"></i>' : ''}<span>${q.nom}</span></button>`, V); b.onclick = () => { A.va(i); b.blur(); }; return b; });
    sv.insertAdjacentHTML('beforeend', '<circle class="moi" r="7"/>'); maj(); }
  function maj() { K?.maj(); const e = A.etat(); frise(e); donnees(e); const q = A.P[e.i]; txt(h1, q ? q.nom : CONF.titre); txt(ch, q ? `${m(e.alt)}, pente ${Math.round(e.pente)}°. ${NIV[q.danger]}` : resume() || (tel() ? 'Avance avec les flèches' : 'Clique un endroit pour y aller')); on(ch, 'd', q?.danger === 3); on(ch, 'v', !!A.avec360[e.i]);
    txt(bt.marcher, e.pov ? 'Revoir de haut' : 'Marcher dedans'); txt(bt.video, e.duo ? 'Fermer la vidéo' : 'Vidéo 360'); bt.video.hidden = !Object.keys(A.videos || {}).length; txt(bt.suivre, e.auto ? 'Pause' : e.duo ? 'Lecture' : 'Avancer seul'); txt(bt.son, e.son ? 'Couper le son' : 'Mettre le son'); on(bt.marcher, 'actif', e.pov); on(p, 'vite', e.duo || e.auto); { const M = A.vtMax(), v = Math.min(A.vitesse(), M); bv.forEach(b => { const n = +b.dataset.v; on(b, 'actif', n === v); if (b.hidden !== n > M) b.hidden = n > M; }); } on(bt.dangers, 'actif', C.contains('det')); on(bt.reglages, 'actif', !$('#reglages').hidden);
    B.forEach((b, i) => on(b, 'ici', i === e.i)); if (!X || der === e.s) return; der = e.s; const c = sv.querySelector('.moi'); c.setAttribute('cx', X(e.s)); c.setAttribute('cy', Y(e.alt)); let f = ''; for (let i = 0; i * A.pas <= e.s; i += 4) f += `${i ? 'L' : 'M'}${X(i * A.pas).toFixed(1)} ${Y(A.PTS[i].y).toFixed(1)}`; sv.querySelector('.fait').setAttribute('d', f || 'M0 0'); }
  // glisser le long de la voie : on va au point le plus proche de la souris
  let y0 = null, tire = false; const vers = e => { const r = V.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let k = 0, n = 1e9; for (let i = 0; i < A.PTS.length; i += 2) { const d = Math.abs(Y(A.PTS[i].y) - y) + Math.abs(X(i * A.pas) - x) * .15; if (d < n) { n = d; k = i; } } A.sauter(k * A.pas); };
  V.addEventListener('pointerdown', e => { if (!X) return; y0 = e.clientY; tire = false; if (!e.target.closest('.lieu')) { tire = true; V.setPointerCapture(e.pointerId); vers(e); } }); V.addEventListener('pointermove', e => { if (y0 === null) return; if (!tire && Math.abs(e.clientY - y0) > 5) { tire = true; V.setPointerCapture(e.pointerId); } if (tire) vers(e); });
  for (const t of ['pointerup', 'pointercancel']) V.addEventListener(t, () => y0 = null);
  K = cordee(A); A.MISE.trame = maj; new ResizeObserver(dessine).observe(V); A.taille(); document.fonts?.ready.then(A.redessine);
};
