// Techniques et vécu par passage. vecu = [texte, clé de source]. Le reste = règles générales d'alpinisme, à revoir avec un guide
export const S = {
  c2c: ['Camptocamp, éperon de la Brenva', 'https://www.camptocamp.org/routes/55742'],
  four: ['Camptocamp, bivouac de la Fourche', 'https://www.camptocamp.org/waypoints/103949'],
  m3: ['Camptocamp, traversée des 3 Monts', 'https://www.camptocamp.org/routes/53788'],
  o05: ['Sortie du 10/06/2005', 'https://www.camptocamp.org/outings/82246'],
  o07: ['Sortie du 01/08/2007', 'https://www.camptocamp.org/outings/100488'],
  o08a: ['Sortie du 25/06/2008', 'https://www.camptocamp.org/outings/131502'],
  o08b: ['Sortie du 27/06/2008', 'https://www.camptocamp.org/outings/440474'],
  o10: ['Sortie du 04/07/2010', 'https://www.camptocamp.org/outings/226330'],
  o26: ['Sortie du 30/05/2026', 'https://www.camptocamp.org/outings/1911404']
};
const r = (sortie, tech, main, vecu) => ({ sortie, tech, main, vecu });
export const TECH = {
  midi: r("La benne de l'Aiguille du Midi.", ["Vérifier les horaires de la benne et du bivouac ou refuge pour la nuit", "Descendre vers le col de la Fourche en terrain glaciaire encordé"], ["Corde, crampons, piolet, casque"],
    [["Accès à la Fourche depuis l'Aiguille du Midi ou Helbronner", 'c2c']]),
  colmidi: r("L'Aiguille du Midi, remontée de 250 m.", ["Corde de glacier, 18 m", "Suivre une trace précise : beaucoup de traces dans la Vallée Blanche"], ["Corde, crampons, piolet, casque"],
    [["Col du Midi, 3522 m, au pied de l'Aiguille du Midi", 'c2c']]),
  vallee: r("Le col du Midi, long retour en montant.", ["Rester encordé sur toute la traversée du glacier", "Gérer l'effort : la montée au col de la Fourche est longue"], ["Eau, nourriture pour toute la journée"],
    [["Une sortie de juin 2008 compte 3 h depuis l'Aiguille du Midi pour regagner le bivouac de la Fourche", 'o08b']]),
  fourche: r("L'Aiguille du Midi (de l'Aiguille du Midi au bivouac, 3 h dans une sortie de 2008).", ["Rappel depuis la balustrade de l'ancien bivouac ou sur becquet : le bivouac n'existe plus", "Descendre au glacier de la Brenva : corde de 30 m minimum"], ["Corde de rappel, descendeur, sangles"],
    [["Bivouac de la Fourche effondré en 2022", 'c2c'], ["Rappel de 30 m sur becquet rocheux depuis le col de la Fourche pour rejoindre un couloir de neige menant au plateau du glacier", 'o05'], ["Départ de minuit du bivouac, col de la Brenva 5h, Aiguille du Midi 9h, puis 3 h pour regagner le bivouac depuis l'Aiguille du Midi (juin 2008)", 'o08b']]),
  cirque: r("Remonter au col de la Fourche : le rappel inverse, c'est de l'escalade.", ["Corde de glacier, 18 m", "Passer vite sous les faces qui déchargent", "Partir de nuit : à cause du soleil sur l'éperon"], ["Casque, broches"],
    [["Éboulement de janvier 1997 : environ un million de mètres cubes entre 3450 et 3800 m, vers le col Moore", 'c2c'], ["Très chaud même avant le lever du soleil (juin 2008)", 'o08a']]),
  gussfeldt: r("Revenir sur le cirque par la rimaye.", ["Chercher son chemin entre séracs et rimayes", "2 piolets, pointes avant, broches à glace tous les 5 à 10 m"], ["2 piolets, 4 à 6 broches"],
    [["Le couloir Güssfeldt : faut trouver son chemin entre les séracs et les rimayes ; certaines années les séracs exposent cette partie", 'c2c']]),
  eperon: r("Redescendre l'éperon : rappels sur broches et becquets.", ["Corde tendue, relais sur becquets ou broches", "Rester sur le fil de l'éperon, moins exposé aux séracs"], ["Corde à simple, friends, broches"],
    [["Éperon orienté SE : le soleil chauffe vite et fort", 'c2c'], ["Éperon : 2h de difficultés + 1h pour le Mur de la Côte (2007)", 'o07'], ["Sortie des séracs vers 10h30 pour une cordée partie à 0h30", 'o10']]),
  ressaut: r("L'éperon.", ["Mixte à 45-50° : crampons, piolet, protections sur becquets", "Le plus à l'aise passe en premier"], ["Quelques friends, dégaines"],
    [["Dernier ressaut rocheux à 4300 m, 45 à 50°", 'c2c']]),
  col: r("Le même chemin : redescendre est très engagé.", ["Trois itinéraires pour la barrière de séracs : gauche, tout droit, ou droite avec rappel de 10 m sur pitons et traversée exposée", "Choisir selon l'année"], ["Corde de rappel de 10 m minimum, pitons à repérer"],
    [["Col de la Brenva à 5h pour un départ de minuit, Aiguille du Midi à 9h (juin 2008)", 'o08b'], ["Col de la Brenva 5h45, sommet 6h45 pour un départ de la Fourche à 3h15 (août 2007)", 'o07']]),
  mur: r("Le col de la Brenva.", ["Corde courte, souffle", "Pente soutenue"], ["Piolets"],
    [["Il reste une heure jusqu'au sommet depuis le col", 'c2c']]),
  sommet: r("Redescendre tout de suite.", ["Trois descentes : 3 Monts jusqu'à l'Aiguille du Midi, Bosses et Goûter, ou Aiguilles Grises", "Pas de retour par la face"], ["Doudoune, lunettes"],
    [["Mont Blanc 6h45, Aiguille du Midi 10h pour un départ de la Fourche à 3h15 (août 2007)", 'o07']])
};
