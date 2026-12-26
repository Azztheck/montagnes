// Onglet « Topo » : ce qu'un grimpeur regarde en premier (demande de Maël, 26/12/2026). Cotations : Camptocamp (CC BY-SA), dénivelés et distances mesurés sur notre tracé.
const C2C = 'https://www.camptocamp.org/routes/';
// e : [de, à (rang des passages), nom, difficulté ?]
export const TOPOS = {
  'cervin/hornli': { r: [53870], alp: 'AD', esc: '4b', obl: '3b', eq: 'P2', eng: 'III', dif: '1200 m', temps: '4 à 5 h de la cabane au sommet',
    e: [[0, 1, 'Zermatt → Schwarzsee'], [1, 2, 'Schwarzsee → Hörnlihütte'], [2, 8, 'Hörnlihütte → abri Solvay', 1], [8, 11, 'Abri Solvay → sommet', 1]],
    note: "Le téléphérique de Schwarzsee évite la première partie de l'approche.",
    trace: "Arête nord-est. Jusqu'à l'abri Solvay on grimpe surtout sur la face est, un peu à gauche de l'arête. Au-dessus, on suit beaucoup plus l'arête elle-même.",
    piege: "Le début est très dur à trouver de nuit : aller le reconnaître de jour, 2 h aller-retour jusqu'à la tour « Auf dem Grat ». Hors de la voie, le rocher devient très mauvais.",
    corde: "30 m si on désescalade, 40 à 50 m pour descendre en rappel la Moseley inférieure. 2 dégaines, piolet, crampons." },
  'cervin/lion': { r: [57744], alp: 'AD', esc: '4c', obl: '3b', eq: 'P2', eng: 'III', dif: '649 m', temps: '4 à 5 h de la cabane Carrel au sommet',
    e: [[0, 1, 'Breuil → refuge Oriondé'], [1, 5, 'Oriondé → cabane Carrel'], [5, 8, 'Cabane Carrel → Pic Tyndall', 1], [8, 11, 'Pic Tyndall → sommet', 1]],
    note: "L'approche n'est pas une simple marche : sous la cabane Carrel, il y a déjà des dalles et des murs raides avec des cordes fixes.",
    trace: "Arête sud-ouest. Plus courte que le Hörnli, mais plus raide et plus grimpante. On passe par le col du Lion, la cabane Carrel, le Pic Tyndall, puis l'échelle Jordan.",
    piege: "Pas d'eau à la cabane Carrel : la prendre au-dessus d'Oriondé ou dans les ruisseaux avant le col du Lion.",
    corde: "35 à 50 m, 50 m conseillés : les relais sont placés pour des rappels de 25 m. 4 à 5 dégaines, 2 à 3 friends moyens, crampons, piolet selon les conditions." },
  'montblanc/gouter': { r: [53781, 131105], alp: 'PD-', esc: '2', eq: 'P2 puis P4', eng: 'III', risque: 'X4', dif: '600 m de rocher, puis 1000 m de neige', temps: 'environ 2 h du Nid d\'Aigle à Tête Rousse, 2 à 3 h jusqu\'au refuge du Goûter, puis 5 h jusqu\'au sommet',
    e: [[0, 2, "Bellevue → Nid d'Aigle"], [2, 4, "Nid d'Aigle → Tête Rousse"], [4, 7, 'Tête Rousse → refuge du Goûter', 1], [7, 9, 'Refuge du Goûter → Vallot', 1], [9, 12, 'Vallot → sommet', 1]],
    note: "Quand le tramway du Mont-Blanc roule, on démarre au Nid d'Aigle et la première ligne saute.",
    trace: "Sentier jusqu'à Tête Rousse, traversée du Grand Couloir, éperon rocheux avec câbles jusqu'au refuge du Goûter, puis neige et glacier : Dôme du Goûter, Vallot, arête des Bosses.",
    piege: "Le Grand Couloir : chutes de pierres fréquentes, le passer tôt, quand il gèle. L'arête des Bosses monte à 35° et devient étroite près du sommet.",
    corde: "Matériel de glacier : corde, baudrier, de quoi sortir d'une crevasse. Piolet, crampons, casque pour le Grand Couloir.",
    detail: "Montée au refuge : PD-, escalade 2, P2, engagement II, risque X3. Arête des Bosses : PD-, P4, engagement III, risque X4." } };
