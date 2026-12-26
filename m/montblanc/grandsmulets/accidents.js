// Accidents sur la voie des Grands Mulets : cas documentés par la presse et par des sorties Camptocamp, sans total. Aucune étude de bilan trouvée pour ce secteur (contrairement au Goûter : étude Petzl/PGHM).
// s0/s1 en mètres sur la trace de voie.json. La zone des plateaux est hors trace : elle est rattachée au passage « plateaux », placé juste avant le col du Dôme
export const SRC = {
  serac23: ['Chamonix.net, 19 avril 2023', 'https://www.chamonix.net/francais/actualite/refuge-des-grands-mulets-deux-morts-dans-une-avalanche-de-serac'],
  exp23: ['ExplorersWeb, avril 2023', 'https://explorersweb.com/two-die-mont-blanc-grands-mulets/'],
  serac02: ['PisteHors, avril 2002', 'https://pistehors.com/news/ski/comments/serac-fall-kills-4-skiers-on-mt-blanc/index.html'],
  jonc18: ['Chamonix.net, avril 2018', 'https://www.chamonix.net/francais/actualite/chute-en-crevasse-dans-le-massif-du-mont-blanc'],
  jonc16: ['SeeChamonix, avril 2016', 'https://www.seechamonix.com/news/skiers-in-bossons-glacier-crevasse-rescue-mont-blanc-valley-695533'],
  gend22: ['Gendarmerie nationale, 1er avril 2022', 'https://www.gendarmerie.interieur.gouv.fr/gendinfo/actualites/2022/secours-a-haut-risque-pour-les-gendarmes-du-pghm-de-chamonix'],
  c2c21: ['Camptocamp, sortie de juin 2021', 'https://www.camptocamp.org/outings/1321436'],
  c2c1: ["Camptocamp, retour de la Jonction, avril 2021", 'https://www.camptocamp.org/outings/1300721']
};
// n = morts comptés (0 : pas de total connu, cas documentés seulement) ; couleur de la voie
export const ZONES = [
  { id: 'jonction', s0: 2700, s1: 3300, n: 0, coul: [.62, .2, .95], titre: 'Chutes en crevasse, pas de total connu', src: ['jonc16', 'jonc18', 'gend22', 'c2c21', 'c2c1'],
    txt: ["Avril 2016 : deux skieurs italiens encordés en descente depuis les Grands Mulets, l'un tombe dans une crevasse du glacier des Bossons, le second le retient, aucun blessé", "Avril 2018 : un homme tombe dans une crevasse à hauteur de la Jonction, le PGHM arrive en hélicoptère, la victime est indemne", "28 mars 2022 : un skieur suisse tombe dans une crevasse du glacier de la Jonction, un pont de neige cède, environ quatre heures au fond de la crevasse avant d'être secouru par le PGHM", "Juin 2021 : deux personnes dans une crevasse de la Jonction, secourues par le PGHM en hélicoptère", "Avril 2021 : une sortie juge le retour par la Jonction après 14h risqué, ponts non stables"] },
  { id: 'plateaux', s0: 8700, s1: 9300, n: 0, coul: [.92, .02, .05], titre: 'Chutes de séracs, deux morts en 2023', src: ['serac23', 'exp23', 'serac02'],
    txt: ["19 avril 2023, vers 4h30 : des blocs détachés du Dôme du Goûter balaient le Petit et le Grand Plateau et atteignent la voie, un couple d'Allemands de 53 et 54 ans meurt enseveli sous 1 à 1,5 m, un blessé léger, quatre indemnes", "La Chamoniarde : l'itinéraire des plateaux est très exposé aux chutes de séracs, la seule protection est de ne pas s'y exposer", "20 avril 2002 : un groupe parti du refuge à 2h est emporté par une chute de séracs au-dessus du refuge, vers 4000 m selon la presse : un mort retrouvé, trois skieurs disparus, un blessé grave. Le PGHM parle de « roulette russe »"] }
];
