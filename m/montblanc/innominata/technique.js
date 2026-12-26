// Techniques et vécu par passage. vecu = [texte, clé de source]. Le reste = règles générales d'alpinisme, à revoir avec un guide
export const S = {
  c2c: ["Camptocamp, arête de l'Innominata", 'https://www.camptocamp.org/routes/54513'],
  se: ["Camptocamp, arête SE de la Punta Innominata", 'https://www.camptocamp.org/routes/54684'],
  mon: ['Camptocamp, refuge Monzino', 'https://www.camptocamp.org/waypoints/128852'],
  ecc: ['Camptocamp, bivouacs Eccles', 'https://www.camptocamp.org/waypoints/103943'],
  o22a: ['Sortie du 05/07/2022', 'https://www.camptocamp.org/outings/1439125'],
  o22b: ['Sortie du 15/07/2022', 'https://www.camptocamp.org/outings/1442478'],
  o24a: ['Sortie du 23/07/2024', 'https://www.camptocamp.org/outings/1673759'],
  o24b: ['Sortie du 24/07/2024', 'https://www.camptocamp.org/outings/1670075'],
  o24c: ['Sortie du 16/07/2024', 'https://www.camptocamp.org/outings/1666764'],
  o25a: ['Sortie du 20/06/2025', 'https://www.camptocamp.org/outings/1783461'],
  o25b: ['Sortie du 16/06/2025', 'https://www.camptocamp.org/outings/1784207'],
  o26a: ['Sortie du 17/06/2026', 'https://www.camptocamp.org/outings/1917601'],
  o26b: ['Sortie du 03/07/2026', 'https://www.camptocamp.org/outings/1924138']
};
const r = (sortie, tech, main, vecu) => ({ sortie, tech, main, vecu });
export const TECH = {
  freney: r("Le parking.", ["Prendre la navette gratuite jusqu'au Val Veny si possible", "Traverser la rivière par les ponts vers Monzino, pas plus haut"], ["Chaussures de montagne, sac de 2 jours"],
    [["Parking Freney - Chalet du Miage, 1590 m, rivière à traverser par les ponts", 'c2c']]),
  monzino: r("Les Freney, 1h30 à 2h plus bas.", ["Via ferrata facile : rester assuré si on n'est pas à l'aise", "Faire le point avec les gardiens : trace, état du glacier"], ["Casque pour la via ferrata, longe si besoin"],
    [["Sentier escarpé qui franchit 2 barres rocheuses et une via ferrata facile, 2h à 2h30", 'c2c'], ["Parking → Monzino : 1h45 en juin 2025", 'o25a']]),
  chatelet: r("Monzino.", ["Version directe : corde de glacier, crevasses du glacier du Brouillard", "Version intégrale : escalade du gendarme, rocher douteux, 3 rappels vers le col du Fréney", "Assurer les passages de IV à la corde, relais sur becquets"], ["Corde, friends, sangles, casque, crampons"],
    [["Gendarme abordé par une fissure-dièdre en IV, rocher plus que douteux en face W", 'c2c'], ["Descente par 3 rappels au col du Fréney", 'c2c'], ["Quelques passages exposés, neige pas toujours consistante en fin d'arête SE (juin 2025)", 'o25b']]),
  eccles: r("Retour au glacier du Brouillard, puis Monzino.", ["Arriver tôt pour avoir une place", "Préparer la montée : corde, broches, crampons, piolets", "Dormir, boire, fondre de la neige"], ["Réchaud et gaz, couvertures sur place"],
    [["Deux bivouacs en tonneau : Lampugnani-Grassi (2010) et Marco Crippa de 9 places, dix mètres plus bas", 'ecc'], ["Bivouac neuf plein avant 10h en juillet 2024", 'o24a']]),
  colEccles: r("Les bivouacs, par le rappel de 50 m ou la pointe Eccles.", ["Rappel de 50 m derrière le vieux bivouac pour prendre pied sur le glacier du Brouillard, puis pente de 45° vers le col", "Ou arête SW de la pointe Eccles : bâton de bois, ressaut, rappel", "Départ de nuit : le regel conditionne tout"], ["2 piolets, crampons, broche à glace"],
    [["Bivouac → col Eccles : 1h30 à 2h, plus si pas en conditions", 'c2c'], ["Petite corde fixe pour tirer un rappel de 25 m vers le glacier, rimaye facile (juillet 2024)", 'o24a'], ["Regel médiocre malgré la trace, départ 0h30 (juin 2025)", 'o25a']]),
  ressaut: r("Redescendre en rappel au col Eccles.", ["3-4 longueurs soutenues : dièdre-cheminée de 20 m avec un pas de 5b en sortie", "Le premier met les protections, le second récupère", "Garder les crampons si de la glace ou de la neige reste", "Surveiller la corde : elle peut se coincer"], ["Friends, dégaines, sangles, crampons"],
    [["Dièdre-cheminée de 20 m avec un pas de 5b, relais, ficelou", 'c2c'], ["Le pas de 5b passe bien avec l'équipement en place, la chasse d'eau est prise dans la glace", 'o24c'], ["Corde coincée : une heure perdue, six cordées sont passées devant (juillet 2024)", 'o24b']]),
  couloir: r("Retour au ressaut : il n'y a pas d'issue facile.", ["Traverser le grand couloir vite vers la gauche, vers 4250 m, sans s'arrêter", "Passer avant que le soleil ne touche la pente : vers 6h30 en juin", "Au 2/3 du couloir, traverser à gauche vers la côte rocheuse"], ["2 piolets, casque"],
    [["Le traverser rapidement vers la gauche autour de 4250 m (attention chutes de pierres)", 'c2c'], ["Arrivée au couloir vers 8h : calme avant, puis pierres pendant la traversée (juillet 2022)", 'o22b'], ["Traversée juste avant que le soleil touche la pente, vers 6h30 (juin 2025)", 'o25b']]),
  amedee: r("Le grand couloir, dans l'autre sens.", ["Couloir-rampe étroit de neige et glace sous une tour rouge surplombante", "Arête de la Pointe Louis Amédée : 3-4, puis glace-mixte à 50°", "Broches à glace dans la rampe"], ["4 broches à glace, 2 piolets"],
    [["Couloir-rampe puis arête de la Pointe Louis Amédée, 2h30", 'c2c'], ["Quatre broches utilisées dans la rampe vers l'arête (juin 2026)", 'o26a']]),
  brouillard: r("Retour par la Pointe Louis Amédée.", ["Corde tendue ou longueurs courtes selon la glace", "Corniches : passer tôt, neige dure"], ["Broches à glace, 2 piolets"],
    [["Arête rocheuse puis neigeuse puis de nouveau rocheuse, grand ressaut par la droite", 'c2c'], ["Glace bleue sur l'arête, longueurs avec 4 broches (juin 2026)", 'o26a'], ["Jonction avec l'arête du Brouillard vers 6h30 (juin 2026)", 'o26a']]),
  courmayeur: r("Retour par l'arête du Brouillard.", ["Traversée à flanc au-dessus de la face SW, glace ou neige, 35°", "Ou passer par le sommet du Mont Blanc de Courmayeur"], ["Piolets, crampons"],
    [["Traversée à flanc évidente au-dessus de la face SW, 35°, attention aux plaques", 'c2c'], ["Glace affleurante dans la traversée sous le Mont Blanc de Courmayeur (juin 2025)", 'o25b']]),
  sommet: r("Redescendre tout de suite.", ["Trois descentes possibles : Bosses et Goûter, 3 Monts, voie normale italienne", "Boire et manger avant de partir"], ["Doudoune, lunettes"],
    [["Sommet → refuge du Goûter : environ 2h (juillet 2022)", 'o22a'], ["Sommet 8h20, parking 14h45 après descente (juin 2026)", 'o26a']])
};
