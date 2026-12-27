// Matériel propre à la voie. Format et briques communes : lib/matos.js. rappel = plus long rappel en mètres (contrôlé par scripts/test_matos.mjs)
export const MATOS = {
  briques: ['glacier', 'avalanche'], rappel: 15,
  src: { m24: ["Camptocamp, sortie du 11/05/2024, arête nord", 'https://www.camptocamp.org/outings/1645918'], mar26: ['Camptocamp, sortie du 07/03/2026, refuge non gardé', 'https://www.camptocamp.org/outings/1880843'] },
  l: {
    corde: [1, "À simple, 50 m : glacier à deux et rappels de 15 m", 'e'], broche: [4, "16 cm : passages en glace de l'arête nord. Sept pour une cordée de trois en mai 2024", 'm24'],
    piolet: [2, "Le second pour l'arête nord en glace. Un seul par les plateaux", 'm24'],
    skis: [1], couteaux: [1], batons: [2], chaussures: [1, 'De ski, compatibles crampons'], chauff: [4, null, 'e'], sac: [1, '35 à 40 litres, porte-skis', 'e'],
    drap: [1], rechaud: [1, 'Hors période de gardiennage', 'mar26'], gaz: [1, 'Hors période de gardiennage', 'e'], gourde: [2, null, 'e'], jours: [2, 'Repas en refuge non compris', 'e']
  }
};
