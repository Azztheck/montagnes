// Matériel propre à la voie. Format et briques communes : lib/matos.js. rappel = plus long rappel en mètres (contrôlé par scripts/test_matos.mjs)
export const MATOS = {
  briques: ['glacier', 'cables', 'avalanche'], rappel: 20,
  src: { hiv: ["Refuges.info, refuge d'hiver du Goûter", 'https://www.refuges.info/point/10586'] },
  note: { tout: "La commune de Saint-Gervais a imposé par arrêté (2017) un équipement minimum sur cette voie : corde, baudrier, matériel de crevasse, piolet, crampons, masque, GPS ou boussole, altimètre. Validité à confirmer en mairie." },
  l: {
    corde: [1, "À simple, 50 m : 18 m entre les deux sur glacier, le reste en réserve de secours", 'hard'],
    broche: { v: [[2, "16 cm, une par personne. Quatre si l'arête des Bosses est annoncée en glace", 'hard', 'e'], [4, "16 cm, deux par personne : relais et points intermédiaires sur l'arête des Bosses en glace", 'cham', 'hp']] },
    raquettes: [1, null, null, 'hp'], batons: [2, 'Démontables'],
    chaussures: { v: [[1, "Isolées, compatibles crampons", 'ch', 'e'], [1, 'Double coque ou grand froid', null, 'h']] },
    doudoune: { v: [[1, 'Avec capuche', null, 'e'], [1, 'Grand froid, 200 g de duvet ou plus', 'e', 'h']] },
    gants: { v: [[1, 'Imperméables', 'ch', 'e'], [2, 'Une paire de rechange au sec', 'e', 'h']] }, chauff: [4, 'Deux pour les mains, deux pour les pieds', 'e', 'h'],
    sac: { v: [[1, '30 à 35 litres', 'ch', 'e'], [1, '45 à 50 litres', 'e', 'h']] }, drap: [1, null, null, 'e'],
    duvet: [1, 'Confort -15 °C : locaux non chauffés', 'e', 'h'], rechaud: [1, "Ni eau ni gaz aux locaux d'hiver", 'hiv', 'h'], gaz: [2, "Mélange hiver, pour fondre environ 15 litres de neige", 'e', 'h'], briquet: [2, null, 'e', 'h'],
    gourde: { v: [[2, 'Refuges sans eau courante', 'e', 'e'], [2, 'Dont un thermos de 1 litre', 'e', 'h']] }, jours: { v: [[2, 'Repas en refuge non compris', 'e', 'e'], [4, 'Trois jours de course et un de réserve', 'e', 'h']] },
    frontale: { v: [[1, null, null, 'e'], [2, 'Dont une de secours', 'e', 'h']] }
  }
};
