// Techniques et vécu par passage. vecu = [texte, clé de source]. Le reste = règles générales d'alpinisme, à revoir avec un guide
const O = 'https://www.camptocamp.org/outings/';
export const S = {
  c2c: ['Camptocamp, arête du Lion', 'https://www.camptocamp.org/routes/57744'],
  sp: ['SummitPost, Cresta del Leone', 'https://www.summitpost.org/cresta-del-leone-liongrat-or-sw-ridge/840797'],
  gdc: ['Guides du Cervin, cabane Carrel', 'https://www.guidedelcervino.com/capanna-carrel/'],
  mtv26: ['montagna.tv, réouverture de la Carrel (07/2026)', 'https://www.montagna.tv/276484/cervino-riapre-la-vecchia-capanna-carrel/'],
  mtv22: ['montagna.tv, fermeture de 2022', 'https://www.montagna.tv/205570/frana-sul-cervino-firmata-lordinanza-di-chiusura-della-via-normale-italiana/'],
  mtvnoel: ['montagna.tv, secours de Noël 2026', 'https://www.montagna.tv/288455/salvo-a-natale-sul-cervino-alpinista-polacco-recuperato-a-3-700-metri-con-raffiche-a-160-km-h/'],
  ori: ['Refuge Oriondé, accès', 'https://rifugiorionde.it/come-raggiungerci/'],
  lov: ["Lovevda, refuge Oriondé", 'https://lovevda.it/en/database/22/where-to-sleep/breuil-cervinia/duca-degli-abruzzi-l-orionde/3711'],
  ew: ['SRF, éboulement d\'août 2026', 'https://www.srf.ch/news/schweiz/besteigungen-gestoppt-felssturz-am-matterhorn-verschaerft-die-lage-am-berg'],
  o24: ['Sortie du 29/08/2024', O + '1685710'], o22: ['Sortie du 01/08/2022', O + '1455091'], o16: ['Sortie du 14/07/2016', O + '780817'],
  o17: ['Sortie du 05/08/2017', O + '914094'], o17b: ['Sortie du 22/08/2017', O + '919190'], o13: ['Sortie du 04/09/2013', O + '460333'],
  o23: ['Sortie du 21/08/2023', O + '1616924'], o26: ['Sortie du 29/07/2026', O + '1933766'], o26b: ['Traversée du 11/09/2026', O + '1951506'],
  o23b: ['Sortie du 20/08/2023', O + '1570794'], o18: ['Sortie du 29/09/2018', O + '1047492']
};
const r = (sortie, tech, main, vecu) => ({ sortie, tech, main, vecu });
export const TECH = {
  breuil: r("Le village.", ["Monter la veille à l'Oriondé ou à la Carrel : à la journée, c'est pour des cordées rapides et acclimatées"], ["Réservation de la Carrel"],
    [["Sentier n°13 : 2h15 et 800 m jusqu'à l'Oriondé", 'ori'], ["Cabine jusqu'à Plan Maison puis 1h20 de sentier", 'ori'], ["À la journée : de 13h30 à 18h45 voiture à voiture sur les récits", 'c2c']]),
  orionde: r("Le refuge.", ["Remplir les gourdes au lac ou aux ruisseaux plus haut"], ["3 L d'eau par personne"],
    [["Une vingtaine de places, fermé du 10/09/2026 à fin juin 2027", 'lov'], ["Oriondé → cabane Carrel : environ 4 h (de 2h36 à 6h25)", 'c2c']]),
  croce: r("Le sentier vers l'Oriondé.", ["Traverser bas sous la Testa del Leone, sans monter trop tôt", "Repérer le passage de jour si c'est la première fois"], ["Trace GPS"],
    [["45 min perdues en montant trop haut sous la Testa del Leone", 'o24']]),
  traversee: r("Les gradins vers la Croce Carrel.", ["Un par un, vite, sans pause", "Casque, oreilles ouvertes, regarder en l'air"], ["Casque bien réglé"],
    [["Écroulement de la Testa del Leone le 02/08/2022, voie fermée par arrêté", 'mtv22'], ["Blocs « gros comme des frigos » tombés 20 min après le passage d'une cordée", 'o22']]),
  col: r("La traversée, puis l'Oriondé.", ["Se longer aux cordes fixes seulement quand c'est raide", "Monter en jambes plus qu'en bras"], ["Gants, longe, autobloquant"],
    [["Environ 1h30 du col à la cabane", 'sp'], ["Un alpiniste coincé a dû être mouliné en 2022", 'o22'], ["Cordes fixes gelées et rocher plâtré : renoncement en juillet 2016", 'o16']]),
  carrel: r("Le col du Lion par les cordes fixes, puis la traversée.", ["Préparer le matériel la veille, repérer le départ"], ["Drap-sac, réchaud, eau"],
    [["Réservation obligatoire, 25 lits, 30 €, gaz sans ustensiles, pas d'électricité", 'gdc'], ["Ancienne cabane rouverte pour dormir le 4 juillet 2026", 'mtv26'], ["Après l'éboulement d'août 2026, les guides de Breuil ont suspendu les ascensions avec clients ; l'arête du Lion n'a pas été touchée", 'ew'], ["Secours de Noël 2026 à 3700 m", 'mtvnoel']]),
  mauvais: r("La cabane, juste en dessous.", ["Après une vingtaine de mètres : cheminée terreuse à gauche, puis traverser à droite", "Assurer le Mauvais Pas au relais"], ["Frontale, 2 ou 3 friends"],
    [["Ne pas partir avant 5 h pour ne pas chercher l'itinéraire de nuit", 'o17'], ["Équipement « curieusement absent » au Mauvais Pas", 'o17b']]),
  linceul: r("Rappel vers le Mauvais Pas puis la cabane.", ["Bord ouest du Linceul, cordes fixes", "La chaîne se grimpe aussi en libre (IV), moins épuisant"], ["Crampons si neige"],
    [["La Grande Corde est une chaîne d'environ 30 m", 'sp'], ["Câble coupé par une pierre au Linceul en 2013", 'o13']]),
  tyndall: r("Redescendre le fil et la Grande Corde, en rappel si besoin.", ["Corde tendue, anneaux à la main", "Faire le point sur l'heure et la météo"], ["Doudoune"],
    [["Départ médian de la cabane à 4h36, de 3h30 à 6 h", 'c2c'], ["Rappel pour descendre du Tyndall dans la neige, septembre 2026", 'o26b']]),
  enjambee: r("Le Pic Tyndall, puis le même chemin.", ["Corde courte et tendue, avancer ensemble", "Désescalader les ressauts face au rocher"], ["Gants fins"],
    [["« Plus impressionnante que difficile »", 'o23'], ["Rappel de 10 m pour atteindre la brèche selon SummitPost", 'sp']]),
  jordan: r("Les gradins et l'Enjambée.", ["Attendre son tour à l'échelle plutôt que doubler", "Retirer les crampons sur l'échelle si possible"], ["Longe"],
    [["Échelle remise en place en août 2023", 'o23b'], ["Les cordées au sommet vers midi ont fini entre 19 h et minuit", 'c2c']]),
  sommet: r("Redescendre tout de suite par le même chemin.", ["Rappels de 25 m sur les relais chaînés", "Ne pas croire que la descente sera plus rapide"], ["Corde de 50 m, descendeur"],
    [["Sommet → cabane : médiane 4h55, de 2h20 à près de 12 h", 'c2c'], ["Rappels de 25 m jusqu'à la cabane, retour à 20 h", 'o18'], ["Carrel → Breuil en 2h40 avec VTT depuis l'Oriondé", 'o26']])
};
