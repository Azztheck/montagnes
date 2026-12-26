// Fiche « Topo » de la voie et cotations de l'accueil. Cotations : Camptocamp (CC BY-SA). Dénivelés et distances : mesurés sur notre tracé.
const C2C = 'https://www.camptocamp.org/routes/';
// e : [de, à (rang des passages), nom, difficulté ?]
export const TOPOS = {
  'cervin/hornli': { r: [53870], de: 'Cervin, 4478 m, depuis Zermatt', alp: 'AD', esc: '4b', obl: '3b', eq: 'P2', eng: 'III', dif: '1200 m', temps: "4 à 5 h de la cabane au sommet, 4 à 5 h pour la descente",
    e: [[0, 1, 'Zermatt, Schwarzsee'], [1, 2, 'Schwarzsee, Hörnlihütte'], [2, 8, 'Hörnlihütte, abri Solvay', 1], [8, 11, 'Abri Solvay, sommet', 1]],
    trace: "Arête nord-est. Jusqu'à Solvay, l'itinéraire passe surtout en face est, à gauche du fil. Au-dessus, il suit l'arête.",
    piege: ["Recherche d'itinéraire difficile de nuit jusqu'à la tour « Auf dem Grat » : reconnaissance de jour conseillée, 2 h aller-retour depuis la cabane.", "Rocher généralement bon sur l'itinéraire, très délité dès qu'on s'en écarte.", "Ancrages en place : tiges d'acier et gollots scellés. Pitons et cordelettes signalent le plus souvent un hors-voie.", "Croisements de cordées fréquents à la montée comme à la descente."],
    corde: "Corde de 30 m en désescalade, 40 à 50 m pour le rappel de la Moseley inférieure. 2 dégaines, crampons, piolet, casque." },
  'cervin/lion': { r: [57744], de: 'Cervin, 4478 m, depuis Breuil-Cervinia', alp: 'AD', esc: '4c', obl: '3b', eq: 'P2', eng: 'III', dif: '649 m', temps: "4 à 5 h de la cabane Carrel au sommet, descente au moins aussi longue",
    e: [[0, 1, 'Breuil, refuge Oriondé'], [1, 5, 'Oriondé, cabane Carrel'], [5, 8, 'Cabane Carrel, Pic Tyndall', 1], [8, 11, 'Pic Tyndall, sommet', 1]],
    trace: "Arête sud-ouest, par le col du Lion, la cabane Carrel et le Pic Tyndall. Plus courte que le Hörnli, plus raide et plus soutenue en rocher. L'accès à la cabane comporte déjà des dalles et des murs raides équipés de cordes fixes.",
    piege: ["Pas d'eau à la cabane Carrel : lac au-dessus d'Oriondé ou ruisseaux de fonte avant le col du Lion.", "Itinéraire peu évident entre la corde de l'Éveil et le Mauvais Pas.", "Les cotations publiées divergent : AD sur Camptocamp, D− à D dans les topos italiens."],
    corde: "Corde à simple de 35 à 50 m, 50 m conseillés : les relais sont posés pour des rappels de 25 m. 4 à 5 dégaines, 2 à 3 friends moyens, crampons, piolet selon les conditions." },
  'montblanc/gouter': { r: [53781, 131105], de: 'Mont Blanc, depuis Bellevue', alp: 'PD-', esc: '2', eq: 'P2', eqn: "P2 jusqu'au refuge du Goûter, P4 au-dessus", eng: 'III', risque: 'X4', dif: '600 m de rocher, puis 1000 m de neige', temps: "2 h du Nid d'Aigle à Tête Rousse, 2 à 3 h jusqu'au refuge du Goûter, 5 h jusqu'au sommet ; descente 6 h jusqu'au Nid d'Aigle",
    e: [[0, 2, "Bellevue, Nid d'Aigle"], [2, 4, "Nid d'Aigle, Tête Rousse"], [4, 7, 'Tête Rousse, refuge du Goûter', 1], [7, 9, 'Refuge du Goûter, Vallot', 1], [9, 12, 'Vallot, sommet', 1]],
    trace: "Sentier jusqu'à Tête Rousse, traversée du Grand Couloir, éperon rocheux équipé de câbles jusqu'au refuge du Goûter, puis neige et glacier : Dôme du Goûter, Vallot, arête des Bosses.",
    piege: ["Grand Couloir : chutes de pierres fréquentes, seulement trois abris à proximité.", "Quand le tramway du Mont-Blanc circule, le départ se fait au Nid d'Aigle.", "Réservation obligatoire au refuge du Goûter."],
    corde: "Corde, baudrier, matériel de secours en crevasse, piolet, crampons, casque pour le Grand Couloir.",
    detail: "Accès au refuge : PD−, 2, P2, II, X3. Arête des Bosses : PD−, P4, III, X4." },
  'montblanc/troismonts': { r: [53788], de: "Mont Blanc, depuis l'Aiguille du Midi", alp: 'PD+', eq: 'P4', eng: 'III', pt: '50°', ptn: "80 m sous le col du Mont Maudit, moins en traversée en bonne neige ; 40° sur 100 m au Mur de la Côte", dif: '1660 m', temps: "descente par le même itinéraire en 5 à 6 h",
    trace: "Traversée du Mont Blanc du Tacul par la face nord-ouest et l'épaule, du Mont Maudit par son col, puis col de la Brenva et Mur de la Côte.",
    piege: ["Pentes du Tacul et du Maudit exposées aux séracs et aux avalanches.", "Course presque entièrement au-dessus de 4000 m : acclimatation indispensable.", "Sérac possible au milieu de la pente sous le col du Mont Maudit."], corde: "Corde de 50 m, matériel de glacier. Second piolet pour le premier de cordée si la pente du Maudit est en glace." },
  'montblanc/grandsmulets': { r: [46950, 45967], de: "Mont Blanc, depuis le Plan de l'Aiguille", alp: 'PD+', dif: '3600 m au total', temps: null,
    trace: "Glaciers des Pèlerins et des Bossons, la Jonction, refuge des Grands Mulets, arête nord du Dôme du Goûter, puis Vallot et les Bosses. L'itinéraire classique par les plateaux, coté PD−, rejoint cette trace au col du Dôme.",
    piege: ["Chutes de séracs très fréquentes sur l'itinéraire classique, sous le Dôme du Goûter.", "Jonction : cheminement variable, crevasses et ponts de neige.", "Arête nord : passages délicats, à repérer avant de s'engager."], corde: "Matériel de glacier, broches pour l'arête nord en glace, piolet, crampons." },
  'montblanc/gonella': { r: [54151, 652495], de: 'Mont Blanc, depuis le Val Veny', alp: 'PD+', eng: 'IV', dif: '1700 m', temps: "environ 5 h 30 de La Visaille au refuge Gonella",
    trace: "Glacier du Miage, refuge Gonella, glacier du Dôme (voie du Pape), col des Aiguilles Grises, Piton des Italiens, Dôme du Goûter, arête des Bosses.",
    piege: ["Glacier du Dôme très crevassé, déconseillé en milieu d'été : le refuge ferme quand il n'est plus praticable.", "Ponts de neige nettement moins solides à la descente.", "Parcours aérien entre le Piton des Italiens et le Dôme du Goûter."], corde: "Matériel de glacier, piolet, crampons." },
  'montblanc/miage': { r: [54092, 53790, 181855], de: 'Mont Blanc, depuis Les Contamines', alp: 'AD', esc: '3c', obl: '3c', mx: 'M2', eq: 'P3', eng: 'IV', risque: 'X3', dif: '1600 m', temps: "de Durier : 2 h 30 à 3 h jusqu'à l'Aiguille de Bionnassay, 1 à 2 h jusqu'au Piton des Italiens, 2 à 3 h jusqu'au Mont Blanc",
    trace: "Refuge des Conscrits, traversée des Dômes de Miage, refuge Durier, arête sud puis arête est de l'Aiguille de Bionnassay, Dôme du Goûter, arête des Bosses.",
    piege: ["Difficultés concentrées sur le bastion de l'arête sud et sur l'arête est de Bionnassay.", "Arête est à éviter par vent fort. État variable d'une saison à l'autre."], corde: "2 à 3 dégaines, sangles, friends petits et moyens. 2 broches si l'arête est de Bionnassay est en glace. Corde de 30 m pour les Dômes, 2 × 30 m pour une retraite dans le bastion." },
  'montblanc/innominata': { r: [54513, 54684], de: 'Mont Blanc, depuis le Val Veny', alp: 'D+', esc: '5b', obl: '4b', gl: '2', mx: 'M2', eng: 'IV', dif: '1000 m', temps: "2 h à 2 h 30 jusqu'à Monzino, 4 à 7 h jusqu'à Eccles, 7 à 10 h d'Eccles au sommet",
    trace: "Refuge Monzino, bivouacs Eccles, col Eccles, arête de l'Innominata, arête du Brouillard, Mont Blanc de Courmayeur.",
    piege: ["Orientation sud : chutes de pierres dès le lever du soleil, en particulier dans le grand couloir vers 4250 m.", "Difficultés homogènes, rocher parfois peu solide.", "Horaire très variable selon les conditions de mixte."], corde: "Coinceurs, 3 à 4 friends, quelques broches. 2 piolets par personne en fin de saison." },
  'montblanc/brenva': { r: [55742], de: "Mont Blanc, depuis l'Aiguille du Midi", alp: 'D', gl: '3', eng: 'IV', pt: '55°', ptn: "50 à 55° dans le couloir Güssfeldt, 45 à 50° sur l'éperon", dif: '800 m', temps: "environ 1 h du col de la Brenva au sommet",
    trace: "Col du Midi, Vallée Blanche, col de la Fourche, cirque de la Brenva, couloir Güssfeldt, éperon, col de la Brenva, Mur de la Côte. Tracé indicatif : aucune trace GPS publiée trouvée.",
    piege: ["Bivouac de la Fourche effondré en 2022.", "Couloir Güssfeldt orienté est, éperon orienté sud-est : réchauffement rapide.", "Sortie des séracs variable d'une année à l'autre."], corde: "Matériel de glacier et broches. Rappel d'une dizaine de mètres pour la sortie de droite." }
};
const ALP = { PD: 'Peu difficile', AD: 'Assez difficile', D: 'Difficile' }, EQ = { P2: ['Partiellement équipé', "quelques points en place de bonne qualité, protections à compléter"], P3: ['Peu équipé', "quelques points de qualité variable à mauvaise"], P4: ['Non équipé', "toutes les protections sont à poser"] };
const ENG = { II: "environ 4 h, demi-tour possible à tout instant", III: "plus d'une demi-journée, retraite possible mais délicate", IV: "journée complète, retraite délicate, point de non-retour possible" }, RIS = { X3: 'marqués', X4: 'sévères' }, moins = t => t.replace('-', '−');
export const topoDe = () => TOPOS[window.MASSIF + '/' + window.VOIE] || null;
// [valeur, nom court pour l'accueil, nom, explication], dans l'ordre d'importance
export function cotations() { const t = topoDe(); if (!t) return []; return [[moins(t.alp), ALP[t.alp.replace(/[+-]/, '')], 'Cotation globale', ALP[t.alp.replace(/[+-]/, '')].toLowerCase()], t.esc && [t.esc, 'Escalade max', 'Escalade, difficulté maximale', t.obl ? `${t.obl} obligatoire` : 'rocher facile'], t.gl && [t.gl, 'Glace', 'Glace', 'difficulté maximale en glace'], t.pt && [t.pt, 'Pente max', 'Pente maximale en neige ou glace', t.ptn], t.eq && [t.eq, EQ[t.eq][0], 'Équipement en place', t.eqn || EQ[t.eq][1]], t.eng && [t.eng, 'Engagement', 'Engagement', ENG[t.eng]], t.mx && [t.mx, 'Mixte', 'Mixte', 'difficulté maximale en mixte'], t.risque && [t.risque, 'Risques objectifs', 'Risques objectifs', RIS[t.risque] + ' : pierres, séracs, avalanches']].filter(Boolean); }
export const resume = () => cotations().map(c => c[0]).join(' ');
// montée, descente et longueur entre deux points ; un creux de moins de 10 m ne compte pas
export function mesure(PTS, pas, a, b) { const i = Math.min(PTS.length - 1, Math.round(a / pas)), j = Math.min(PTS.length - 1, Math.round(b / pas)); let up = 0, bas = 0, r = PTS[i].y, l = 0;
  for (let k = i + 1; k <= j; k++) { const y = PTS[k].y; l += pas; if (y - r >= 10) { up += y - r; r = y; } else if (r - y >= 10) { bas += r - y; r = y; } } const f = PTS[j].y - r; return { up: up + Math.max(0, f), bas: bas + Math.max(0, -f), l }; }
