// Accidents mortels documentés dans la presse sur la traversée (pas d'étude chiffrée trouvée) : cas lus un par un, sans total
export const SRC = {
  sb25: ['SnowBrains, 23 juillet 2025', 'https://snowbrains.com/bodies-of-missing-father-daughter-found-at-base-of-bionnassay-peak-mont-blanc-france/'],
  bw25: ['Bluewin, 19 juillet 2025', 'https://www.bluewin.ch/en/news/missing-alpinists-found-dead-in-the-mont-blanc-massif-li.2790598']
};
// n = morts comptés ; ici 0 = cas documentés sans total ; s0, s1 : mètres sur la voie
export const ZONES = [
  { id: 'bionnassay', s0: 14065, s1: 15650, n: 0, coul: [.62, .2, .95], titre: 'Deux morts, juillet 2025', src: ['sb25', 'bw25'],
    txt: ["18-19 juillet 2025 : deux Français, un père et sa fille, retrouvés morts au pied de l'Aiguille de Bionnassay", "Le PGHM de Chamonix pense à une chute sur l'arête rocheuse et enneigée ; une enquête judiciaire a été ouverte", "Les sources ne précisent pas l'endroit exact de la chute"] }
];
