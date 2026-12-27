// Horaire de l'arête de l'Innominata, calé sur les sorties Camptocamp (route 54513, 61 sorties lues le 26/12/2026), pauses comprises
import { moteur } from '../../../lib/horaire_moteur.js';
const H = {
  REP: ['bas', 'monzino', 'eccles', 'haut'],
  // montée : parking→Monzino (1h30 à 2h30), Monzino→Eccles (3h30 en accès direct, 6h en intégrale ; 4h30 ici), Eccles→sommet (médiane ~8h, 10 sorties)
  // pas de descente par cette voie : on redescend par le Goûter, les 3 Monts ou Gonella
  BASE: { m: [1.75, 4.5, 8], d: [0, 0, 0] },
  PLANS: [
    { id: 'i3', nom: '3 jours : Monzino, Eccles, sommet', vu: "Le plus courant : le refuge Monzino le premier soir, le bivouac Eccles le deuxième, le sommet le troisième jour", d: [15, 4.5, 1.5], j: [['bas', 'monzino'], ['monzino', 'eccles'], ['eccles', 'haut']] },
    { id: 'i2', nom: '2 jours : Eccles en un jour', vu: "Parking directement au bivouac Eccles (de 6h30 à 7h30 de marche selon les sorties), sommet le lendemain", d: [7, 1.5], j: [['bas', 'eccles'], ['eccles', 'haut']] }],
  intro: "Calé sur les cordées publiées sur Camptocamp, pauses comprises. Le rythme s'applique à toutes les durées. Descente non calculée : par le Goûter, les 3 Monts ou la voie normale italienne.",
  departs: `<ul><li><b>Du bivouac Eccles</b> : départs de 0h30 à 3h30 (2023 à 2026). Un départ à 1h30 s'est révélé trop tôt, et une cordée se serait mieux trouvée de partir vers 3h (sortie du 23/07/2024)</li><li>Passer le grand couloir avant 6h30 : le soleil y déclenche les pierres</li></ul><p class="src">Heures lues dans les sorties Camptocamp.</p>`,
  vraiesIntro: `<p>61 sorties publiées, toutes de juin à octobre. Eccles → sommet : médiane 8h (10 sorties, de 5h20 à 10h45). Parking → Monzino : 1h45. Monzino → Eccles : de 3h30 à 6h.</p>`,
  VRAIES: [
    ['Juin 2026, sommet 8h20', 1917601, 'Parking 5h, bivouac 9h40. Départ 1h10, col Eccles 1h45, jonction arête du Brouillard 6h30, sommet 8h20, parking 14h45'],
    ['Juin 2025, 5h20 depuis Eccles', 1783461, 'Parking → Monzino 1h45, Monzino → Eccles 3h30, Eccles → sommet 5h20 (col Eccles 30 min, arête du Brouillard 3h50, sommet 1h)'],
    ['Juin 2025, sommet 10h', 1784207, 'Monzino en 5h. Départ d\'Eccles 1h30, grand couloir juste avant le soleil, sommet 10h, couloir du Goûter 12h30, Bellevue 15h'],
    ['Juillet 2024, sommet 9h', 1673759, 'Monzino 4h, Punta Innominata 8h15, Eccles 10h. Départ 1h30, sommet 9h, Torino 14h15'],
    ['Juillet 2023, sommet 12h30', 1560424, 'Cabane 7h, bivouac 14h. Départ 1h45, sommet 12h30, Cosmiques 17h'],
    ['Juin 2023, sommet 11h45', 1550316, 'Départ 1h15 du bivouac, sommet 11h45'],
    ['Juillet 2022, 10 h d\'Eccles au sommet', 1442478, 'Eccles → col Eccles 2h par la pointe Eccles, 8 h d\'arête, 4h30 de descente par les 3 Monts'],
    ['Août 2021, sommet 13h', 1338827, 'Chalet du Miage 4h, bivouac Eccles 10h30. Départ 3h20, sommet 13h, Nid d\'Aigle 16h45']],
  acces: `<h2>Accès</h2><p>Navette locale gratuite de Courmayeur jusqu'au Val Veny. <a href="https://www.camptocamp.org/routes/54513" target="_blank" rel="noopener">Camptocamp, arête de l'Innominata</a></p>`,
  descente: [],
  tard: 12, tardTxt: "Les cordées arrivées au sommet vers midi ou plus tard ont dû finir par une longue descente.",
  fin: []
};
export const { calculs, onglet, programme, ecrit } = moteur(H);
