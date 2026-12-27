// Matériel propre à la voie. Format et briques communes : lib/matos.js. rappel = plus long rappel en mètres (contrôlé par scripts/test_matos.mjs)
export const MATOS = {
  briques: ['rocher', 'avalanche'], rappel: 25,
  src: { c2c: ['Camptocamp, arête du Lion', 'https://www.camptocamp.org/routes/57744'] },
  note: { hiver: "Aucune sortie d'hiver récente connue sur cette arête : quantités d'hiver déduites de l'été." },
  l: {
    corde: [1, 'À simple, 50 m : relais placés pour des rappels de 25 m', 'c2c'], degaine: [5, null, 'c2c'], friend: [3, 'Moyens (deux à trois). Tailles 0,5 à 1 : estimation', 'c2c'], s120: [2, 'Becquets et relais', 'e'], s60: [1, null, 'e'], broche: [2, '13 à 16 cm', 'e', 'h'],
    gants: { v: [[1, 'Paume résistante pour les cordes fixes', 'e', 'e'], [2, 'Une paire de rechange au sec', 'e', 'h']] },
    carte: [1, 'swisstopo 1347 et 1348'], tel: [1, 'Secours : 112'], drap: [1, 'Obligatoire à la cabane Carrel'], gourde: [3, 'À monter à la cabane', 'e'], jours: { v: [[2, null, 'e', 'e'], [3, null, 'e', 'h']] },
    rechaud: [1, 'Gaz sur place en été, sans ustensiles'], gaz: [1, 'En secours', 'e'], briquet: [2, null, 'e'], sac: { v: [[1, '30 à 35 litres', 'e', 'e'], [1, '40 à 45 litres', 'e', 'h']] }, duvet: [1, 'Confort -15 °C', 'e', 'h'], chaussures: { v: [[1, 'Rigides, précises sur le rocher', null, 'e'], [1, 'Grand froid', 'e', 'h']] }
  }
};
