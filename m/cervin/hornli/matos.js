// Matériel propre à la voie. Format et briques communes : lib/matos.js. rappel = plus long rappel en mètres (contrôlé par scripts/test_matos.mjs)
export const MATOS = {
  briques: ['rocher', 'avalanche'], rappel: 25,
  src: { c2c: ['Camptocamp, arête du Hörnli', 'https://www.camptocamp.org/routes/53870'], che: ['Cosley & Houston, guides, Eiger et Cervin', 'https://cosleyhouston.com/equipment-lists/eiger-and-matterhorn-eq-list.htm'], hut: ['Hörnlihütte, questions', 'https://hoernlihuette.ch/qa/'], hiv: ["Camptocamp, sortie du 08/03/2008, bivouac à Solvay", 'https://www.camptocamp.org/outings/121182'] },
  l: {
    corde: [1, 'À simple, 50 m : rappels aux dalles Moseley. 30 m suffisent en désescaladant', 'c2c'], degaine: [2, null, 'c2c'], s120: [2, 'Becquets et relais', 'e'], s60: [1, null, 'e'], broche: [2, "13 à 16 cm, si le toit sommital est en glace", 'e', 'h'],
    gants: { v: [[1, 'Paume cuir pour les cordes fixes', 'che', 'e'], [2, 'Une paire de rechange au sec', 'e', 'h']] },
    carte: [1, 'swisstopo 1347 et 1348'], tel: [1, 'Secours : 144 en Valais, 112'], drap: [1, 'Obligatoire, 43 CHF sinon', 'hut'], especes: [1, 'Francs suisses'],
    gourde: [2, "L'eau du robinet n'est pas potable", 'e'], jours: { v: [[2, 'Repas en cabane non compris', 'e', 'e'], [3, null, 'e', 'h']] },
    sac: { v: [[1, '25 à 30 litres', 'e', 'e'], [1, '40 à 45 litres', 'e', 'h']] }, duvet: [1, 'Bivouac à Solvay', 'hiv', 'h'], matelas: [1, null, 'e', 'h'], rechaud: [1, null, 'e', 'h'], gaz: [1, 'Mélange hiver', 'e', 'h'], briquet: [2, null, 'e', 'h'], raquettes: [1, null, 'e', 'h'], chaussures: { v: [[1, 'Rigides, précises sur le rocher', 'che', 'e'], [1, 'Grand froid', 'e', 'h']] }
  }
};
