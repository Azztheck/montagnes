// Matériel propre à la voie. Format et briques communes : lib/matos.js. rappel = plus long rappel en mètres (contrôlé par scripts/test_matos.mjs)
export const MATOS = {
  briques: ['glacier'], rappel: 30,
  src: { c2c: ['Camptocamp, Dômes de Miage, Bionnassay, mont Blanc', 'https://www.camptocamp.org/routes/54092'], dur: ['Camptocamp, traversée depuis le refuge Durier', 'https://www.camptocamp.org/routes/181855'] },
  l: {
    corde: [1, "À simple, 60 m : réchappe de 30 m dans le bastion. 50 m suffisent pour le rappel de 25 m avant Durier", 'dur'], broche: [2, "16 cm, pour l'arête est de Bionnassay en glace", 'c2c'],
    degaine: [3, null, 'c2c'], friend: [3, 'Petits et moyens, tailles 0,3 à 0,75', 'e'], anneau: [2, 'Rappels et réchappe', 'e'], s120: [2, 'Becquets et relais', 'e'], longe: [1, 'Un brin, pour les rappels', 'e'], vis: [[[1, 'longe']]],
    batons: [2], drap: [1], bouchons: [1], sac: [1, '35 à 40 litres', 'e'], gourde: [2, null, 'e'], jours: [3, 'Repas en refuge non compris', 'e'], especes: [1]
  }
};
