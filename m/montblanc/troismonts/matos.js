// Matériel propre à la voie. Format et briques communes : lib/matos.js. rappel = plus long rappel en mètres (contrôlé par scripts/test_matos.mjs)
export const MATOS = {
  briques: ['glacier', 'avalanche'], rappel: 25,
  src: { c2c: ['Camptocamp, traversée des 3 Monts', 'https://www.camptocamp.org/routes/53788'] },
  l: {
    corde: [1, 'À simple, 50 m', 'c2c'], broche: [4, "16 cm : pente du mont Maudit, 80 m à 50°, parfois en glace", 'e'], piolet2: [1, "Pour le premier, si la pente sous le col du Maudit est en glace", 'c2c'],
    s120: [2, 'Relais sur rocher au mont Maudit et ancrage', 'e'],
    drap: [1], bouchons: [1], especes: [1, 'La carte peut être refusée'], gourde: [2, null, 'e'], jours: [2, 'Repas en refuge non compris', 'e']
  }
};
