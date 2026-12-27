// Horaire de l'éperon de la Brenva, calé sur les sorties Camptocamp (route 55742, 15 sorties lues le 26/12/2026), pauses comprises
import { moteur } from '../../../lib/horaire_moteur.js';
const H = {
  REP: ['bas', 'fourche', 'col', 'haut'],
  // montée : Aiguille du Midi→Fourche (3 h : durée relevée dans l'autre sens, sortie de 2008), Fourche→col de la Brenva (Fourche→sommet médiane 8h sur 5 sorties, moins 1 h), col→sommet (1 h)
  // pas de descente calculée : on redescend par les 3 Monts, le Goûter ou les Aiguilles Grises
  BASE: { m: [3, 7, 1], d: [0, 0, 0] },
  PLANS: [
    { id: 'b2', nom: '2 jours : nuit à la Fourche, sommet', vu: "Comme les sorties de 2005 à 2010 : du bivouac de la Fourche (effondré en 2022, donc nuit à trouver ailleurs) vers 0h30-3h15, sommet entre 6h45 et 10h", d: [14, 1.5], j: [['bas', 'fourche'], ['fourche', 'haut']] },
    { id: 'b1', nom: 'Une seule journée depuis l\'Aiguille du Midi', vu: "Calcul brut, sans nuit : à comparer à la sortie de mai 2026 partie des Cosmiques à 5h, entrée de ligne à 9h", d: [5], j: [['bas', 'haut']] }],
  intro: "Calé sur les cordées publiées sur Camptocamp, pauses comprises. Le rythme s'applique à toutes les durées. Descente non calculée : par les 3 Monts jusqu'à l'Aiguille du Midi, par le Goûter ou par les Aiguilles Grises.",
  departs: `<ul><li><b>De la Fourche</b> : 0h30 (2010), minuit (2008), 2h (2007 et 2008), 3h15 (2007) ; sommet de 6h45 à 10h</li><li>Éperon orienté SE : le soleil arrive vite, partir de nuit</li></ul><p class="src">Heures lues dans les sorties Camptocamp.</p>`,
  vraiesIntro: `<p>15 sorties publiées, de 1985 à 2026, dont 12 d'avril à juin. Fourche → sommet : 8 h dans trois sorties, 5 h et 3h30 dans les plus rapides.</p>`,
  VRAIES: [
    ['Août 2007, sommet 6h45', 100488, 'Départ Fourche 3h15, col de la Brenva 5h45, sommet 6h45, Aiguille du Midi 10h. 2 h d\'éperon et 1 h de Mur de la Côte'],
    ['Juin 2008, sommet 7h', 131502, 'Départ 2h, sommet 7h, très chaud même avant le lever du soleil (5h44)'],
    ['Juin 2008, col de la Brenva 5h', 440474, 'Départ minuit du bivouac, col de la Brenva 5h, Aiguille du Midi 9h, 3 h pour regagner le bivouac'],
    ['Juillet 2010, séracs 10h30', 226330, 'Départ 0h30 de la Fourche, sortie des séracs vers 10h30, brume intense ensuite'],
    ['Avril 2007, 8 h jusqu\'au sommet', 98471, 'Départ de la Fourche à 2h, sommet à 10h : 8 h, alors que le topo annonçait 6 à 10 h. Conditions pas mauvaises'],
    ['Mai 2026, entrée de ligne à 9h', 1911404, 'Départ des Cosmiques 5h, itinéraire classique vers le col de la Brenva, accès à l\'entrée de la ligne vers 4500 m à 9h']],
  acces: `<h2>Accès</h2><p>Aiguille du Midi ou Helbronner (téléphérique). Le bivouac de la Fourche s'est effondré en 2022. <a href="https://www.camptocamp.org/routes/55742" target="_blank" rel="noopener">Camptocamp, éperon de la Brenva</a></p>`,
  descente: [],
  tard: 11, tardTxt: "Les cordées arrivées au sommet après 10h ont dû aller vite : réchauffement de l'éperon et des séracs.",
  fin: []
};
export const { calculs, onglet, programme, ecrit } = moteur(H);
