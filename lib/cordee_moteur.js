// Encordement, crampons, piolet et dangers par étape. Les données viennent de chaque voie (cordee.js), les textes d'assurage de detail.js et assurage.js
import { DET } from 'detail';
import { ASSU, MODES, manoeuvres } from 'assurage';
// petit schéma : la pente, la cordée, la corde
function schema(c) { const g = (x, y, k = '') => `<g transform="translate(${x} ${y})"><path class="ho" d="M0-26V-10M0-10L-6 0M0-10L6 0M0-22L8-15"/><circle class="te" cy="-31" r="5"/>${k}</g>`, T = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`, neige = d => `<path class="sol" d="${d}V120H0Z"/>`;
  const S = { sac: neige('M0 92L340 52') + g(95, 81) + g(245, 63) + `<path class="rc" d="M85 61q-5-8 2-11"/>` + T(170, 26, 'écart sous les pentes exposées'),
    glacier: neige('M0 88L150 72L156 112L182 112L188 68L340 52') + g(70, 80) + g(290, 57) + `<path class="co" d="M74 66L286 43"/>${[1, 2, 3, 4, 5, 6, 7, 8].map(i => `<circle class="nd" cx="${74 + i * 23.5}" cy="${66 - i * 2.55}" r="3.2"/>`).join('')}` + T(180, 28, '18 m, corde tendue') + T(169, 105, ''),
    un: neige('M0 74L110 70L130 88L215 84L235 62L340 58') + g(60, 72) + g(172, 86) + `<path class="ca" d="M112 52L236 44"/><path class="co" d="M174 68L176 48"/><circle class="pi" cx="196" cy="20" r="5"/><circle class="pi" cx="212" cy="34" r="3.5"/>` + T(60, 26, 'le second surveille') + T(280, 36, 'câble ou corde fixe'),
    arete: `<path class="ro" d="M0 104L60 86L92 88L120 62L142 70L172 40L190 58L250 46L340 26V120H0Z"/>` + g(76, 87) + g(262, 44) + `<path class="co" d="M80 73L121 58L173 36L258 30"/>` + T(110, 24, c === 'longueur' ? 'second au relais, premier assuré' : '8 à 20 m, une protection'),
    fil: neige('M0 96L340 62') + g(140, 82) + g(196, 77) + `<path class="co" d="M144 68L192 63"/>` + T(168, 26, '3 à 4 m, corde tendue') };
  S.double = neige('M0 100L130 92L340 34') + g(30, 98) + g(118, 92) + `<path class="co" d="M34 84L114 78"/>` + g(236, 63) + g(278, 51) + `<path class="co" d="M240 49L274 37"/>` + T(74, 48, '18 m') + T(226, 20, '3 à 4 m');
  return `<svg class="schema" viewBox="0 0 340 120" role="img" aria-label="${MODES[c][0]}. ${MODES[c][1]}">${S[MODES[c][2]]}</svg>`; }
const K = window.MASSIF + '/' + window.VOIE, D = ['Crevasses', 'Pierres', 'Corniches', 'Plaques'], lien = ([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`;
export function fabrique({ SRC, TR, toute = [] }) {
  const tr = id => TR[id] && { ...TR[id], ...DET[id]?.tr };
  return {
    // tout ce que la fiche d'une étape affiche
    tron(id) { const T = tr(id); if (!T) return null; const [as, de, x] = ASSU[K]?.[id] || [], M = MODES[T.c]; return { nom: M[0], quoi: M[1], schema: T.c === 'sac' ? '' : schema(T.c), cr: T.cr, pi: T.pi, d: T.d, as, de, x, s: T.s.map(k => SRC[k]) }; },
    // fenêtre Corde : changements d'encordement du bas vers le haut, puis manœuvres
    fenetre(c, P, ici, va) { const L = P.slice(0, -1).filter(p => tr(p.id));
      c.innerHTML = `<h1>Corde et manœuvres</h1><h2>Encordement, du départ au sommet</h2><div class="ligne">${L.map((p, i) => { const T = tr(p.id), avant = i && tr(L[i - 1].id).c, k = P.indexOf(p), dg = D.filter((_, j) => T.d[j] === 'Oui'); return `${MODES[T.c] === MODES[avant] ? '' : `<h3>${MODES[T.c][0]}</h3><p class="src">${MODES[T.c][1]}</p>`}<button data-k="${k}"${k === ici ? ' aria-current="true"' : ''}><b>${p.nom}</b><span>${dg.length ? 'Danger marqué : ' + dg.join(', ').toLowerCase() : 'Aucun danger marqué'}</span></button>`; }).join('')}</div>
        <h2>Manœuvres</h2>${manoeuvres().map(([t, l, s]) => `<details><summary>${t}</summary><ol>${l.map(x => `<li>${x}</li>`).join('')}</ol>${s.length ? `<p class="src">Source : ${s.map(lien).join(', ')}</p>` : ''}</details>`).join('')}<p class="src">Cordée de deux. Aide-mémoire, ne remplace pas une formation avec un guide. Sources de l'encordement : ${toute.map(k => lien(SRC[k])).join(', ')}.</p>`;
      c.querySelectorAll('[data-k]').forEach(b => b.onclick = () => va(+b.dataset.k)); }
  };
}
