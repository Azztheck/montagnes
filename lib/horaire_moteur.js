// Horaire de course : durées de base par tronçon (vraies sorties), plans en jours, réparties selon le relief.
// H = { REP: [ids des repères, 'bas' et 'haut' compris], BASE: { m: [h par tronçon en montant], d: [h par tronçon en descendant, du haut vers le bas] },
//   PLANS: [{ id, nom, vu, d: [heures de départ], j: [[départ, ..., arrivée] par jour], pied: heures de marche avant le bas }], VRAIES: [[titre, id camptocamp, texte]], intro, departs (html), acces (html),
//   descente: [[id, nom affiché]], vide si on redescend ailleurs, tard: heure au sommet jugée tardive, fin: [[id, heure limite, texte]], nuit: [fin, début] }
// programme(ctx) : l'heure prévue à chaque étape, aller et retour. L'interface la montre sur les étapes ; tout changement envoie l'événement « plan ».
const C = 'https://www.camptocamp.org/outings/';
const cinq = h => Math.round(h * 12) * 5;
// réglages communs à toutes les voies : date, et ce que montrent les étiquettes (h heures, dn dénivelé, cot cotation, deg pente)
export const course = mem => ({ date: '', aff: { h: false, dn: true, cot: true, deg: true }, ...mem('course', {}) });
const NS = { ete: 'Été', hiver: 'Hiver', printemps: 'Printemps' }, AFF = { h: 'Heures', dn: 'Dénivelé', cot: 'Cotation', deg: 'Pente' }, saisonDe = d => d ? { 12: 'hiver', 1: 'hiver', 2: 'hiver', 3: 'hiver', 4: 'printemps', 5: 'printemps', 6: 'ete', 7: 'ete', 8: 'ete', 9: 'ete' }[+d.slice(5, 7)] || 'automne' : null;
// date de départ, choisie ici ou dans l'onglet Météo. Une date d'été ou d'hiver met la neige et, si elles existent, les données de cette saison
export function poseDate({ mem, garde, CHOIX }, d) { const K = course(mem); K.date = d; garde('course', K); const s = saisonDe(d), m = s === 'ete' ? 'ete' : s && s !== 'automne' ? 'hiver' : null; dispatchEvent(new Event('plan')); if (m && m !== CHOIX.mode()) CHOIX.saison(m); }
export const hm = h => { const m = cinq(h); return `${(m / 60 | 0) % 24}h${String(m % 60).padStart(2, '0')}`; };
const champ = h => `${String(h | 0).padStart(2, '0')}:${String(Math.round(h % 1 * 60)).padStart(2, '0')}`, dur = h => { const m = cinq(h); return m < 60 ? m + ' min' : `${m / 60 | 0}h${m % 60 ? String(m % 60).padStart(2, '0') : ''}`; };
export function moteur(H) {
  const NUIT = H.nuit || [6, 20.5], cle = () => 'plan_' + [window.MASSIF, window.VOIE, window.SAISON].join('_'), defaut = () => (H.PLANS.find(p => p.s === window.SAISON) || H.PLANS[0]).id, nuit = h => h % 24 < NUIT[0] || h % 24 > NUIT[1];
  function calculs(P, LON, relief) {
    const s = id => id === 'bas' ? 0 : id === 'haut' ? LON : P.find(p => p.id === id).s, B = H.REP.map(s), n = B.length - 1;
    const reel = (a, b, k) => { const haut = b > a, lo = Math.min(a, b), hi = Math.max(a, b); let t = 0; for (let i = 0; i < n; i++) { const x = Math.max(lo, B[i]), y = Math.min(hi, B[i + 1]); if (y <= x) continue; const f = haut ? relief(x, y, 4) / relief(B[i], B[i + 1], 4) : relief(y, x, 4) / relief(B[i + 1], B[i], 4); t += (haut ? H.BASE.m[i] : H.BASE.d[n - 1 - i]) * f; } return t * k; };
    return { s, reel };
  }
  const lit = mem => { const o = mem(cle(), { k: 1, p: defaut(), d: {} }); if (!H.PLANS.some(p => p.id === o.p)) o.p = defaut(); return o; };
  function programme({ P, LON, relief, mem }, o = lit(mem)) {
    const { s, reel } = calculs(P, LON, relief), pl = H.PLANS.find(p => p.id === o.p), D = pl.d.map((x, i) => o.d[o.p]?.[i] ?? x), E = P.map(() => ({})), av = [], jours = [], S = P.map(p => Math.min(LON, p.s));
    pl.j.forEach((et, j) => {
      let h = D[j], x = s(et[0]); const dep = h; if (pl.pied && !j) h += pl.pied * o.k;
      const i0 = S.reduce((m, q, i) => Math.abs(q - x) < Math.abs(S[m] - x) ? i : m, 0); if (Math.abs(S[i0] - x) < 60) E[i0][E[i0].m || E[i0].d ? 'dep' : 'm'] = { j, h, dep: true, haut: s(et[1]) > x };
      for (const e of et.slice(1)) { const y = s(e), h0 = h;
        S.forEach((q, i) => { if (y > x ? q > x + 1 && q <= y : q < x - 1 && q >= y) E[i][y > x ? 'm' : 'd'] = { j, h: h0 + reel(x, q, o.k) }; });
        h = h0 + reel(x, y, o.k); if (e === 'haut' && h > H.tard) av.push(`Sommet à ${hm(h)} : tardif. ${H.tardTxt}`); x = y; }
      if (h > NUIT[1]) av.push(`Jour ${j + 1} : arrivée de nuit, vers ${hm(h)}`);
      const f = (H.fin || []).filter(([id, lim]) => et.at(-1) === id && h > lim).at(-1); if (f) av.push(`${f[2]} (arrivée vers ${hm(h)})`);
      jours.push({ dep, arr: h, dur: h - dep });
    });
    return { o, K: course(mem), pl, D, E, av, jours, multi: pl.j.length > 1, retour: E.some(e => e.d), nuit };
  }
  // heure écrite : « J2 5h40 » si la course dure plusieurs jours
  const ecrit = (x, multi) => { if (!x) return ''; const n = x.j + Math.floor(cinq(x.h) / 1440); return `${multi || n ? `J${n + 1} ` : ''}${hm(x.h)}`; }; // après minuit : jour suivant
  function onglet(c, ctx) {
    const { P, mem, garde, CHOIX } = ctx, o = lit(mem), K = course(mem); if (!K.vu) { K.vu = true; K.aff = { ...K.aff, h: true, dn: false }; }
    const change = (m, v, s) => { sessionStorage.setItem('course', 'planning'); CHOIX.aller(m, v, s); }, DISPO = CHOIX.saisons.map(s => s.s);
    const dit = () => { garde(cle(), o); garde('course', K); dispatchEvent(new Event('plan')); }, jourDe = i => { if (!K.date) return `jour ${i + 1}`; const d = new Date(K.date + 'T12:00'); d.setDate(d.getDate() + i); return d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' }); };
    const rend = () => { const pl = H.PLANS.find(p => p.id === o.p);
      c.innerHTML = `<h1 class="cache">Ma course</h1>
      <label class="hl"><select id="hv" aria-label="Itinéraire" title="Itinéraire" class="champ">${CHOIX.liste.map(g => `<optgroup label="${g.nom}">${g.voies.map(v => `<option value="${v.m}/${v.v}"${v.ici ? ' selected' : ''}>${v.nom}</option>`).join('')}</optgroup>`).join('')}</select></label>
      <div class="hl"><div class="sais" role="group" aria-label="Saison">${['ete', 'hiver'].map(s => `<button data-s="${s}" aria-pressed="${s === CHOIX.mode()}">${NS[s]}</button>`).join('')}</div><p class="src" id="sn"></p></div>
      <label class="hl"><select id="hp" aria-label="Programme" title="Programme" class="champ">${H.PLANS.map(p => `<option value="${p.id}"${p.id === o.p ? ' selected' : ''}>${p.nom}</option>`).join('')}</select></label><p class="src vu2" title="${pl.vu.replace(/"/g, '&quot;')}">${pl.vu}</p>
      <div class="hj"><div class="hl">Date<button id="hd" class="champ">${K.date ? new Date(K.date + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' }) : 'Choisir'}</button></div>${pl.d.map((x, i) => `<label class="hl"><span data-n="${i}"></span><input class="champ" type="time" data-j="${i}" value="${champ(o.d[o.p]?.[i] ?? x)}" aria-label="Départ jour ${i + 1}"></label>`).join('')}</div>
      <div class="rl"><span>Rythme : <span id="rt"></span></span><button id="dgr" aria-controls="al"></button></div><div id="al" class="alertes" hidden></div><label class="hl ry"><input aria-label="Rythme" type="range" id="r" min="0.7" max="2" step=".05" value="${o.k}"></label><div id="res"></div>
      <div class="hl affl">Sur les étapes<div class="aff">${Object.entries(AFF).map(([a, n]) => `<button data-a="${a}" aria-pressed="${!!K.aff[a]}">${n}</button>`).join('')}</div></div>
      <details><summary>Sources, départs observés, accès</summary><h3>Heures de départ observées</h3>${H.departs}<h3>Horaires de cordées publiés</h3>${H.vraiesIntro || ''}${H.VRAIES.map(([n, i, t]) => `<div class="vraie"><a href="${C}${i}" target="_blank" rel="noopener">${n}</a><br>${t}</div>`).join('')}<h3>Accès et calcul</h3><p>${H.intro}</p>${H.acces || ''}</details>`;
      const res = c.querySelector('#res'), calc = () => { const G = programme(ctx, o), sd = saisonDe(K.date), cel = x => x ? `<span${nuit(x.h) ? ' class="nu" title="De nuit"' : ''}>${x.dep ? 'dép. ' : ''}${ecrit(x, G.multi)}</span>` : '';
        c.querySelector('#rt').textContent = (H.rythmes || ['rapide, bien acclimatés', 'médian', 'lent, ou neige', 'conditions difficiles'])[o.k < .88 ? 0 : o.k <= 1.12 ? 1 : o.k <= 1.5 ? 2 : 3];
        c.querySelectorAll('[data-n]').forEach(b => b.textContent = pl.d.length > 1 ? `Départ J${+b.dataset.n + 1}` : 'Départ');
        if (sd && sd !== window.SAISON && (CHOIX.mode() === 'ete') === (window.SAISON === 'ete')) G.av.unshift(`Date ${sd === 'automne' ? "d'automne" : sd === 'printemps' ? 'de printemps' : "d'" + NS[sd].toLowerCase()} : la voie est décrite ici pour ${DISPO.map(s => NS[s].toLowerCase()).join(' et ')}. Matériel, dangers et horaires ne correspondent pas.`);
        const dg = c.querySelector('#dgr'), al = c.querySelector('#al'), n = G.av.length; dg.className = n ? 'non' : 'oui'; dg.innerHTML = n ? '<i>!</i>Danger' : '<i>✓</i>De jour'; dg.disabled = !n; if (!n) al.hidden = true; al.innerHTML = G.av.map(a => `<p>${a}</p>`).join(''); dg.setAttribute('aria-expanded', !al.hidden);
        res.innerHTML = `<table class="heures"><colgroup><col style="width:22px"><col><col style="width:88px"><col style="width:88px"></colgroup><thead><tr><th colspan="2">Étape</th><th>Aller</th><th>Retour</th></tr></thead><tbody>${P.map((p, i) => { const e = G.E[i]; return `<tr data-i="${i}"><td>${i + 1}</td><td>${p.nom}</td><td>${cel(e.m)}${e.dep?.haut ? cel(e.dep) : ''}</td><td>${cel(e.d)}${e.dep && !e.dep.haut ? cel(e.dep) : ''}</td></tr>`; }).join('')}</tbody></table>
          <p class="src">${G.jours.map((j, i) => `${G.multi ? `J${i + 1} ` : ''}${dur(j.dur)}`).join(', ')} de course. Souligné : de nuit${G.retour ? '' : '. Descente par un autre itinéraire, non calculée'}</p>`; };
      c.querySelectorAll('[data-j]').forEach(b => b.onchange = () => { if (!b.value) return; const [a, m] = b.value.split(':'), D = pl.d.map((x, i) => o.d[o.p]?.[i] ?? x); D[+b.dataset.j] = +a + m / 60; o.d[o.p] = D; dit(); calc(); });
      c.querySelector('#r').oninput = e => { o.k = +e.target.value; dit(); calc(); }; c.querySelector('#hd').onclick = () => ctx.meteo(); c.querySelector('#dgr').onclick = e => { const al = c.querySelector('#al'); al.hidden = !al.hidden; e.currentTarget.setAttribute('aria-expanded', !al.hidden); };
      const sais = () => { const m = CHOIX.mode(); c.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === m)); c.querySelector('#sn').textContent = (m === 'ete') === (window.SAISON === 'ete') ? '' : `Neige ${m === 'ete' ? "d'été" : "d'hiver"} affichée. Dangers, matériel et horaires de cette voie : ${DISPO.map(s => NS[s].toLowerCase()).join(' et ')} seulement.`; }; sais();
      c.querySelector('#hv').onchange = e => change(...e.target.value.split('/')); c.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { CHOIX.saison(b.dataset.s); sais(); });
      c.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { K.aff[b.dataset.a] = !K.aff[b.dataset.a]; b.setAttribute('aria-pressed', K.aff[b.dataset.a]); dit(); });
      c.querySelector('#hp').onchange = e => { o.p = e.target.value; dit(); rend(); }; calc(); };
    rend(); dit();
  }
  return { calculs, onglet, programme, ecrit };
}
