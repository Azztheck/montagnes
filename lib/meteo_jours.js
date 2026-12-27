// Tableau des jours de l'onglet Météo, commun à toutes les voies : critères, niveaux (0 bon, 1 limite, 2 non), choix de la date de la course.
// Repères publiés : vent au-dessus d'environ 50 km/h = haut de la montagne dangereux, neige fraîche, visibilité, pluie dans le Grand Couloir (guide UIAGM) ; Cervin : rocher sec (BMC).
// Il n'existe pas de barème officiel des guides : les autres seuils sont choisis pour cet outil, du côté prudent.
export const ROCHER = window.MASSIF === 'cervin' && window.SAISON === 'ete', AVANT = ROCHER ? [3, 10] : [10, 30], NEIGE = ROCHER ? [0.5, 3] : [1, 5];
const n2 = (x, [a, b]) => x > b ? 2 : x > a ? 1 : 0;
export const niveaux = (j, av) => ({ vent: n2(j.vent, [30, 45]), neige: n2(j.neige, NEIGE), avant: n2(j.avant, AVANT), gel: n2(j.iso ?? 0, [4000, 4700]), orage: j.orage >= .5 ? 2 : j.orage > 0 ? 1 : 0, ciel: j.nuages > 70 ? 1 : 0, froid: j.froid < -40 ? 1 : 0, av: av >= 4 ? 2 : av === 3 ? 1 : 0 });
export const note = (j, av) => Math.max(...Object.values(niveaux(j, av)));
// altitude de l'isotherme 0 °C à l'heure i ; 0 si tout est sous zéro dès le niveau le plus bas
export function iso0(h, i, NV) { const z = l => h[`geopotential_height_${l}hPa`]?.[i], t = l => h[`temperature_${l}hPa`]?.[i]; for (let k = NV.length - 1; k >= 0; k--) { const T = t(NV[k]); if (T == null) return null; if (T > 0) { const a = NV[k], b = NV[k + 1]; return b ? z(a) + (z(b) - z(a)) * T / (T - t(b)) : z(a); } } return 0; }
const jj = (d, n) => { const x = new Date(d + 'T12:00'); x.setDate(x.getDate() + n); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
const F = (d, o) => new Date(d + 'T12:00').toLocaleDateString('fr-FR', o), court = d => F(d, { weekday: 'short', day: 'numeric' }), jm = d => F(d, { weekday: 'short', day: 'numeric', month: 'short' });
const MOT = ['Bon', 'Limite', 'Non'], r = Math.round;
export const sommet = G => G.E.at(-1).m?.j ?? 0;
// suites de jours bons : [[premier, dernier], ...] ; la veille et le lendemain ne doivent pas être « Non »
export function creneaux(J) { const L = []; J.forEach((j, k) => { if (!k || j.note || J[k - 1].note === 2 || (J[k + 1]?.note ?? 2) === 2) return; const d = L.at(-1); if (d && d[1] === k - 1) d[1] = k; else L.push([k, k]); }); return L; }
export const dit = (J, [a, b]) => a === b ? jm(J[a].date) : `${court(J[a].date)} au ${jm(J[b].date)}`;
export function tableau(J, G, sel, demo) {
  const C = creneaux(J), date = G?.K.date, n = G ? G.jours.length : 1, k0 = J.findIndex(j => j.date === date), ks = G ? sommet(G) : 0, cm = x => x > 0 && x < 1 ? '<1' : r(x), nb = C.length;
  const td = (l, t, c = '') => `<td class="v${l}${c}">${t}</td>`;
  return `${demo ? '<div class="demo"><b>Simulation</b> Données inventées pour tester. <button data-reel>Vraie météo</button></div>' : ''}
  <div class="tetej"><b class="${nb ? 'ok' : ''}">${nb ? `${nb} créneau${nb > 1 ? 'x' : ''} : ${C.map(c => dit(J, c)).join(', ')}` : `Aucun créneau d'ici le ${F(J.at(-1).date, { day: 'numeric', month: 'long' })}`}</b>
  <span>${k0 >= 0 ? `Départ ${jm(date)}${n > 1 ? `, sommet ${jm(jj(date, ks))}` : ''}` : date ? `Départ ${jm(date)}, au-delà des prévisions` : 'Toucher le jour du sommet'}</span><label>Autre date<input type="date" id="md" value="${date || ''}" aria-label="Autre date de départ"></label></div>
  <table class="bons"><thead><tr><th>Jour</th><th></th><th>Vent<small>km/h</small></th><th>Neige<small>cm</small></th><th>Avant<small>cm, 3 j</small></th><th>0 °C<small>la nuit</small></th><th>Orage</th><th>Nuages</th><th class="opt">Ressenti</th><th>Aval.</th></tr></thead><tbody>${J.map((j, k) => { const v = niveaux(j, j.av || 0), i = k0 < 0 ? -1 : k - k0, dans = i >= 0 && i < n;
    return `<tr data-k="${k}" tabindex="0" class="${k === sel ? 'sel' : ''}${dans ? ' dans' : ''}${C.some(([a, b]) => k >= a && k <= b) ? ' cr' : ''}"><th>${court(j.date)}${dans ? `<small>${i === ks ? 'Sommet' : 'J' + (i + 1)}</small>` : ''}</th><td><i class="n${j.note}">${MOT[j.note]}</i></td>${td(v.vent, r(j.vent))}${td(v.neige, cm(j.neige))}${td(v.avant, cm(j.avant))}${td(v.gel, j.iso ? r(j.iso / 100) * 100 : j.iso === 0 ? '<1500' : '')}${td(v.orage, j.orage >= .5 ? 'oui' : j.orage > 0 ? 'possible' : 'non')}${td(v.ciel, r(j.nuages) + ' %')}${td(v.froid, r(j.froid) + '°', ' opt')}${td(v.av, j.av || '·')}</tr>`; }).join('')}</tbody></table>`;
}
// clic sur un jour = jour du sommet ; le départ s'en déduit (jamais avant aujourd'hui). Rend l'indice du jour du sommet
export const depart = (J, G, k) => { const d = Math.max(0, k - sommet(G)); return [J[d].date, Math.min(J.length - 1, d + sommet(G))]; };
export const rang = (J, G) => { const d = J.findIndex(j => j.date === G?.K.date); return d < 0 ? null : Math.min(J.length - 1, d + sommet(G)); };
// ---------- simulation : ?demo=1. Deux semaines d'été inventées, trois créneaux ----------
export const DEMO = new URLSearchParams(location.search).has('demo');
export function demo(M) {
  //          vent au sommet, neige/jour, nuages, 0 °C, orage (0 non, 1 un modèle, 2 tous)
  const S = [[60, 6, 90, 3300, 0], [48, 2, 75, 3300, 0], [34, 0, 40, 3500, 0], [28, 0, 25, 3500, 0], [18, 0, 10, 3600, 0], [15, 0, 10, 3700, 0], [35, 0, 45, 3900, 1], [55, 4, 90, 3800, 2], [32, .4, 50, 3500, 0], [20, 0, 15, 3500, 0], [33, 0, 35, 3700, 0], [50, 1, 80, 3900, 1], [34, 0, 45, 3700, 0], [22, 0, 20, 3700, 0], [16, 0, 10, 3800, 0], [31, 0, 40, 4200, 0], [40, .5, 60, 4100, 1]];
  const a = new Date().getFullYear() + (new Date().getMonth() > 6 ? 1 : 0), Z = { 850: 1520, 700: 3130, 600: 4400, 500: 5850 };
  return Object.values(M).map((m, q) => { const h = { time: [], snowfall: [], cloud_cover: [], weather_code: [] }, p = (k, x) => (h[k] ||= []).push(x);
    S.forEach(([v, ne, nu, iso, or], d) => { for (let t = 0; t < 24; t++) { h.time.push(`${a}-07-${String(d + 7).padStart(2, '0')}T${String(t).padStart(2, '0')}:00`); const w = v * (.82 + .16 * Math.sin((t - 4) / 24 * 6.28)) * (1 + (q - 1.5) * .05);
      h.snowfall.push(ne / 24); h.cloud_cover.push(Math.min(100, nu + 4 * q)); h.weather_code.push(t > 13 && t < 18 && (or === 2 || or === 1 && !q) ? 95 : nu > 60 ? 73 : 1);
      for (const l in Z) { p(`geopotential_height_${l}hPa`, Z[l]); p(`temperature_${l}hPa`, (iso - Z[l]) * .0065 + (t > 10 && t < 19 ? 2 : 0)); p(`wind_speed_${l}hPa`, w * { 850: .3, 700: .6, 600: .85, 500: 1.12 }[l]); p(`wind_direction_${l}hPa`, 285 + 6 * q); } } }); return { m, h }; });
}
