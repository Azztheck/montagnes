// Horaire de la voie normale italienne, calé sur les sorties Camptocamp (route 54151, 77 sorties lues le 26/12/2026), pauses comprises
import { moteur } from '../../../lib/horaire_moteur.js';
const H = {
  REP: ['bas', 'gonella', 'rimaye', 'dome', 'vallot', 'haut'],
  // montée : parking→refuge (médiane ~5h45), refuge→col des Aiguilles Grises (3h), col→Dôme du Goûter (1h30 à 2h), Dôme→Vallot, Vallot→sommet (médiane refuge→sommet ~7h)
  // descente, du haut vers le bas : sommet→Vallot, Vallot→Dôme, Dôme→col, col→refuge (médiane sommet→refuge ~4h15), refuge→parking (~5h)
  BASE: { m: [5.75, 2.9, 1.4, 0.9, 1.9], d: [1.1, 0.6, 0.8, 1.75, 5] },
  PLANS: [
    { id: 'g2', nom: '2 jours, nuit à Gonella', vu: "Le plus courant : montée au refuge le premier jour, départ vers minuit trente, sommet, retour au refuge puis au parking le même jour", d: [7, 0.75], j: [['bas', 'gonella'], ['gonella', 'haut', 'bas']] },
    { id: 'g3', nom: '3 jours, deuxième nuit à Gonella', vu: "Deuxième nuit au refuge après le sommet, retour le troisième jour : plus de repos pour la longue descente du Miage", d: [7, 0.75, 7], j: [['bas', 'gonella'], ['gonella', 'haut', 'gonella'], ['gonella', 'bas']] }],
  intro: "Calé sur les cordées publiées sur Camptocamp, pauses comprises. Le rythme s'applique à toutes les durées. La descente par le refuge du Goûter, côté français, n'est pas calculée ici.",
  departs: `<ul><li><b>Du refuge Gonella</b> : réveil vers minuit, petit déjeuner à minuit, départ entre 0h30 et 1h dans la majorité des sorties de 2018 à 2025 ; quelques-uns à 2h</li><li>Les gardiens donnent <b>10h</b> comme heure limite au sommet, après quoi il faut descendre côté Goûter</li><li>Arrivée à Vallot entre 5h et 6h45 selon les sorties</li></ul><p class="src">Heures lues dans les sorties Camptocamp ; heure limite : sortie du 09/07/2022.</p>`,
  vraiesIntro: `<p>77 sorties publiées. Refuge → sommet : médiane 7h (18 sorties avec heures, de 5h30 à 9h). Sommet → refuge : de 3h45 à 5h. Accès au refuge : de 4h15 à 7h. Presque toutes de juin à septembre ; 10 sorties en avril-mai, à ski.</p>`,
  VRAIES: [
    ['Juin 2025, sommet à 6h', 1785969, 'Départ 6h15 du parking, refuge 12h. Réveil 0h, départ 0h30, sommet 6h, refuge 10h, parking 16h35'],
    ['Juin 2025, refuge → sommet 6h30', 1784659, 'Refuge → sommet 6h30, sommet → refuge 4h, beau et venté, 60 km/h au sommet'],
    ['Juillet 2023, sommet 6h25, descente par le Goûter', 1555371, 'Départ 0h30, Vallot un peu avant 5h, sommet 6h25, Mont Lachat 11h'],
    ['Juin 2023, trois jours', 1545411, 'Jour 1 montée 7h. Jour 2 : départ 0h45, Vallot 6h (1h de pause), sommet 8h, refuge 13h. Jour 3 : descente en 6h'],
    ['Juillet 2022, sommet 8h', 1437296, 'Départ Gonella 0h45, Vallot 5h45 (45 min de pause), sommet 8h, retour refuge 13h. Vent fort dès le Piton'],
    ['Juillet 2022, sommet avant l\'heure limite', 1440788, 'Montée au refuge 4h30. Réveil à minuit, départ en dernier, sommet 8h. Les gardiens donnent 10h comme limite au sommet'],
    ['Juin 2021, sommet 9h', 1322922, 'Parking 8h45, refuge 13h. Départ 2h, Vallot 6h45, sommet 9h, neige fine pendant 4h de montée'],
    ['Août 2018, sommet 9h', 1026431, 'Départ 1h, col des Aiguilles Grises 4h, Dôme du Goûter 5h30, sommet 9h avec pause à Vallot'],
    ['Juillet 2018, sommet 8h', 1018749, 'Départ 1h, Vallot 5h, pause jusqu\'à 6h30 pour attendre le soleil, sommet 8h, Nid d\'Aigle 13h'],
    ['Juin 2020, demi-tour', 1218138, 'Réveil minuit, départ 0h45, demi-tour 1h45 : aucun regel, neige molle jusqu\'au genou, retour au parking 7h30'],
    ['Juillet 2024, renoncement', 1875260, 'Départ 1h après une nuit blanche, beaucoup plus froid et venté que prévu : demi-tour']],
  acces: `<h2>Accès</h2><p>Val Veny : bus gratuit de Courmayeur jusqu'à La Visaille (sortie du 02/07/2023), ou voiture jusqu'au parking. Depuis 2022, des sorties parlent d'un parking à Gabba, à la sortie du Val Veny. <a href="https://www.camptocamp.org/routes/652495" target="_blank" rel="noopener">Camptocamp, accès au refuge Gonella</a></p>`,
  descente: [['gonella', 'Refuge Gonella, à la descente'], ['bas', 'Parking du Val Veny']],
  tard: 10, tardTxt: "Les gardiens de Gonella donnent 10h comme heure limite au sommet : après, descendre côté Goûter.",
  fin: [['bas', 20, 'Arrivée de nuit au parking, après le glacier du Miage fatigué']]
};
export const { calculs, onglet, programme, ecrit } = moteur(H);
