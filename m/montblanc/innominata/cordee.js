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
  c2c: ["Camptocamp, arête de l'Innominata", 'https://www.camptocamp.org/routes/54513'],
  se: ["Camptocamp, arête SE de la Punta Innominata", 'https://www.camptocamp.org/routes/54684'],
  o24: ['Sortie du 23/07/2024', 'https://www.camptocamp.org/outings/1673759']
};
const O = 'Oui', Q = 'Possible', N = 'Non';
const TR = {
  freney: { c: 'sac', pq: "Sentier : rien de technique.", cr: 'Non', pi: 'Dans le sac', d: [N, N, N, N], m: ["Sac de deux jours préparé, eau pour la montée"], b: "Retour par le même sentier si besoin", x: "Pas de pont fonctionnel plus haut : repasser par les ponts du bas", s: ['c2c'] },
  monzino: { c: 'sac', pq: "Via ferrata facile : la chute y est interdite.", cr: 'Non', pi: 'Dans le sac', d: [N, Q, N, N], m: ["Longe ou corde courte si on n'est pas à l'aise sur la via ferrata", "Casque dès les barres rocheuses"], b: "Descente de la via ferrata : même vigilance, de jour", x: "Orage : s'abriter au refuge", s: ['c2c'] },
  chatelet: { c: 'longueur', pq: "Version directe : glacier crevassé. Version intégrale : escalade en IV sur rocher douteux et trois rappels.", cr: "Oui sur le glacier", pi: 'En main sur le glacier', d: [O, O, N, N], m: ["Version directe : corde de glacier à 18 m, crevasses du glacier du Brouillard", "Version intégrale : longueurs assurées, relais sur becquets, 3 rappels vers le col du Fréney", "Casque, surtout dans la face W"], b: "Retour : mêmes rappels, une cordée devant peut vous bloquer", x: "Rocher qui s'écroule : ne pas insister, redescendre par le glacier", s: ['c2c', 'se', 'p2'] },
  eccles: { c: 'sac', pq: "Bivouac : rien de technique, mais le départ est de nuit.", cr: "Dans le sac, à mettre au col", pi: 'Au sac', d: [N, N, N, N], m: ["Préparer corde, broches, friends, crampons avant de dormir", "Réveil entre 0h30 et 3h30 selon le regel et la météo", "Ne pas partir trop tôt : un départ à 1h30 s'est révélé trop tôt (juillet 2024)"], b: "Retour possible aux bivouacs en cas de demi-tour", x: "Bivouac plein ou mauvais temps : attendre ou renoncer", s: ['c2c', 'o24'] },
  colEccles: { c: 'glacier', pq: "Rappel puis glacier avec rimaye et crevasses.", cr: 'Oui', pi: 'En main', d: [O, Q, N, Q], m: ["Rappel de 50 m (ou de 25 m sur fixe) pour prendre pied sur le glacier du Brouillard", "S'encorder à 18 m, corde tendue", "Pente de 45° jusqu'au col, souvent glacée sans regel"], b: "Un rappel pour revenir aux bivouacs", x: "Pas de regel : renoncer, la pente est dangereuse", s: ['c2c', 'p2'] },
  ressaut: { c: 'longueur', pq: "3 à 4 longueurs soutenues dont un pas de 5b.", cr: "Oui, si neige ou glace sur le rocher", pi: 'Dans le sac ou en main', d: [N, O, N, N], m: ["Relais sur coinceurs ou friends", "Le premier met les protections, le second récupère", "Corde à vérifier au dessus : une corde coincée coûte une heure"], b: "Rappels sur relais, corde de 50 m", x: "Corde coincée : monter la décoincer, assurer", s: ['c2c', 'gssm'] },
  couloir: { c: 'fil', pq: "Traversée rapide d'un couloir de neige et de glace sous les pierres.", cr: 'Oui', pi: 'En main', d: [N, O, N, Q], m: ["Corde courte, 3 à 4 m", "Traverser sans s'arrêter, avant que le soleil n'arrive", "Casque bien serré"], b: "Ne pas retraverser le couloir après le lever du soleil", x: "Pierres : se plaquer sous un surplomb, ne pas fuir en travers", s: ['c2c', 'gssm'] },
  amedee: { c: 'longueur', pq: "Rampe de neige et glace, puis arête rocheuse de 3-4.", cr: 'Oui', pi: 'En main, 2 piolets', d: [N, Q, N, Q], m: ["Longueurs avec broches à glace dans la rampe", "Arête : relais sur becquets, le second retire la corde des becquets"], b: "Rappels depuis la pointe si besoin", x: "Glace vive sans broches : demi-tour", s: ['c2c'] },
  brouillard: { c: 'arete', pq: "Arête mixte de rocher et de glace avec corniches.", cr: 'Oui', pi: 'En main côté pente', d: [N, Q, O, Q], m: ["Corde tendue, un point entre vous deux", "Longueurs en corde tendue si la glace est bleue", "Corniches : passer tôt, neige dure"], b: "Pas de descente facile : la suite est le sommet", x: "Glace bleue et un crampon perdu : s'assurer et passer le crampon (juin 2026)", s: ['c2c', 'gssm'] },
  courmayeur: { c: 'fil', pq: "Traversée à flanc au-dessus de la face SW.", cr: 'Oui', pi: 'En main côté pente', d: [N, N, Q, O], m: ["Corde courte, piolet côté pente", "Décider : éviter ou franchir le sommet de Courmayeur"], b: "Retour par la même arête", x: "Plaque à vent dans la traversée : renoncer", s: ['c2c'] }
};

export const corde = fabrique({ SRC, TR, toute: ['gssm', 'c2c'] });
