// Horaire de l'arête du Lion, calé sur les sorties Camptocamp (route 57744, 71 sorties, 40 avec horaires, lues le 26/12/2026), pauses comprises
import { moteur } from '../../../lib/horaire_moteur.js';
const H = {
  REP: ['bas', 'orionde', 'carrel', 'tyndall', 'haut'],
  // montée : Breuil→Oriondé 2h15, Oriondé→Carrel ~4h (Breuil→Carrel médiane 5h15 : 2 + 3.25), Carrel→sommet médiane 4h55 répartie Tyndall 3h / sommet 1h55
  // descente du haut vers le bas : sommet→Tyndall, Tyndall→Carrel (total 4h55), Carrel→Oriondé, Oriondé→Breuil (total ~4h45)
  BASE: { m: [2, 3.25, 3, 1.9], d: [1.9, 3, 2.75, 2] },
  PLANS: [
    { id: 'c2', nom: '2 jours, nuit à la cabane Carrel', vu: "Le plus courant : Breuil → Carrel le premier jour (médiane 5h15), sommet et retour à Breuil le lendemain", d: [9, 4.5], j: [['bas', 'carrel'], ['carrel', 'haut', 'bas']] },
    { id: 'c3', nom: '3 jours, Oriondé puis Carrel', vu: "Meilleure acclimatation : nuit à l'Oriondé, puis à la Carrel, et redescente le troisième jour ou le soir du sommet", d: [14, 8, 4.5], j: [['bas', 'orionde'], ['orionde', 'carrel'], ['carrel', 'haut', 'bas']] },
    { id: 'c3b', nom: '3 jours, retour dormir à la Carrel', vu: "Deuxième nuit à la cabane après le sommet, utile en cas de descente lente (une sortie sur quatre met plus de 6 h)", d: [9, 4.5, 8], j: [['bas', 'carrel'], ['carrel', 'haut', 'carrel'], ['carrel', 'bas']] },
    { id: 'j1', nom: "D'une traite depuis Breuil", vu: "Pour cordées rapides et acclimatées : de 13h30 à 18h45 voiture à voiture sur les récits, souvent avec un VTT jusqu'à l'Oriondé", d: [3], j: [['bas', 'haut', 'bas']] }],
  intro: "Calé sur les cordées publiées sur Camptocamp, pauses comprises. Le rythme s'applique à toutes les durées.",
  departs: `<ul><li><b>De la cabane Carrel</b> : médiane 4h36, la moitié entre 4 h et 5 h (37 sorties)</li><li>Quelques départs de nuit depuis l'Oriondé (1h50) ou de Breuil (3 h) pour la journée</li><li>Un récit conseille de ne pas partir avant 5 h pour ne pas chercher l'itinéraire au-dessus de la cabane dans le noir</li></ul><p class="src">Heures lues dans les sorties Camptocamp.</p>`,
  vraiesIntro: `<p>71 sorties publiées, de juillet à octobre, aucune en hiver. Cabane → sommet : médiane 4h55 ; sommet → cabane : médiane 4h55 aussi. Dernières hivernales connues : 1882 et 1936.</p>`,
  VRAIES: [
    ['Septembre 2026, sommet sous la neige', 1949590, 'Carrel 4h30, sommet 7h50, retour Carrel 12h10. Averse de neige de 7 h à 8 h'],
    ['Juillet 2026, sommet, VTT à l\'Oriondé', 1933766, 'Breuil → Carrel 5 h. Carrel 4h30, sommet 8h10, Carrel vers 12h30, Breuil 2h40 plus tard'],
    ['Août 2025, très long', 1803836, 'Bivouac sous le col 3h30, sommet 11 h, retour au bivouac 18 h, parking vers 23 h'],
    ['Août 2024, depuis l\'Oriondé', 1685710, 'Oriondé 3 h, Carrel 7h30 (45 min perdues), sommet 11h45, Oriondé 19 h'],
    ['Août 2023, sommet', 1570794, 'Breuil 8h30 → Carrel 13 h. Départ 4h30, sommet italien 9 h, Carrel 14h20, Breuil 19h10'],
    ['Août 2022, la veille de l\'écroulement', 1455091, 'Breuil 9 h → Carrel 15 h. Départ 4h30, sommet 9h30, Carrel 14h30'],
    ['Juillet 2016, 15 cordées', 778059, 'Départ 4 h, sommet 12h30, retour à la cabane vers minuit']],
  acces: `<h2>Monter de Breuil</h2><p>Sentier n°13 jusqu'à l'Oriondé : 2h15. Cabine jusqu'à Plan Maison, puis 1h20 de sentier : ouverte du 4 mai au 6 septembre en 2026, dernière descente vers 16h30. Taxi 4x4 cité dans des récits : à demander au refuge Oriondé. <a href="https://rifugiorionde.it/come-raggiungerci/" target="_blank" rel="noopener">Accès au refuge</a></p>`,
  descente: [['carrel', 'Cabane Carrel, à la descente'], ['orionde', 'Oriondé, à la descente'], ['bas', 'Breuil']],
  tard: 11, tardTxt: "Les cordées au sommet vers midi sont rentrées à la cabane entre 19 h et minuit.",
  fin: []
};
export const { calculs, onglet, programme, ecrit } = moteur(H);
