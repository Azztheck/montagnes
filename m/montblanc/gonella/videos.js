// Vidéos 360 par passage : [YouTube, début, fin, titre, quand]. Calage dans pistes360.js. Ce sont les deux 360 du haut du Mont Blanc, communes avec la voie du Goûter (aucune 360 trouvée du bas de cette voie)
const H = '2XnL61iWss0', G = 'ZrpL6pBshNU';
const h = 'Juin 2026, en été', g = 'Mise en ligne en juin 2026';
export const VIDEOS = {
  vallot: [[H, 0, 235, 'Montée vers les Bosses', h]],
  bosses: [[H, 28, 757, 'Toute l\'arête des Bosses', h], [G, 39, 290, 'Les Bosses et le passage sous le sérac', g]],
  tournette: [[H, 733, 1002, 'De la Tournette au sommet', h], [G, 254, 440, 'Les rochers de la Tournette', g]],
  sommet: [[H, 1002, 1035, 'Au sommet', h], [G, 440, 506, 'Le tour d\'horizon du sommet', g]]
};
