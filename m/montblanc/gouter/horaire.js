// Horaire calé sur de vraies cordées (Camptocamp), pauses comprises. Entre deux repères, le temps est réparti selon le relief.
import { moteur } from '../../../lib/horaire_moteur.js';
const H = {
  REP: ['bas', 'tr', 'gouter', 'haut'],
  // médianes arrondies des sorties sans train jusqu'au Nid d'Aigle
  BASE: { m: [4.5, 3.5, 4.75], d: [2.5, 2, 2.5] }, nuit: [7.5, 17.9],
  PLANS: [
  { id: '3a', nom: '3 jours, sommet depuis Tête Rousse', vu: "Nuit au Goûter à la descente, sans contrainte de dernière benne", d: [9.25, 3.75, 8], j: [['bas', 'tr'], ['tr', 'haut', 'gouter'], ['gouter', 'bas']] },
  { id: '3b', nom: '3 jours, sommet depuis le Goûter', vu: "Le sommet le plus court, mais tout le retour le même jour", d: [9.25, 9, 4], j: [['bas', 'tr'], ['tr', 'gouter'], ['gouter', 'haut', 'bas']] },
  { id: '2t', nom: '2 jours par Tête Rousse', vu: "Fait en mars 2025, à ski à la descente. Tenté à pied en décembre 2013", d: [9.25, 3.75], j: [['bas', 'tr'], ['tr', 'haut', 'bas']] },
  { id: '2g', nom: '2 jours par le Goûter', vu: "Le plus fréquent en été et en novembre. En janvier, arrivée juste avant la nuit, sans marge", d: [9.25, 4], j: [['bas', 'gouter'], ['gouter', 'haut', 'bas']] },
  { id: '1', nom: "D'une traite, sans refuge", vu: "Départ vers minuit, à pied depuis Les Houches. Courant à la belle saison, vu jusqu'en novembre. Aucune trouvée de décembre à mars", d: [0], pied: 2, j: [['bas', 'haut', 'bas']] }],
  VRAIES: [
  ['Mars 2025, sommet, seul, à ski', 1747969, 'Bellevue 12h30, Tête Rousse 17h. Départ 7h30, Goûter 10h30, Dôme 12h45, sommet 15h30, Nid d\'Aigle 19h'],
  ['Mars 2023, sommet, seul', 1515192, '3 jours, des Houches aux Houches : vendredi 9h, dimanche 15h'],
  ['Février 2023, demi-tour à Vallot, premier alpinisme', 1511361, 'Les Houches 10h30, Tête Rousse 17h. Départ 8h, Goûter 12h, Vallot 15h. Lendemain : Goûter 8h30, Les Houches 13h'],
  ['Décembre 2014, demi-tour sous le Dôme', 582954, 'Nid d\'Aigle 8h, Tête Rousse 10h, puis 3h30 jusqu\'au Goûter. Départ 5h, froid extrême'],
  ['Décembre 2013, demi-tour à la Tournette', 478584, 'Bionnassay 10h30, Tête Rousse 17h. Départ 6h, Tournette 11h40, Tête Rousse 15h30'],
  ['Novembre 2025, sommet', 1834282, 'Tête Rousse 12h, Goûter 16h30. Départ 4h45, Vallot 6h45, sommet 9h15, Goûter 12h, Tête Rousse 14h, Nid d\'Aigle 15h15'],
  ['Novembre 2024, sommet', 1747734, 'Goûter 3h, sommet vers 9h30, parking 20h'],
  ['Novembre 2024, sommet, descente assurée à la corde', 1738019, 'Goûter 2h30, sommet 7h30, 3h rien que pour descendre jusqu\'au couloir, parking 19h'],
  ['Novembre 2015, sommet', 694063, 'Bellevue 8h, Goûter 14h30. Lendemain : départ 8h, sommet 12h, voiture 18h']],
  intro: "Calé sur des cordées publiées, sans le train du haut, pauses comprises.",
  rythmes: ['rapide, bien acclimatés', 'médian', 'tranquille, ou neige molle', 'trace à faire'],
  departs: `<ul><li><b>D'une traite depuis la vallée</b> : 20 cordées, la plupart autour de minuit</li><li><b>Du refuge du Goûter</b> : 12 sur 14 entre 2h45 et 3h45</li><li><b>De Tête Rousse</b> : entre 2h et 6h</li><li><b>De novembre à mars</b> : 2h30 à 8h du Goûter, 4h à 8h de Tête Rousse</li></ul><p class="src">Les trois premiers : 55 sorties récentes de mai à octobre, lues sur Camptocamp. Partir plus tôt laisse de la marge, mais l'attente du soleil au sommet est plus froide.</p>`,
  vraiesIntro: `<p>579 sorties publiées sur cette voie sur Camptocamp. De décembre à mars, 5 trouvées avec celles du Dôme : 2 sommets, 3 demi-tours. Aucune en janvier.</p>`,
  acces: `<h2>Monter à Bellevue</h2><p>Benne des Houches de 8h45 à 16h30, dernière descente 16h15 (du 19 décembre au 5 février). Tramway : premier départ du Fayet 9h, dernier retour de Bellevue 16h45. À revérifier la veille.</p>`,
  descente: [['gouter', 'Goûter, à la descente'], ['tr', 'Tête Rousse, à la descente'], ['bas', 'Bellevue']],
  tard: 12, tardTxt: "En décembre 2013, un alpiniste a fait demi-tour pour ne pas y être après midi.",
  fin: [['bas', 16.25, 'Bellevue : benne fermée, il reste le tramway de 16h45'], ['bas', 16.75, 'Bellevue : plus de benne ni de tramway, il faut finir à pied']]
};
export const { calculs, onglet, programme, ecrit } = moteur(H);
