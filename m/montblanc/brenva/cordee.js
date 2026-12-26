// Panneau Technique de la voie, pour une cordée de deux. Longueurs de corde : mémo GSSM (Club alpin suisse) ; glacier et secours : Petzl ; topos : Camptocamp. Le reste = règles générales d'alpinisme
import { fabrique } from '../../../lib/cordee_moteur.js';
const SRC0 = {
  gssm: ['Longueurs de corde, mémo GSSM (Club alpin suisse)', 'https://cas-diablerets.ch/wp-content/uploads/2025/02/Progression_corde.pdf'],
  p2: ['Petzl, glacier encordé à deux', 'https://www.petzl.com/FR/fr/Sport/Approche-glaciaire-encordee-a-deux'],
  pn: ['Petzl, mouflage avec des nœuds', 'https://www.petzl.com/CH/fr/Sport/Chute-en-crevasse---mouflage-sur-une-corde-avec-n%C5%93uds'],
  pm: ['Petzl, les trois mouflages', 'https://www.petzl.com/FR/fr/Sport/Secours-crevasse-n%C2%B0-3---mouflages-pour-le-secours-en-crevasse'],
  pd: ["Petzl, dangers de la corde", 'https://www.petzl.com/ca/fr/sport/conseils-techniques/les-basiques/principaux-dangers-lors-de-lutilisation-dune-corde/CORDES-dangers_SPO_a77w0000000KywAAAS.html']
};
const SRC = { ...SRC0,
  c2c: ['Camptocamp, éperon de la Brenva', 'https://www.camptocamp.org/routes/55742'],
  m3: ['Camptocamp, traversée des 3 Monts', 'https://www.camptocamp.org/routes/53788']
};
const O = 'Oui', Q = 'Possible', N = 'Non';
const TR = {
  midi: { c: 'glacier', pq: "Descente glaciaire vers le col de la Fourche, crevasses possibles.", cr: 'Oui', pi: 'En main', d: [O, N, N, N], m: ["Corde de glacier tendue", "Choisir le point de nuit avant de partir"], b: "Retour par la benne", x: "Brouillard : trace GPS et demi-tour", s: ['c2c', 'p2'] },
  colmidi: { c: 'glacier', pq: "Glacier de la Vallée Blanche : crevasses cachées, corde de glacier tendue.", cr: 'Oui', pi: 'En main', d: [O, N, N, N], m: ["S'encorder à 18 m dès le col", "Corde tendue, piolet en main"], b: "Même chemin, la neige est molle", x: "Chute en crevasse : manœuvre de sauvetage, fiche dédiée", s: ['c2c', 'p2'] },
  vallee: { c: 'glacier', pq: "Longue traversée de glacier : on garde la corde de glacier tout du long.", cr: 'Oui', pi: 'En main', d: [O, Q, N, N], m: ["Corde tendue, 18 m", "Surveiller les ponts de neige quand ça chauffe"], b: "Même chemin, plus long qu'à la montée", x: "Chute en crevasse : manœuvre de sauvetage, fiche dédiée", s: ['c2c', 'p2'] },
  fourche: { c: 'longueur', pq: "Un rappel ouvre la voie : il n'y a plus de bivouac, rien pour se mettre à l'abri.", cr: 'Oui', pi: 'En main', d: [O, Q, N, N], m: ["Rappel sur becquet rocheux ou balustrade, relais soigné", "Corde de 30 m minimum, nœud en bout", "Le premier descend, cherche le relais, crie « libre »"], b: "Remonter le couloir de neige jusqu'au col : plus long que prévu", x: "Rappel coincé : vérifier avant de lâcher les deux", s: ['c2c', 'gssm'] },
  cirque: { c: 'glacier', pq: "Glacier et rimayes entre les faces : corde tendue, on passe vite.", cr: 'Oui', pi: 'En main', d: [O, O, N, Q], m: ["Corde de glacier à 18 m", "Passer vite sous les séracs et les pierres", "Partir de nuit"], b: "Mêmes zones dangereuses : repasser tôt", x: "Chute en crevasse : manœuvre de sauvetage, fiche dédiée", s: ['c2c', 'p2'] },
  gussfeldt: { c: 'fil', pq: "Pente de neige et de glace à 50-55° : corde courte, broches à glace.", cr: 'Oui', pi: 'En main, 2 piolets', d: [O, O, N, Q], m: ["Pointes avant, piolets plantés", "Broches à glace tous les 5 à 10 m dans les relais", "Éviter de rester sous les séracs"], b: "Pas de descente : on monte au col", x: "Sérac menaçant : accélérer, demi-tour si impossible", s: ['c2c', 'gssm'] },
  eperon: { c: 'longueur', pq: "Mixte à 45-55° sur 800 m : longueurs ou corde courte selon la glace.", cr: 'Oui', pi: 'En main, 2 piolets', d: [Q, O, N, Q], m: ["Relais sur becquets ou broches", "Longueurs courtes sur le fil de l'éperon", "Le second récupère"], b: "Rappels sur broches et becquets", x: "Glace vive sans broches : demi-tour", s: ['c2c', 'gssm'] },
  ressaut: { c: 'longueur', pq: "Dernier ressaut rocheux à 4300 m, mixte raide.", cr: 'Oui', pi: 'En main', d: [N, O, N, Q], m: ["Longueur assurée, friends, sangles", "Tester chaque prise avec le piolet"], b: "Rappel sur becquet", x: "Rocher qui part : ne pas poursuivre", s: ['c2c'] },
  col: { c: 'double', pq: "Barrière de séracs puis col : glacier puis corde courte.", cr: 'Oui', pi: 'En main', d: [O, O, Q, Q], m: ["Choisir l'itinéraire de la barrière de séracs selon l'année", "Rappel de 10 m sur pitons côté droit si besoin", "Traversée exposée : corde tendue"], b: "Descente par les 3 Monts : rappel de 30 m à la rimaye du Mont Maudit", x: "Séracs menaçants : ne pas attendre sous la barrière", s: ['c2c', 'm3'] },
  mur: { c: 'fil', pq: "Arête et pente soutenue en haute altitude.", cr: 'Oui', pi: 'En main', d: [Q, N, O, Q], m: ["Corde courte", "Rythme lent, respiration"], b: "Descente par les 3 Monts ou le Goûter", x: "Rafales : se coucher côté pente, planter piolet", s: ['c2c', 'gssm'] }
};

export const corde = fabrique({ SRC, TR, toute: ['gssm', 'c2c'] });
