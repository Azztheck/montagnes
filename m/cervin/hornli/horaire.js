// Horaire de l'arête du Hörnli, calé sur les sorties Camptocamp (route 53870, 134 sorties lues le 26/12/2026), pauses comprises
import { moteur } from '../../../lib/horaire_moteur.js';
const H = {
  REP: ['bas', 'schwarzsee', 'hutte', 'solvay', 'haut'],
  // montée : Zermatt→Schwarzsee à pied, Schwarzsee→cabane, cabane→Solvay (médiane 2h10), Solvay→sommet (médiane ~2h)
  // descente, du haut vers le bas : sommet→Solvay, Solvay→cabane (total sommet→cabane médiane ~4h30), cabane→Schwarzsee, Schwarzsee→Zermatt
  BASE: { m: [2.75, 1.25, 2.17, 2], d: [2, 2.5, 1, 1.75] },
  PLANS: [
    { id: 'b2', nom: '2 jours, benne jusqu\'au Schwarzsee', vu: "Le plus courant : benne, nuit à la Hörnlihütte, sommet et retour à la benne le lendemain. Dernière benne du Schwarzsee vers 16h30-17h en été", d: [14, 4.5], j: [['schwarzsee', 'hutte'], ['hutte', 'haut', 'schwarzsee']] },
    { id: 'b3', nom: '3 jours, retour à la cabane', vu: "Deuxième nuit à la cabane après le sommet, sans contrainte de dernière benne", d: [14, 4.5, 8], j: [['schwarzsee', 'hutte'], ['hutte', 'haut', 'hutte'], ['hutte', 'schwarzsee']] },
    { id: 'p2', nom: '2 jours, tout à pied depuis Zermatt', vu: "Sans remontée. Sur Camptocamp, de 2h40 à 4h40 de Zermatt à la cabane", d: [11, 4.5], j: [['bas', 'hutte'], ['hutte', 'haut', 'bas']] },
    { id: 'h2', s: 'hiver', nom: 'Hiver, 2 jours avec bivouac à Solvay', vu: "Horaire des cordées de février 2006 et mars 2008 : montée au Solvay le premier jour, sommet et retour le second. Neige sur les vires : rythme à baisser", d: [9, 7], j: [['schwarzsee', 'solvay'], ['solvay', 'haut', 'schwarzsee']] }],
  intro: "Calé sur les cordées publiées sur Camptocamp, pauses comprises. Le rythme s'applique à toutes les durées.",
  departs: `<ul><li><b>De la cabane</b> : médiane 4h30, la moitié entre 3h55 et 5h (33 sorties datées de 2015 à 2026)</li><li>Réveil vers 3h30, personne dehors avant 3h50 ; les guides de Zermatt partent en premier, les cordées sans guide derrière</li><li>Quelques départs à 2h-3h en juin et juillet, hors règle de la cabane (bivouac, montée de nuit depuis Zermatt)</li></ul><p class="src">Heures lues dans les sorties Camptocamp ; règle de la cabane : <a href="https://www.bergwelten.com/h/hoernlihuette" target="_blank" rel="noopener">Bergwelten</a>.</p>`,
  vraiesIntro: `<p>134 sorties publiées. Cabane → sommet : médiane 4h35 (de 3h15 à 7h30). Sommet → cabane : médiane 4h30, souvent aussi long que la montée. 4 sorties d'hiver seulement (février et mars, 2005 à 2008).</p>`,
  VRAIES: [
    ['Août 2026, sommet', 1935316, 'Cabane 4h15, Auf dem Grat 5h, Solvay 6h10, cordes fixes 7h05, sommet 7h50, cabane vers 11h20'],
    ['Septembre 2025, demi-tour à Solvay', 1819880, 'Cabane 4h10, perdus dans la nuit et le brouillard, Solvay 7h14, retour cabane 9h55'],
    ['Juin 2022, sommet, lents', 1434461, 'Cabane 3h50, Solvay 6h, sommet 10h20, Solvay 14h, cabane 16h30'],
    ['Septembre 2020, nuit à Solvay', 1248737, 'Cabane 5h30, sommet 13h, Solvay 17h30 : trop tard pour descendre'],
    ['Mars 2008, hiver, bivouac à Solvay', 121182, 'Schwarzsee → Solvay le vendredi, sommet et retour le samedi. Neige fraîche, pente finale glacée, « course très très longue »'],
    ['Mars 2006, hiver, demi-tour', 88662, '5 h du Schwarzsee à la cabane avec 40 cm de neige, demi-tour au 2e couloir, vires invisibles'],
    ['Février 2006, hiver, bivouac à Solvay', 87273, 'Départ de Zermatt vers 10h30, bivouac à Solvay, sommet et retour à Zermatt le lendemain. Peu de neige, froid, vent fort']],
  acces: `<h2>Remontées</h2><p>Été 2026 : Furi → Schwarzsee de 8h à 16h30 du 27 juin au 16 août, de 8h40 à 16h30 du 23 mai au 26 juin et du 17 août au 4 octobre, fermée en dehors. L'horaire 2027 n'est pas encore publié. <a href="https://www.matterhornparadise.ch/ZBAG/17-PDF/flyer/flyer-sommer/2026/fahrplan-sommer-2026.pdf" target="_blank" rel="noopener">Horaire de l'été 2026</a></p>`,
  descente: [['hutte', 'Hörnlihütte, à la descente'], ['schwarzsee', 'Schwarzsee'], ['bas', 'Zermatt']],
  tard: 11, tardTxt: "Les cordées qui ont atteint le sommet après 11h sur Camptocamp ont fini de nuit ou ont dormi à Solvay.",
  fin: [['schwarzsee', 16.5, 'Schwarzsee après la dernière benne : il faut descendre à pied à Zermatt']]
};
export const { calculs, onglet, programme, ecrit } = moteur(H);
