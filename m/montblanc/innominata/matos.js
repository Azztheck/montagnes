// Matériel propre à la voie. Format et briques communes : lib/matos.js. rappel = plus long rappel en mètres (contrôlé par scripts/test_matos.mjs)
export const MATOS = {
  briques: ['glacier', 'cables'], rappel: 25,
  src: { c2c: ["Camptocamp, arête de l'Innominata", 'https://www.camptocamp.org/routes/54513'], se: ['Camptocamp, arête SE de la Punta Innominata', 'https://www.camptocamp.org/routes/54684'], j26: ['Camptocamp, sortie du 17/06/2026', 'https://www.camptocamp.org/outings/1917601'] },
  l: {
    corde: [1, 'À simple, 50 m : rappels de 25 m au plus', 'se'], broche: [4, "16 cm, utilisées dans la rampe d'accès à l'arête en juin 2026", 'j26'], piolet: [2, 'Un seul en début de saison sur neige', 'c2c'],
    friend: [4, 'Trois à quatre. Tailles 0,4 à 2 : estimation', 'c2c'], coinceur: [5, 'Un petit jeu', 'e'], degaine: [6, 'Dont quatre rallongeables', 'e'], anneau: [2, null, 'e'], s120: [2, 'Relais sur becquets', 'e'],
    sac: [1, '35 à 40 litres', 'e'], duvet: [1, 'Léger : couvertures aux bivouacs Eccles', 'e'], rechaud: [1, 'Eau à fondre au bivouac'], gaz: [1, null, 'e'], briquet: [2, null, 'e'], gourde: [2, null, 'e'], jours: [3, 'Aucun ravitaillement après Monzino', 'e'], resa: [1, 'Refuge Monzino'], drap: [1]
  }
};
