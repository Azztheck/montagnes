// Matériel propre à la voie. Format et briques communes : lib/matos.js. rappel = plus long rappel en mètres (contrôlé par scripts/test_matos.mjs)
export const MATOS = {
  briques: ['glacier', 'avalanche'], rappel: 30,
  l: {
    corde: [1, 'À simple, 60 m, ou deux brins de 30 m : rappels de 30 m sur becquet et à la rimaye du mont Maudit', 'e'], broche: [6, '16 cm : barrière de séracs et pentes en glace', 'e'], piolet: [2, 'Techniques, dragonnes ou longes', 'e'],
    degaine: [4, null, 'e'], friend: [3, 'Tailles 0,4 à 1', 'e'], piton: [2, null, 'e'], anneau: [2, null, 'e'], s120: [2, null, 'e'], longe: [1, 'Un brin, pour les rappels', 'e'], vis: [[[1, 'longe']]],
    skis: [1, "Si l'approche se fait à ski", null, 'p'], couteaux: [1, null, null, 'p'], batons: [2, null, null, 'p'], gourde: [2, null, 'e'], jours: [2, null, 'e'], drap: [1], resa: [1, 'Refuge et benne']
  }
};