const ALP = { 'PD-': 'peu difficile, bas de la catégorie', AD: 'assez difficile' }, EQ = { P2: 'partiellement équipé : quelques points en place, à compléter', 'P2 puis P4': "partiellement équipé jusqu'au refuge, puis rien en place sur la neige" };
export const topoDe = () => TOPOS[window.MASSIF + '/' + window.VOIE] || null;
export const resume = () => { const t = topoDe(); return t ? `${t.alp}, escalade ${t.esc}, ${t.eq}, ${t.eng}` : ''; };
// montée et longueur entre deux points ; un creux de moins de 10 m ne compte pas
export function mesure(PTS, pas, a, b) { const i = Math.min(PTS.length - 1, Math.round(a / pas)), j = Math.min(PTS.length - 1, Math.round(b / pas)); let up = 0, r = PTS[i].y, l = 0;
  for (let k = i + 1; k <= j; k++) { const y = PTS[k].y; l += pas; if (y - r >= 10) { up += y - r; r = y; } else if (r - y >= 10) r = y; } return { up: up + Math.max(0, PTS[j].y - r), l }; }
export function onglet(c, { P, PTS, pas, va }) {
  const t = topoDe(), D = x => (Math.round(x / 10) * 10).toLocaleString('fr-FR') + ' m', K = x => (x / 1000).toFixed(1).replace('.', ',') + ' km';
  const E = t.e.map(([a, b, nom, dur]) => ({ a, nom, dur, ...mesure(PTS, pas, P[a].s, P[b].s) })), som = f => E.filter(f).reduce((s, x) => ({ up: s.up + x.up, l: s.l + x.l }), { up: 0, l: 0 }), ap = som(x => !x.dur), di = som(x => x.dur), to = som(() => true);
  const cot = [[t.alp, 'Cotation générale', ALP[t.alp]], [t.esc, 'Escalade max', t.obl ? `${t.obl} obligatoire, le reste passe en tirant sur l'équipement` : "sur l'éperon au-dessus du Grand Couloir"], [t.eq, 'Équipement', EQ[t.eq]], [t.eng, 'Engagement', "plus d'une demi-journée, retraite délicate"], ...(t.risque ? [[t.risque, 'Risques objectifs', "sévères, d'abord les chutes de pierres"]] : [])];
  c.innerHTML = `<h1>Topo</h1><div class="cots">${cot.map(([v, n, x]) => `<div><b>${v}</b><p><strong>${n}</strong><span>${x}</span></p></div>`).join('')}</div>${t.detail ? `<p class="src">${t.detail}</p>` : ''}
    <h2>Dénivelé et distance, à la montée</h2><div class="faits"><div><b>${D(ap.up)}</b><span>approche, ${K(ap.l)}</span></div><div><b>${D(di.up)}</b><span>difficultés, ${K(di.l)}</span></div><div><b>${D(to.up)}</b><span>en tout</span></div><div><b>${K(to.l)}</b><span>aller simple</span></div></div>
    <div class="etapes">${E.map(x => `<button data-t="${x.a}"${x.dur ? ' class="dur"' : ''}><span>${x.nom}</span><b>+${D(x.up)}</b><small>${K(x.l)}</small></button>`).join('')}</div><p class="src">En violet : les difficultés. Touche une ligne pour y aller.</p><p>${t.note}</p>
    <h2>Le tracé</h2><p>${t.trace}</p><h2>À savoir avant</h2><p>${t.piege}</p><h2>Temps</h2><p>${t.temps[0].toUpperCase() + t.temps.slice(1)}.</p><h2>Corde et matériel</h2><p>${t.corde}</p>
    <p class="src">Cotations, temps et matériel : ${t.r.map((r, i) => `<a href="${C2C}${r}" target="_blank" rel="noopener">Camptocamp${t.r.length > 1 ? ' ' + (i + 1) : ''}</a>`).join(', ')} (CC BY-SA), lus le 26/12/2026, pour de bonnes conditions. Avec de la neige ou de la glace sur le rocher, c'est plus dur. Dénivelés et distances : mesurés sur notre tracé 3D. Camptocamp annonce ${t.dif} de difficultés.</p>
    <p class="src"><a href="https://www.camptocamp.org/articles/106871" target="_blank" rel="noopener">Que veulent dire ces cotations</a></p>`;
  c.querySelectorAll('[data-t]').forEach(b => b.onclick = () => va(+b.dataset.t));
}
