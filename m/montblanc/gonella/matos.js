// Matériel propre à la voie. Format et briques communes : lib/matos.js. rappel = plus long rappel en mètres (contrôlé par scripts/test_matos.mjs)
export const MATOS = {
  briques: ['glacier', 'avalanche'], rappel: 20,
  l: {
    corde: [1, "À simple, 50 m : 18 m entre les deux sur glacier, le reste en réserve de secours", 'hard'], broche: [2, "16 cm, une par personne. Quatre si l'arête des Bosses est annoncée en glace", 'hard'],
    longe: [1, "Passages équipés avant le refuge : sangle et mousqueton", 'e'], vis: [[[1, 'longe']]],
    legeres: [1, "Marche d'approche sur le glacier noir du Miage", 'e'], batons: [2], drap: [1], bouchons: [1], gourde: [2, null, 'e'], jours: [2, 'Repas en refuge non compris', 'e']
  }
};
