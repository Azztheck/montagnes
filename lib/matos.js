// Liste de matériel chiffrée. Une voie = des briques communes + ses propres quantités (m/<massif>/<voie>/matos.js), filtrées par saison.
// Ligne : id: [quantité, précision, source, saisons]. quantité = nombre, ou [[n, usage], ...] : les usages s'additionnent d'une brique à l'autre.
// Plusieurs lignes selon la saison : id: { v: [[...], [...]] }, la dernière valable l'emporte. Quantité 0 = retire l'objet.
// source : clé de SRC ou de MATOS.src, 'e' = estimation (aucune source ne donne le nombre). saisons : 'e' été, 'h' hiver, 'p' printemps ; absent = toutes.
export const SRC = {
  dav: ['Club alpin allemand (DAV), équipement de haute montagne', 'https://www.alpenverein.de/artikel/ausruestung-auf-hochtour_e20bb2a0-ccb0-4312-bfa7-8d1b2ccb9812'],
  hard: ['Hardloop, liste pour le mont Blanc', 'https://www.hardloop.fr/article/519-checklist-equipement-ascension-du-mont-blanc-avec-un-guide'],
  cham: ['Chamonet, matériel pour le mont Blanc', 'https://www.chamonet.com/activities/mountaineering/climb-mont-blanc'],
  ch: ['Cosley & Houston, guides, voie du Goûter', 'https://cosleyhouston.com/equipment-lists/mont-blanc-gouter-eq-list.htm'],
  gssm: ['Club alpin suisse, progression encordée', 'https://cas-diablerets.ch/wp-content/uploads/2025/02/Progression_corde.pdf'],
  tom: ['Tom Grant, guide, listes de matériel', 'https://tomgrant.squarespace.com/gear-resources']
};
// catalogue : [groupe, nom, portée (p = par personne, c = pour la cordée)]
const G = { perso: 'Technique, par personne', cordee: 'Technique, pour la cordée de deux', neige: 'Neige et avalanche, par personne', froid: 'Vêtements, par personne', nuit: 'Refuge et vivres', secours: 'Orientation et secours' };
export const CAT = {
  baudrier: ['perso', 'Baudrier', 'p'], casque: ['perso', 'Casque', 'p'], piolet: ['perso', 'Piolet(s)', 'p'], crampons: ['perso', 'Paire(s) de crampons', 'p'],
  vis: ['perso', 'Mousqueton(s) à vis', 'p'], simples: ['perso', 'Mousqueton(s) simple(s)', 'p'], s120: ['perso', 'Sangle(s) de 120 cm', 'p'], s60: ['perso', 'Sangle(s) de 60 cm', 'p'],
  c15: ['perso', 'Cordelette de 1,5 m, 6 mm', 'p'], c3: ['perso', 'Cordelette de 3 m, 6 mm', 'p'], poulie: ['perso', 'Poulie-bloqueur', 'p'], bloqueur: ['perso', 'Bloqueur', 'p'],
  descendeur: ['perso', "Descendeur-assureur", 'p'], longe: ['perso', 'Longe', 'p'],
  corde: ['cordee', 'Corde', 'c'], broche: ['cordee', 'Broche(s) à glace', 'c'], abalakov: ['cordee', 'Crochet à lunules (Abalakov)', 'c'], degaine: ['cordee', 'Dégaine(s)', 'c'], friend: ['cordee', 'Friend(s)', 'c'], coinceur: ['cordee', 'Coinceur(s) câblé(s)', 'c'], piton: ['cordee', 'Piton(s)', 'c'], piolet2: ['cordee', 'Piolet supplémentaire', 'c'], anneau: ['cordee', 'Anneau(x) de sangle à abandonner', 'c'], couteau: ['cordee', 'Couteau', 'c'],
  dva: ['neige', 'DVA', 'p'], pelle: ['neige', 'Pelle', 'p'], sonde: ['neige', 'Sonde', 'p'], raquettes: ['neige', 'Paire de raquettes ou de skis', 'p'], skis: ['neige', 'Paire de skis avec peaux', 'p'], couteaux: ['neige', 'Paire de couteaux à glace', 'p'], batons: ['neige', 'Bâton(s)', 'p'],
  chaussures: ['froid', "Paire de chaussures d'alpinisme", 'p'], legeres: ['froid', 'Paire de chaussures légères', 'p'], base: ['froid', 'Sous-vêtement haut et bas', 'p'], polaire: ['froid', 'Couche intermédiaire', 'p'], doudoune: ['froid', 'Doudoune', 'p'], veste: ['froid', 'Veste imperméable', 'p'], pantalon: ['froid', 'Pantalon de montagne', 'p'], surpantalon: ['froid', 'Surpantalon imperméable', 'p'], chaussettes: ['froid', 'Paire(s) de chaussettes', 'p'], fins: ['froid', 'Paire(s) de gants fins', 'p'], gants: ['froid', 'Paire(s) de gants chauds', 'p'], moufles: ['froid', 'Paire de moufles', 'p'], bonnet: ['froid', 'Bonnet', 'p'], cagoule: ['froid', 'Cagoule ou tour de cou', 'p'], lunettes: ['froid', 'Lunettes de soleil', 'p'], masque: ['froid', 'Masque de ski', 'p'], chauff: ['froid', 'Chaufferette(s)', 'p'],
  sac: ['nuit', 'Sac à dos', 'p'], drap: ['nuit', 'Drap-sac', 'p'], duvet: ['nuit', 'Sac de couchage', 'p'], matelas: ['nuit', 'Matelas isolant', 'p'], rechaud: ['nuit', 'Réchaud et casserole', 'c'], gaz: ['nuit', 'Cartouche(s) de gaz de 230 g', 'c'], briquet: ['nuit', 'Briquet(s)', 'c'], gourde: ['nuit', "Contenance d'eau, en litres", 'p'], jours: ['nuit', 'Jour(s) de nourriture', 'p'], bouchons: ['nuit', "Paire de bouchons d'oreilles", 'p'], identite: ['nuit', "Pièce d'identité", 'p'], resa: ['nuit', 'Confirmation de réservation', 'p'], especes: ['nuit', 'Espèces', 'p'],
  frontale: ['secours', 'Lampe(s) frontale(s)', 'p'], piles: ['secours', 'Jeu de piles ou batterie de rechange', 'p'], tel: ['secours', 'Téléphone avec trace hors ligne', 'p'], batterie: ['secours', 'Batterie externe', 'c'], carte: ['secours', 'Carte', 'c'], boussole: ['secours', 'Boussole', 'c'], alti: ['secours', 'GPS ou altimètre', 'c'], trousse: ['secours', 'Trousse de secours', 'c'], survie: ['secours', 'Couverture de survie', 'p'], creme: ['secours', 'Crème solaire indice 50', 'p'], assurance: ['secours', 'Assurance secours', 'p']
};
const BRIQUES = {
  commun: {
    baudrier: [1], casque: [1], piolet: [1, 'Droit ou peu courbé, 50 à 60 cm', 'ch'], crampons: [1, 'Acier, réglés aux chaussures, avec antibottants', 'ch'],
    chaussures: [1, 'Compatibles crampons'], base: [1, 'Laine ou synthétique'], polaire: [1], doudoune: [1, 'Avec capuche'], veste: [1], pantalon: [1], surpantalon: [1], chaussettes: [2, 'Une paire sèche pour le sommet', 'ch'],
    fins: [1, 'Paume résistante', 'ch'], gants: [1, 'Imperméables', 'ch'], bonnet: [1, 'Sous le casque'], cagoule: [1], lunettes: [1, 'Catégorie 4'],
    sac: [1, '30 à 35 litres', 'ch'], identite: [1], resa: [1],
    frontale: [1], piles: [1], tel: [1, 'Batterie pleine, gardé au chaud'], batterie: [1, '10 000 mAh', 'e'], carte: [1, 'IGN 3531 ET'], boussole: [1], alti: [1], trousse: [1], survie: [1], creme: [1, 'Avec stick à lèvres'], assurance: [1, 'Valable dans tous les pays traversés'], couteau: [1, null, 'hard']
  },
  glacier: { // chacun doit pouvoir sortir l'autre : le matériel de crevasse est en double dans la cordée
    vis: [[[1, 'encordement'], [2, 'secours en crevasse et assurage']], null, 'dav'], simples: [2, 'Renvois et mouflage', 'tom'], s120: [1, 'Ancrage ou pédale', 'dav'], s60: [1, null, 'hard'],
    c15: [1, 'Autobloquant', 'dav'], c3: [1, 'Mouflage ou pédale', 'dav'], poulie: [1, 'Type Micro Traxion', 'cham'], bloqueur: [1, 'Type Tibloc ou Ropeman', 'cham'], descendeur: [1, null, 'ch'], abalakov: [1, null, 'hard'], masque: [1, 'Vent et jour blanc'], moufles: [1, null, 'e']
  },
  cables: { longe: [1, 'À deux brins : un brin toujours accroché', 'e'], vis: [[[2, 'extrémités de la longe']]] },
  rocher: { vis: [[[1, "descendeur"], [1, 'relais'], [1, 'longe']], null, 'ch'], simples: [2, null, 'tom'], c15: [1, 'Autobloquant pour les rappels', 'tom'], descendeur: [1, null, 'ch'], longe: [1, 'Un brin, réglable', 'tom'], moufles: [1, 'Pour le sommet', 'e'] },
  avalanche: { dva: [1, 'Piles neuves', 'cham', 'hp'], pelle: [1, null, 'cham', 'hp'], sonde: [1, '240 cm ou plus', 'cham', 'hp'] }
};
const S = { ete: 'e', hiver: 'h', printemps: 'p' };
// jours : durée du programme choisi dans « Ma course ». Une seule journée = pas de matériel de nuit
const NUITEE = ['drap', 'duvet', 'matelas', 'rechaud', 'gaz', 'briquet', 'bouchons', 'resa', 'especes'];
export function liste(M, saison, jours) {
  const src = { ...SRC, ...M.src }, o = {}, usages = {};
  for (const b of [...['commun', ...M.briques].map(n => BRIQUES[n]), M.l]) for (const [id, x] of Object.entries(b)) {
    // x.v : plusieurs lignes selon la saison
    for (const [n, txt, s, sais] of x.v || [x]) {
      if (sais && !sais.includes(S[saison])) continue;
      if (n === 0) { delete o[id]; delete usages[id]; continue; }
      if (Array.isArray(n)) { usages[id] = [...(usages[id] || []), ...n]; o[id] = { n: usages[id].reduce((a, u) => a + u[0], 0), t: usages[id].map(u => u.join(' ')).join(', '), s: s || o[id]?.s }; }
      else { delete usages[id]; o[id] = { n, t: txt ?? '', s }; }
    }
  }
  if (jours) { if (o.jours) { const r = saison === 'hiver' ? 1 : 0; o.jours = { n: jours + r, t: `${jours} jour${jours > 1 ? 's' : ''} de course${r ? ' et un de réserve' : ''}`, s: 'e' }; } if (jours === 1) for (const id of NUITEE) delete o[id]; }
  const groupes = Object.entries(G).map(([g, nom]) => ({ nom, l: Object.keys(CAT).filter(id => CAT[id][0] === g && o[id]).map(id => ({ id, nom: CAT[id][1].replace(/\((s|x)\)/g, o[id].n > 1 ? '$1' : ''), par: CAT[id][2], ...o[id] })) })).filter(g => g.l.length);
  const cles = [...new Set(groupes.flatMap(g => g.l.map(x => x.s)).filter(s => s && s !== 'e'))];
  return { groupes, src, sources: cles.map(k => src[k]), note: M.note?.[saison] ?? M.note?.tout };
}
const esc = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
export function materiel(c, { M, saison, jours, cle, mem, garde }) {
  const L = liste(M, saison, jours), k = 'matos-' + cle, m = mem(k, {}), tot = L.groupes.reduce((a, g) => a + g.l.length, 0);
  const mixte = g => new Set(g.l.map(x => x.par)).size > 1;
  c.innerHTML = `<h1>Matériel</h1><p id="nb"></p><p class="mnote">Quantités pour une cordée de deux autonome, sans guide${jours ? `, ${jours} jour${jours > 1 ? 's' : ''} (réglé dans « Ma course »)` : ''}.${L.note ? ' ' + L.note : ''}</p>` + L.groupes.map(g => `<h2>${g.nom}</h2>` + g.l.map(x => {
    const t = [mixte(g) ? (x.par === 'c' ? 'Pour la cordée' : 'Par personne') : '', x.t, x.s === 'e' ? 'Estimation' : ''].filter(Boolean).map(esc).join('. ');
    return `<label class="ch ma"><input type="checkbox" data-x="${x.id}" ${m[x.id] ? 'checked' : ''}><b>${String(x.n).replace('.', ',')}</b><span>${esc(x.nom)}${t ? `<small>${t}</small>` : ''}</span></label>`; }).join('')).join('')
    + `<details class="msrc"><summary>Sources des quantités</summary><ul>${L.sources.map(s => `<li><a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join('')}</ul><p>« Estimation » : aucune source ne donne de nombre pour cette voie, la quantité est déduite des passages.</p></details>`;
  const maj = () => $nb.textContent = `${c.querySelectorAll('.ma input:checked').length} sur ${tot} dans le sac`, $nb = c.querySelector('#nb'); maj();
  c.querySelectorAll('.ma input').forEach(i => i.onchange = () => { m[i.dataset.x] = i.checked; garde(k, m); maj(); });
}
