// Onglet Horaire générique : durées de base par tronçon (vraies sorties), plans en jours, réparties selon le relief.
// H = { REP: [ids des repères, 'bas' et 'haut' compris], BASE: { m: [h par tronçon en montant], d: [h par tronçon en descendant, du haut vers le bas] },
//   PLANS: [{ id, nom, vu, d: [heures de départ], j: [[départ, ..., arrivée] par jour] }], VRAIES: [[titre, id camptocamp, texte]], intro, departs (html), acces (html),
//   descente: [[id, nom affiché]], tard: heure au sommet jugée tardive, fin: [[id, heure limite, texte]] }
const C = 'https://www.camptocamp.org/outings/';
const hm = h => { const m = Math.round(h * 12) * 5; return `${(m / 60 | 0) % 24}h${String(m % 60).padStart(2, '0')}`; }, champ = h => `${String(h | 0).padStart(2, '0')}:${String(Math.round(h % 1 * 60)).padStart(2, '0')}`, dur = h => { const m = Math.round(h * 12) * 5; return m < 60 ? m + ' min' : `${m / 60 | 0}h${m % 60 ? String(m % 60).padStart(2, '0') : ''}`; };
export function moteur(H) {
  function calculs(P, LON, relief) {
    const s = id => id === 'bas' ? 0 : id === 'haut' ? LON : P.find(p => p.id === id).s, B = H.REP.map(s), n = B.length - 1;
    const reel = (a, b, k) => { const haut = b > a, lo = Math.min(a, b), hi = Math.max(a, b); let t = 0; for (let i = 0; i < n; i++) { const x = Math.max(lo, B[i]), y = Math.min(hi, B[i + 1]); if (y <= x) continue; const f = haut ? relief(x, y, 4) / relief(B[i], B[i + 1], 4) : relief(y, x, 4) / relief(B[i + 1], B[i], 4); t += (haut ? H.BASE.m[i] : H.BASE.d[n - 1 - i]) * f; } return t * k; };
    return { s, reel };
  }
  function onglet(c, { P, LON, relief, mem, garde }) {
    const { s, reel } = calculs(P, LON, relief), cle = 'plan_' + (window.MASSIF || '') + (window.VOIE || ''), o = mem(cle, { k: 1, p: H.PLANS[0].id, d: {} });
    if (!H.PLANS.some(p => p.id === o.p)) o.p = H.PLANS[0].id;
    const rend = () => { const pl = H.PLANS.find(p => p.id === o.p), D = pl.d.map((x, i) => o.d[o.p]?.[i] ?? x); garde(cle, o);
      c.innerHTML = `<h1>Votre horaire</h1><p>${H.intro}</p><h2>Votre plan</h2><div class="plans">${H.PLANS.map(p => `<button data-p="${p.id}" aria-pressed="${p.id === o.p}">${p.nom}</button>`).join('')}</div><p class="src">${pl.vu}</p>
      <h2>Rythme : <span id="rt"></span></h2><input type="range" id="r" min="0.7" max="2" step=".05" value="${o.k}" style="width:100%" aria-label="Rythme"><div id="res"></div>
      <h2>À quelle heure ils partent</h2>${H.departs}<h2>Les vraies cordées</h2>${H.vraiesIntro || ''}${H.VRAIES.map(([n, i, t]) => `<div class="vraie"><a href="${C}${i}" target="_blank" rel="noopener">${n}</a><br>${t}</div>`).join('')}${H.acces}`;
      const res = c.querySelector('#res'), calc = () => { c.querySelector('#rt').textContent = o.k < .88 ? 'rapide, bien acclimatés' : o.k <= 1.12 ? 'comme la plupart' : o.k <= 1.5 ? 'tranquille, ou neige' : 'conditions difficiles'; let t = '', av = [];
        pl.j.forEach((et, i) => { let h = D[i], x = s(et[0]); const l = (n, h) => t += `<div class="lig"><span>${n}</span><b>${hm(h)}${h % 24 < 6 || h % 24 > 20.5 ? ' <small>nuit</small>' : ''}</b></div>`, dep = h; t += `<div class="jr"><h2>Jour ${i + 1}</h2><label>Départ <input class="champ" type="time" data-j="${i}" value="${champ(D[i])}" aria-label="Départ jour ${i + 1}"></label></div>`;
          for (const e of et.slice(1)) { const y = s(e), h0 = h; if (y > x) P.filter(p => p.s > x + 1 && Math.min(LON, p.s) <= y).forEach(p => l(p.nom, h0 + reel(x, Math.min(LON, p.s), o.k))); else for (const [id, n] of H.descente) if (s(id) < x && s(id) >= y) l(n, h0 + reel(x, s(id), o.k)); h = h0 + reel(x, y, o.k); if (e === 'haut' && h > H.tard) av.push(`Sommet à ${hm(h)} : c'est tard. ${H.tardTxt}`); x = y; }
          t += `<p class="src">${dur(h - dep)} dehors</p>`; if (h % 24 > 20.5) av.push(`Jour ${i + 1} : arrivée de nuit, vers ${hm(h)}`); for (const [id, lim, txt] of H.fin || []) if (et.at(-1) === id && h > lim) av.push(`${txt} (arrivée vers ${hm(h)})`); });
        res.innerHTML = (av.length ? `<div class="alertes"><b>À surveiller</b>${av.map(a => `<p>${a}</p>`).join('')}</div>` : '<div class="alertes ok"><b>Ça tient dans la journée</b></div>') + t; res.querySelectorAll('[data-j]').forEach(b => b.onchange = () => { const [a, m] = b.value.split(':'); if (!b.value) return; D[+b.dataset.j] = +a + m / 60; o.d[o.p] = [...D]; garde(cle, o); calc(); }); };
      c.querySelector('#r').oninput = e => { o.k = +e.target.value; garde(cle, o); calc(); }; c.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { o.p = b.dataset.p; rend(); }); calc(); };
    rend();
  }
  return { calculs, onglet };
}