export const metres = x => (Math.round(x / 10) * 10).toLocaleString('fr-FR') + ' m', km = x => x < 950 ? Math.round(x / 10) * 10 + ' m' : (x / 1000).toFixed(1).replace('.', ',') + ' km';
// approche, difficultés, total
export function bilan(P, PTS, pas) { const t = topoDe(), E = (t?.e || []).map(([a, b, nom, dur]) => ({ a, nom, dur, ...mesure(PTS, pas, P[a].s, P[b].s) })), to = mesure(PTS, pas, 0, P.at(-1).s), dif = E.filter(x => x.dur); return { E, to, dif: dif.length ? { up: dif.reduce((s, x) => s + x.up, 0), l: dif.reduce((s, x) => s + x.l, 0) } : null }; }
const li = l => `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`;
export function onglet(c, { P, PTS, pas, va }) {
  const t = topoDe(), { E, to, dif } = bilan(P, PTS, pas);
  c.innerHTML = `<h2 class="gt">Topo de la voie</h2><p class="al">${t.de}</p><dl class="cots">${cotations().map(([v, , n, x]) => `<div><dt>${v}</dt><dd><b>${n}</b>${x}</dd></div>`).join('')}</dl>${t.detail ? `<p class="src">${t.detail}</p>` : ''}
    <h3>Itinéraire</h3><p>${t.trace}</p>
    <h3>Dénivelé et distance à la montée</h3><dl class="faits"><div><dt>${metres(to.up)}</dt><dd>dénivelé total</dd></div>${dif ? `<div><dt>${metres(dif.up)}</dt><dd>dans les difficultés</dd></div>` : ''}<div><dt>${km(to.l)}</dt><dd>aller simple</dd></div></dl>
    ${E.length ? `<div class="etapes">${E.map(x => `<button data-t="${x.a}"${x.dur ? ' class="dur"' : ''}><span>${x.nom}</span><b>+${metres(x.up)}</b><small>${km(x.l)}</small></button>`).join('')}</div>` : ''}
    <h3>Points d'attention</h3>${li(t.piege)}${t.temps ? `<h3>Temps</h3><p>${t.temps[0].toUpperCase() + t.temps.slice(1)}.</p>` : ''}<h3>Corde et matériel technique</h3><p>${t.corde}</p>
    <p class="src">Cotations, temps et matériel : ${t.r.map((r, i) => `<a href="${C2C}${r}" target="_blank" rel="noopener">Camptocamp${t.r.length > 1 ? ' ' + (i + 1) : ''}</a>`).join(', ')} (CC BY-SA), pour de bonnes conditions, difficultés annoncées : ${t.dif}. Dénivelés et distances mesurés sur le tracé 3D. <a href="https://www.camptocamp.org/articles/106871" target="_blank" rel="noopener">Définition des cotations</a></p>`;
  c.querySelectorAll('[data-t]').forEach(b => b.onclick = () => va(+b.dataset.t));
}
