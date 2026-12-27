// Horaire de la voie des Grands Mulets, calé sur des sorties Camptocamp (routes 45967 et 46950, 141 sorties avec texte lues le 26/12/2026), pauses comprises
// Les durées de base sont des ordres de grandeur tirés des heures citées dans les sorties : sommet 7 h à 10 h après un départ de 3h du refuge, retour au Plan de l'Aiguille vers 15h
import { moteur } from '../../../lib/horaire_moteur.js';
const H = {
  REP: ['bas', 'jonction', 'grandsmulets', 'coldome', 'vallot', 'haut'],
  // montée : Plan de l'Aiguille -> Jonction, Jonction -> refuge (3 à 4 h au total d'après l'office de tourisme), refuge -> col du Dôme (arête N ou plateaux), col -> Vallot, Vallot -> sommet (1h15 à 3 h)
  // descente, du haut vers le bas : sommet -> Vallot, Vallot -> col, col -> refuge à ski, refuge -> Jonction, Jonction -> Plan de l'Aiguille
  BASE: { m: [2, 1.25, 4.5, .5, 2], d: [1.25, .25, 1.75, .75, 1.25] },
  PLANS: [
    { id: 'b2', nom: "2 jours, benne puis nuit aux Grands Mulets", vu: "Le plus courant : benne jusqu'au Plan de l'Aiguille, Jonction avant que les ponts ne ramollissent, nuit au refuge, sommet et retour le lendemain. Le départ du refuge est à 3h dans la plupart des sorties", d: [9, 3], j: [['bas', 'grandsmulets'], ['grandsmulets', 'haut', 'bas']] },
    { id: 'b3', nom: '3 jours, deuxième nuit au refuge', vu: "Fait en mai 2025 avec un guide : sommet le 2e jour, 2e nuit au refuge, retour le 3e matin avec la Jonction passée en crampons, encordés. Évite la Jonction l'après-midi", d: [9, 3.5, 7.5], j: [['bas', 'grandsmulets'], ['grandsmulets', 'haut', 'grandsmulets'], ['grandsmulets', 'bas']] },
    { id: 'p2', nom: '2 jours, tout à pied depuis le tunnel', vu: "Sans benne : 1780 m de montée, skis sur le sac au début. Heure au niveau du Plan de l'Aiguille, pour un départ du tunnel vers 11h comme une sortie de mai 2018 (refuge à 17h)", d: [12.5, 3], j: [['bas', 'grandsmulets'], ['grandsmulets', 'haut', 'bas']] },
    { id: 'j1', nom: 'À la journée, depuis le tunnel', vu: "Départ à minuit du tunnel, skis sur le sac : 1000 m de portage en 1h30 d'après une cordée de mai 2024, donc le Plan de l'Aiguille niveau vers 1h30. Une cordée de mai 2023 a mis environ 7 h jusqu'à Vallot : prendre un rythme rapide", d: [1.5], j: [['bas', 'haut', 'bas']] }],
  intro: "Calé sur les cordées publiées sur Camptocamp, pauses comprises. Le rythme s'applique à toutes les durées. Ces horaires sont une estimation à relire avec un guide.",
  departs: `<ul><li><b>Du refuge des Grands Mulets</b> : médiane 3h, de minuit à 6h40 (13 départs ou réveils lus dans les sorties de 2017 à 2026). 10 sur 13 entre 1h30 et 4h</li><li>Un départ à 4h50 en avril ou à 6h40 par vent fort en mars : plus tôt laisse de la marge, mais l'attente du soleil au sommet est plus froide</li><li>Des cordées partent à minuit du refuge ou du tunnel pour avoir la neige gelée et la Jonction tôt</li></ul><p class="src">Heures lues dans les sorties Camptocamp.</p>`,
  vraiesIntro: `<p>270 sorties publiées sur les deux itinéraires (classique et arête N du Dôme) : 90 % d'avril à juin. Refuge → sommet : de 6h15 à 8h30 d'après les sorties qui donnent leurs heures. Une cordée de mai 2018, partie du refuge à 1h30, était en bas à 15h.</p>`,
  VRAIES: [
    ['Avril 2021, sommet, arête N', 1308126, "Départ du refuge à 3h skis aux pieds, crampons puis plus de 100 m de glace avec une corde fixe, crevasse sous un pont de neige, retour au refuge vers 15h : environ 12 h de course"],
    ['Mai 2025, sommet, arête N, bivouac dans la neige', 1775890, "Départ 3h, sommet à 10h, retour jusqu'au Plan de l'Aiguille l'après-midi"],
    ['Mai 2025, sommet, 3 jours avec guide', 1777425, "Sommet à 13h45 depuis les Grands Mulets, 2e nuit au refuge, jour 3 : départ 7h30, Jonction en crampons encordés"],
    ['Mai 2018, sommet, arête N', 1045548, "Tunnel 11h, refuge 17h, réveil 1h30, sommet 10h, retour en bas à 15h, orage à l'arrivée"],
    ['Mai 2017, sommet, sans skis à la descente', 1368314, "Départ de minuit des Grands Mulets, sommet à 8h15, descente par les plateaux à pied : « trop de temps sous les séracs »"],
    ['Mai 2022, à la journée depuis le tunnel', 1422731, "Tunnel minuit, sieste de 3 h à Vallot, sommet vers 13h, 3700 m de montée, 7 sur 10 au sommet"],
    ['Mai 2023, à la journée en solo', 1536074, "Tunnel vers 2h, environ 7 h de montée jusqu'à Vallot, 3200 m de montée"],
    ['Avril 2026, sommet et parapente', 1900770, "Tunnel 3h, refuge 5h30 par la Jonction basse, Grand Plateau 7h30, sommet 9h30"],
    ['Avril 2021, sommet, vent à Vallot', 1300426, "Refuge à 11h30 le premier jour, départ 4h50, pause de 1h30 à Vallot à cause du vent, sommet 1h15 plus tard"],
    ['Mars 2025, demi-tour devant le Petit Plateau', 1753991, "Refuge vers 16h, départ 6h40 à cause des rafales, demi-tour à 3600 m vers 9h10"],
    ['Mai 2018, arête N en glace vive', 1104693, "2h30 rien que pour la partie haute de l'arête N, par un froid glacial"],
    ['Juin 2019, sommet, arête N', 1124231, "Départ 1h30 du refuge, pas de regel à cause d'un vent chaud, deux passages de glace avec une broche"],
    ['Mars 2026, refuge non gardé', 1880843, "Réveil 3h45, vrai départ à 5h, 19h à l'arrivée, éclatés mais heureux"]],
  acces: `<h2>Monter au Plan de l'Aiguille</h2><p>Téléphérique de l'Aiguille du Midi, premier tronçon, réservation obligatoire avec un numéro d'embarquement. Le site de la Compagnie du Mont-Blanc affichait « ouvert de 8h10 à 16h15 » pour l'Aiguille du Midi le jour de la consultation (26/12/2026) ; l'horaire et le tarif du premier tronçon au printemps n'ont pas été trouvés : à revérifier la veille. <a href="https://aiguilledumidi.montblancnaturalresort.com/fr" target="_blank" rel="noopener">Compagnie du Mont-Blanc</a></p><p class="src">En mai 2023, une cordée a attendu 2h30 pour monter dans une benne ; en mai 2024, une autre est montée à pied du tunnel faute de benne avant 13h.</p>`,
  descente: [['vallot', 'Refuge Vallot, à la descente'], ['coldome', 'Col du Dôme, à la descente'], ['grandsmulets', 'Refuge des Grands Mulets, à la descente'], ['jonction', 'La Jonction, à la descente'], ['bas', "Plan de l'Aiguille"]],
  tard: 12, tardTxt: "Plus on part tard du sommet, plus la Jonction se passe tard : une sortie d'avril 2021 la juge risquée après 14h, ponts pas stables.",
  fin: [['bas', 15.25, "La Jonction aura été passée après 14h : ponts qui ramollissent"]]
};
export const { calculs, onglet, programme, ecrit } = moteur(H);
