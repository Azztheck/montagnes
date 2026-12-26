// Accidents de séracs et de coulées documentés sur la voie : ce ne sont pas des totaux, seulement les événements retrouvés dans la presse (pas d'étude chiffrée de l'ensemble de la voie trouvée)
export const SRC = {
  a08: ['Swissinfo, août 2008', 'https://www.swissinfo.ch/eng/mont-blanc-avalanche-claims-eight-victims/6877710'],
  a12: ['Wikipedia, Mont Maudit (avalanche de 2012)', 'https://en.wikipedia.org/wiki/Mont_Maudit'],
  a16: ['Chamonix.net, août 2016', 'https://www.chamonix.net/francais/actualite/trois-morts-dans-une-avalanche-de-seracs-au-col-maudit'],
  a24: ['Chamonix.net, août 2024', 'https://www.chamonix.net/francais/actualite/avalanche-mont-blanc-un-mort-quatre-blesses']
};
// n = morts comptés ; 0 = mortels, total inconnu (pas de bilan de la voie) ; couleur de la voie
export const ZONES = [
  { id: 'tacul', s0: 2200, s1: 4000, n: 0, coul: [.62, .2, .95], titre: 'Des morts, pas de total connu', src: ['a08', 'a24'],
    txt: ["24 août 2008, vers 3 h : un sérac du Mont Blanc du Tacul tombe sur la voie, huit morts (trois Suisses, quatre Allemands, un Autrichien) et sept blessés", "5 août 2024, peu avant 3 h, vers 4100 m, face nord du Tacul : un mort, quatre blessés, une quinzaine de personnes emportées dont onze seulement bousculées", "En 2024, les alpinistes étaient partis très tôt du refuge des Cosmiques ou de leur bivouac"] },
  { id: 'maudit', s0: 4200, s1: 5000, n: 0, coul: [.62, .2, .95], titre: 'Des morts, pas de total connu', src: ['a12', 'a16'],
    txt: ["12 juillet 2012, vers 5 h, depuis les Cosmiques : une coulée sur le Mont Maudit fait au moins neuf morts (trois Britanniques dont le guide Roger Payne, deux Suisses, deux Allemands, deux Espagnols) et neuf blessés ; le maire de Chamonix dit qu'aucun bulletin n'annonçait d'avalanche", "16 août 2016, vers 5 h, au col du Mont Maudit (vers 4100 m) : trois morts, une chute de séracs qui emporte les victimes sur environ 150 m, après une nuit aux Cosmiques", "Les deux accidents ont eu lieu au petit matin, sur la pente que presque toutes les cordées empruntent en même temps"] }
];
