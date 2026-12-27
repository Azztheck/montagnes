// Horaire de la traversée Miage - Bionnassay - Mont Blanc, calé sur les sorties Camptocamp (routes 54092 et 181855, 85 + 197 sorties lues le 26/12/2026), pauses comprises
import { moteur } from '../../../lib/horaire_moteur.js';
const H = {
  REP: ['bas', 'conscrits', 'durier', 'bionnassay', 'dome', 'haut'],
  // montée : Cugnon→Conscrits (3 à 5 h), Conscrits→Durier (médiane ~6h30), Durier→sommet de Bionnassay (médiane 3h, 17 sorties), →Dôme du Goûter (+2h), →Mont Blanc (+2h) ; Durier→Mont Blanc médiane 7h20 (13 sorties)
  // pas de descente par cette voie : on redescend par le Goûter (pas calculé ici)
  BASE: { m: [4, 6.5, 3, 2.1, 2], d: [0, 0, 0, 0, 0] }, // le premier tronçon compte depuis Le Cugnon (médiane 4 h, de 2h45 à 5 h), même si le tracé en 3D commence à Tré-la-Tête
  PLANS: [
    { id: 'm3', nom: '3 jours : Conscrits, Durier, sommet', vu: "Le plan de la « voie royale » : Cugnon aux Conscrits le premier jour, Dômes de Miage jusqu'à Durier le deuxième, Bionnassay et Mont Blanc le troisième", d: [10, 4.5, 2.5], j: [['bas', 'conscrits'], ['conscrits', 'durier'], ['durier', 'haut']] },
    { id: 'm4', nom: '4 jours, avec nuit au Goûter', vu: "Comme les sorties qui montent de Durier au Dôme, dorment au Goûter, puis font le sommet le lendemain (le calcul s'arrête au sommet du troisième jour)", d: [10, 4.5, 2.5], j: [['bas', 'conscrits'], ['conscrits', 'durier'], ['durier', 'dome']] }],
  intro: "Calé sur les cordées publiées sur Camptocamp, pauses comprises. Le rythme s'applique à toutes les durées. Descente non calculée : par le refuge du Goûter, le tramway du Mont-Blanc au Nid d'Aigle, ou par les 3 Monts jusqu'à l'Aiguille du Midi.",
  departs: `<ul><li><b>De Durier</b> : départs entre 2h15 et 4h30, la plupart entre 2h30 et 3h45 (sorties de 2021 à 2026) ; premiers petits déjeuners dès 1h30</li><li><b>Des Conscrits</b> : départ vers 4h15-5h, arrivée à Durier de 10h à 14h</li><li>Le vent se lève dans la journée : certains partent plus tôt pour passer l'arête avant</li></ul><p class="src">Heures lues dans les sorties Camptocamp.</p>`,
  vraiesIntro: `<p>Depuis Durier : Bionnassay médiane 3h (17 sorties, de 2h15 à 4h30) ; Dôme du Goûter 2h env. après ; Mont Blanc 2h après. Durier → Mont Blanc : médiane 7h20 (13 sorties, de 5h50 à 10h). Presque toutes de juin à septembre.</p>`,
  VRAIES: [
    ['Août 2025, sommet 12h30', 1803226, 'Bellevue → Durier 7h. Départ 3h30, pied du bastion 5h, Bionnassay 7h30, Dôme du Goûter 9h20, sommet 12h30, refuge du Goûter 15h10'],
    ['Juillet 2025, très rapide', 1790792, 'Durier 2h30, Bionnassay 5h, Dôme 7h, Mont Blanc 9h, 6 h de descente'],
    ['Juillet 2024, jusqu\'au Midi', 1794569, 'Durier 2h30, Bionnassay 5h30, Dôme 7h30, Mont Blanc 9h30, Mont Maudit 11h, Tacul 12h30, Aiguille du Midi 15h30'],
    ['Juillet 2024, Goûter', 1670683, 'Crozat 7h15, Plan Glacier 11h, Durier 14h15. Départ 3h15, bas du bastion 5h, Bionnassay 7h, Dôme 9h15, sommet 11h, Goûter 13h15'],
    ['Août 2024, brouillard et vent', 1673174, 'Conscrits 4h15, Durier vers 10h. Départ décalé à 5h15 à cause de la nuit orageuse : Bionnassay 7h50, col 8h25, sommet 11h05, Aiguille du Midi vers 15h'],
    ['Juillet 2023, sommet 10h', 1555301, 'Cugnon 20h, Conscrits 23h30. Départ 6h30, Bérangère 8h30, Durier 14h. Départ 3h30, Bionnassay 6h, Dôme 8h, sommet 10h, Aiguille du Midi 16h30'],
    ['Juin 2022, Dômes et Bionnassay dans la même journée', 1435486, 'Jour 1 : Cugnon → Conscrits, départ 9h, 2h45. Jour 2 : départ 5h, Bérangère 6h30, 4e dôme 8h, Durier 10h, Bionnassay 12h, Piton 13h, Dôme 14h, Goûter 16h (« on s\'est bien paumés »). Jour 3 : Goûter 4h, Vallot 5h, Nid d\'Aigle 8h20'],
    ['Octobre 2021, glace pourrie', 1359446, 'Départ 5h de Durier, arête très effilée en glace pourrie, retour parking du Crozat 17h, tempête après le Piton des Italiens'],
    ['Juillet 2026, Durier → Bionnassay en un jour', 1930996, 'Hameau de Bionnassay 10h30, Durier 17h30. Départ 3h, Bionnassay 6h, sommet 11h30, Nid d\'Aigle 16h40'],
    ['Septembre 2026, Bionnassay puis le Goûter', 1951136, 'Départ 4h de Durier, Bionnassay 6h50, refuge du Goûter 9h30, train au Nid d\'Aigle 13h50']],
  acces: `<h2>Accès</h2><p>Départ du Cugnon (Les Contamines-Montjoie) pour la voie complète. On monte aussi à Durier plus vite par Plan Glacier depuis Bionnassay (variante, pas sur ce tracé). <a href="https://www.camptocamp.org/routes/181855" target="_blank" rel="noopener">Camptocamp, depuis le refuge Durier</a></p>`,
  descente: [],
  tard: 11, tardTxt: "Les cordées arrivées au sommet après 11h30 sur Camptocamp ont couru après les trains ou les bennes.",
  fin: []
};
export const { calculs, onglet, programme, ecrit } = moteur(H);
