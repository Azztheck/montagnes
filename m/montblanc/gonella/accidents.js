// Accidents mortels documentés dans la presse sur la voie normale italienne (pas d'étude chiffrée trouvée pour ce versant) : cas lus un par un, sans total
export const SRC = {
  lap23: ['LaPresse, 30 juin 2023', 'https://www.lapresse.it/cronaca/2023/06/30/monte-bianco-cade-in-crepaccio-morto-alpinista/'],
  esp24: ['EspansioneTV (ANSA), 15 juillet 2024', 'https://www.espansionetv.it/2024/07/15/morto-sul-monte-bianco-raccoglieva-fondi-per-bimbi-malati']
};
// n = morts comptés ; ici 0 = cas documentés sans total ; couleur de la voie. s0, s1 : mètres sur la voie
export const ZONES = [
  { id: 'miage', s0: 1500, s1: 5900, n: 0, coul: [.62, .2, .95], titre: 'Mort en crevasse, juin 2023', src: ['lap23'],
    txt: ["Fin juin 2023 : un alpiniste non encordé est tombé dans une crevasse du glacier du Miage, vers 2200 m, en rentrant de Gonella", "Sur le fond il y avait des débris et de l'eau : hypothermie rapide", "Le Soccorso Alpino Valdostano l'a récupéré"] },
  { id: 'eperon', s0: 5900, s1: 6760, n: 0, coul: [.62, .2, .95], titre: 'Chute sur un névé, juillet 2024', src: ['esp24'],
    txt: ["14 juillet 2024 : un alpiniste de 50 ans, au retour de la voie normale italienne avec trois compagnons, a glissé sur un névé", "Il est tombé d'environ 100 m dans un couloir, puis dans une crevasse du glacier du Miage"] }
];
