// Panneau Technique générique (à droite) : encordement, crampons, dangers et manœuvres par tronçon. Les données viennent de chaque voie (cordee.js)
const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const liensF = SRC => l => l.length ? `<p class="src">Sources : ${l.map(k => `<a href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][0]}</a>`).join(', ')}.</p>` : '<p class="src">Règles générales d\'alpinisme, à valider avec un guide.</p>';
// petit schéma : la pente, vous deux, la corde
function schemaF(COR) { return function schema(c) { const g = (x, y, k = '') => `<g transform="translate(${x} ${y})"><path class="ho" d="M0-26V-10M0-10L-6 0M0-10L6 0M0-22L8-15"/><circle class="te" cy="-31" r="5"/>${k}</g>`, T = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`, neige = d => `<path class="sol" d="${d}V120H0Z"/>`;
  const S = { sac: neige('M0 92L340 52') + g(95, 81) + g(245, 63) + `<path class="rc" d="M85 61q-5-8 2-11"/>` + T(170, 26, 'chacun libre, écart sous les pentes'),
    glacier: neige('M0 88L150 72L156 112L182 112L188 68L340 52') + g(70, 80) + g(290, 57) + `<path class="co" d="M74 66L286 43"/>${[1, 2, 3, 4, 5, 6, 7, 8].map(i => `<circle class="nd" cx="${74 + i * 23.5}" cy="${66 - i * 2.55}" r="3.2"/>`).join('')}` + T(180, 28, '18 m, corde tendue') + T(169, 105, ''),
    un: neige('M0 74L110 70L130 88L215 84L235 62L340 58') + g(60, 72) + g(172, 86) + `<path class="ca" d="M112 52L236 44"/><path class="co" d="M174 68L176 48"/><circle class="pi" cx="196" cy="20" r="5"/><circle class="pi" cx="212" cy="34" r="3.5"/>` + T(60, 26, 'il surveille') + T(280, 36, 'câble si sorti'),
    arete: `<path class="ro" d="M0 104L60 86L92 88L120 62L142 70L172 40L190 58L250 46L340 26V120H0Z"/>` + g(76, 87) + g(262, 44) + `<path class="co" d="M80 73L121 58L173 36L258 30"/>` + T(110, 24, '8 à 20 m, un point entre vous'),
    fil: neige('M0 96L340 62') + g(140, 82) + g(196, 77) + `<path class="co" d="M144 68L192 63"/>` + T(168, 26, '3 à 4 m, sans mou') };
  S.double = neige('M0 100L130 92L340 34') + g(30, 98) + g(118, 92) + `<path class="co" d="M34 84L114 78"/>` + g(236, 63) + g(278, 51) + `<path class="co" d="M240 49L274 37"/>` + T(74, 48, '18 m') + T(226, 20, '3 à 4 m');
  return `<svg class="schema" viewBox="0 0 340 120" role="img" aria-label="${COR[c][0]}, ${COR[c][1]}">${S[c] || S[COR[c][2]] || ''}</svg>`; }; }
export function fabrique({ SRC, COR, TR, MA, man, toute = [] }) { const O = 'Oui', Q = 'Possible', N = 'Non', liens = liensF(SRC), schema = schemaF(COR);
 return function cordee(A) {
  const B = document.body.classList, bt = el('<button id="btech" aria-expanded="false" aria-controls="tech">Technique</button>'), p = el(`<aside id="tech" aria-label="Analyse technique"><button class="fermer">Fermer</button><div class="vues"><button data-v="ici" aria-pressed="true">Ce tronçon</button><button data-v="tout" aria-pressed="false">Toute la voie</button><button data-v="man" aria-pressed="false">Manœuvres</button></div><div class="cont"></div></aside>`); document.body.append(bt, p);
  const c = p.querySelector('.cont'), L = A.P.slice(0, -1); let vue = 'ici', der = null;
  const ouvre = o => { if (o && B.contains('det')) A.details(false); B.toggle('tech', o); bt.setAttribute('aria-expanded', o); der = null; A.taille(); A.redessine(); };
  bt.onclick = () => ouvre(true); p.querySelector('.fermer').onclick = () => { ouvre(false); bt.focus(); };
  p.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { vue = b.dataset.v; p.querySelectorAll('[data-v]').forEach(x => x.setAttribute('aria-pressed', x === b)); der = null; maj(); });
  const tron = s => { let k = 0; L.forEach((q, i) => { if (q.s <= s + 1) k = i; }); return k; }, pente = k => { const l = A.pentes.slice(L[k].s / A.pas | 0, A.P[k + 1].s / A.pas | 0).sort((x, y) => x - y); return [l[l.length >> 1], l[l.length * .95 | 0]]; };
  function maj() { if (!B.contains('tech')) return; const e = A.etat(), k = tron(e.s), cle = vue === 'man' ? 'man' : vue + k; if (cle === der) return; der = cle; const T = TR[L[k].id], y = c.scrollTop;
    if (vue === 'ici') { const [m, x] = pente(k), D = ['Crevasses', 'Pierres', 'Corniches', 'Plaques']; c.innerHTML = `<h1>${L[k].nom}</h1><p class="vers">jusqu'à ${A.P[k + 1].nom}. Pente du terrain : ${m}° en général, ${x}° au plus raide</p>
      <h2>Encordement</h2><p class="fort">${COR[T.c][0]}</p><p>${COR[T.c][1]}</p>${schema(T.c)}<p>${T.pq}</p>
      <h2>Dangers du terrain</h2><dl class="dg">${D.map((n, i) => `<div class="g${[N, Q, O].indexOf(T.d[i])}"><dt>${n}</dt><dd>${T.d[i]}</dd></div>`).join('')}</dl>
      <h2>Crampons</h2><p>${T.cr}</p><h2>Piolet</h2><p>${T.pi}</p><h2>Manœuvres, dans l'ordre</h2><ol>${T.m.map(t => `<li>${t}</li>`).join('')}</ol><h2>À la descente</h2><p>${T.b}</p><div class="stop"><b>Si ça tourne mal</b><br>${T.x}</div>${liens(T.s)}
      <div class="nav"><button data-k="${k - 1}" ${k ? '' : 'disabled'}>Tronçon d'avant</button><button data-k="${k + 1}" ${k < L.length - 1 ? '' : 'disabled'}>Tronçon d'après</button></div>`; c.scrollTop = 0; }
    else if (vue === 'tout') { c.innerHTML = `<h1>Toute la voie</h1><p>Quand changer de technique, du bas vers le haut. Touche une ligne pour y aller.</p><div class="ligne">${L.map((q, i) => `${i && TR[L[i - 1].id].c === TR[q.id].c ? '' : `<h2>${COR[TR[q.id].c][0]}</h2><p class="src">${COR[TR[q.id].c][1]}</p>`}<button data-k="${i}" ${i === k ? 'aria-current="true"' : ''}><b>${q.nom}</b><span>${['Crevasses', 'Pierres', 'Corniches', 'Plaques'].filter((_, j) => TR[q.id].d[j] === O).join(', ') || 'Rien de marqué'}</span></button>`).join('')}</div>${liens(toute)}`; c.scrollTop = y; }
    else { c.innerHTML = `<h1>Manœuvres à savoir faire</h1><p>${man}</p>${MA.map(([t, l, s]) => `<details><summary>${t}</summary><ol>${l.map(x => `<li>${x}</li>`).join('')}</ol>${liens(s)}</details>`).join('')}`; c.scrollTop = 0; }
    c.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { A.va(+b.dataset.k); if (vue === 'tout') p.querySelector('[data-v=ici]').click(); }); }
  return { maj, ferme: () => ouvre(false) };
}
}
