// Horaire de la traversée des 3 Monts, calé sur les sorties Camptocamp (route 53788, 411 sorties lues le 26/12/2026), pauses comprises
import { moteur } from '../../../lib/horaire_moteur.js';
const H = {
  REP: ['bas', 'cosmiques', 'epaule', 'maudit', 'haut'],
  // montée : arête (une petite demi-heure, topo Altituderando), Cosmiques → épaule du Tacul (~2 h), épaule → col du Maudit (1h30 à 2 h), col → sommet (2h30)
  // total refuge → sommet 6h30 : sorties de 6 h à 7 h (départ 2h, sommet 8h à 9h). Descente : médiane des sorties 5 à 6 h jusqu'à l'Aiguille du Midi
  BASE: { m: [0.5, 2.25, 1.75, 2.5], d: [1.6, 1.4, 1.5, 1] },
  PLANS: [
    { id: 'c2', nom: '2 jours, nuit aux Cosmiques', vu: "Le plus courant : benne le premier jour, nuit au refuge, départ vers 2h, retour à la benne de l'Aiguille du Midi. La plupart des sorties publiées sont faites ainsi", d: [11, 2], j: [['bas', 'cosmiques'], ['cosmiques', 'haut', 'bas']] },
    { id: 'j1', nom: "À la journée, première benne", vu: "Sans nuit en altitude : rare, et dur sans acclimatation. Départ de l'Aiguille du Midi à la première benne (6h10 en 2005, 6h40 en 2024). Une sortie de septembre 2020 : sommet à 17h30, retour à Chamonix à 19h", d: [7], j: [['bas', 'haut', 'bas']] },
    { id: 'c3', nom: '3 jours, repos aux Cosmiques', vu: "Une nuit de plus en altitude avant la course. Une cordée de mai 2025 a eu un mal de tête le premier soir, soigné au Diamox ; en 2020, une autre a fait la course à la journée avec un mal de tête sans acclimatation", d: [11, 2, 11], j: [['bas', 'cosmiques'], ['cosmiques', 'haut', 'cosmiques'], ['cosmiques', 'bas']] }],
  intro: "Calé sur les cordées publiées sur Camptocamp, pauses comprises. Le rythme s'applique à toutes les durées. Les plans comptent la montée par le Tacul et le retour par le même chemin ; le retour par les Bosses et le Goûter, ou par les Grands Mulets en début de saison, est évoqué sur Camptocamp (aucun horaire calculé ici).",
  departs: `<ul><li><b>Du refuge des Cosmiques</b> : réveil vers 1h, départ vers 2h (sorties de 2023 et 2025) ; en mai 2026, départ un peu avant 3h</li><li>En 2012 : « un véritable troupeau part du refuge vers 2h » ; certains partent 2h après les autres pour éviter les attentes à la rimaye du Maudit</li><li><b>Du col du Midi</b> (tente) : 4h10 en septembre 2004, une heure d'attente à la descente du col du Maudit</li><li><b>À la journée</b> : première benne, 6h10 à 6h40</li></ul><p class="src">Heures lues dans les sorties Camptocamp.</p>`,
  vraiesIntro: `<p>411 sorties publiées : 80 % de juin à septembre, 17 % d'avril et mai (surtout à ski). Refuge → sommet : de 6 h à 7 h dans les sorties retrouvées. Sommet → Aiguille du Midi : 5 à 6 h d'après Camptocamp, avec des attentes aux rappels du col du Maudit.</p>`,
  VRAIES: [
    ['Mai 2026, ski, 3 Monts puis face nord', 1908797, 'Réveil 2h, départ un peu avant 3h des Cosmiques, trace parfaite, jour qui se lève à l\'épaule du Tacul. Tacul aux ponts déjà fragiles, Maudit avec un mur de glace presque vertical'],
    ['Mai 2025, ski, 3 Monts', 1774315, 'Une seule autre cordée. Réveil 1h, départ 2h sur la trace du guide de la veille, vent, glace au Maudit, corde fixe dans la rimaye'],
    ['Août 2024, sommet', 1673807, 'Benne de 6h40, bouchon au Tacul, sommet venté, retour par les Bosses et le Goûter. L\'auteur raconte une chute de séracs sur la face ce jour-là'],
    ['Juin 2023, sommet, retour par le Goûter', 1549077, 'Cosmiques réveil 1h, départ vers 2h, sommet 8h45, Goûter 12h15, nuit au Nid d\'Aigle'],
    ['Août 2021, demi-tour après le col du Maudit', 1341907, 'Première benne, demi-tour à 11h15 : pente chaude, rimayes à passer en pleine chaleur'],
    ['Septembre 2020, à la journée', 1249892, 'Benne puis Tacul, Maudit, Mur de la Côte : sommet vers 17h30, retour à Chamonix à 19h. Mal de tête sans acclimatation'],
    ['Juillet 2011, sommet, lents', 287857, 'Col du Midi 15h, réveil 2h. Sommet à 11h, retour à l\'Aiguille du Midi à 17h30. 8h30 au lieu de 6h à la montée'],
    ['Juillet 2007, sommet', 100088, 'Départ 2h du refuge, sommet 9h, retour au refuge vers 14h'],
    ['Septembre 2004, sommet, A/R du col du Midi', 76237, 'Départ 4h10 du col du Midi. Presque 1 h d\'attente au col du Maudit à la descente, les cordées installant des rappels'],
    ['Septembre 2004, sommet', 76293, 'Départ 2h des Cosmiques, sommet vers 8h, Nid d\'Aigle vers 15h (13 h au total)'],
    ['Juillet 2005, attente à la rimaye', 82788, '1h30 d\'attente à la rimaye du Maudit. Deux solutions : partir avant les autres, ou 2 h après']],
  acces: `<h2>Aiguille du Midi</h2><p>Horaire d'hiver 2026-2027, du 19 décembre au 28 mars : de 8h10 à 16h30, selon l'office de tourisme de Chamonix. Des sorties d'été ont pris des bennes à 6h10 (2005) et 6h40 (2024) : à revérifier la veille. <a href="https://en.chamonix.com/objet_touristique/1146" target="_blank" rel="noopener">Office de tourisme de Chamonix</a></p><h2>Refuge des Cosmiques</h2><p>Ouvert de mi-février à fin septembre, réservation en ligne : <a href="https://www.refuge-des-cosmiques.com/" target="_blank" rel="noopener">refuge-des-cosmiques.com</a>. Téléphone : <a href="tel:+33450545076">04 50 54 50 76</a>.</p>`,
  descente: [['maudit', 'Col du Maudit, à la descente'], ['epaule', 'Épaule du Tacul, à la descente'], ['cosmiques', 'Cosmiques, à la descente'], ['bas', 'Aiguille du Midi']],
  tard: 11, tardTxt: "Sur Camptocamp, une cordée au sommet à 11h est revenue à l'Aiguille du Midi à 17h30.",
  fin: []
};
export const { calculs, onglet, programme, ecrit } = moteur(H);
