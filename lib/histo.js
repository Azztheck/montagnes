// « Les autres années » : la même période depuis 2021, jour par jour (m/<massif>/histo.json, tenu à jour par robot/histo.py)
import { topoDe } from 'fiche_topo';
const J1 = 864e5, UT = s => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)), iso = t => new Date(t).toISOString().slice(0, 10), dit = (t, o) => new Date(t).toLocaleDateString('fr-FR', { timeZone: 'UTC', ...o }), r = Math.round, moy = l => l.reduce((a, b) => a + b, 0) / l.length;
const MOT = ['Bon', 'Limite', 'Non'], CO = ['n0', 'n1', 'n2']; let H = null, choix = null;
export async function autres(c) {
  if (!H) { try { const x = await fetch(window.MB + 'histo.json', { cache: 'no-cache' }); if (!x.ok) throw 0; const d = await x.json(); H = { t0: UT(d.debut), j: d.j }; } catch { c.innerHTML = ''; return; } }
  const { t0, j } = H, fin = t0 + (j.length - 1) * J1, de = t => j[r((t - t0) / J1)] || null, A1 = +iso(fin).slice(0, 4);
  // même règle que les prévisions, sans les nuages ni l'indice avalanche, qu'on n'a pas pour le passé
  const note = t => { const x = de(t); if (!x) return -1; const av = [1, 2, 3].reduce((s, k) => s + (de(t - k * J1)?.[2] || 0), 0); return x[0] > 45 || x[2] > 5 || av > 30 ? 2 : x[0] > 30 || x[2] > 1 || av > 10 ? 1 : 0; };
  if (!choix) choix = iso(fin);
  const an = (y, md) => { let t = UT(`${y}-${md}`); return t; }, T = topoDe();
  // part de jours bons par semaine de l'année, toutes années confondues
  const S = Array.from({ length: 52 }, () => [0, 0]); for (let t = t0 + 3 * J1; t <= fin; t += J1) { const n = note(t); if (n < 0) continue; const w = Math.min(51, Math.floor((t - Date.UTC(new Date(t).getUTCFullYear(), 0, 1)) / J1 / 7)); S[w][1]++; if (!n) S[w][0]++; }
  function page() {
    const md = choix.slice(5) === '02-29' ? '02-28' : choix.slice(5), L = [];
    for (let y = A1; y >= 2021; y--) { const c0 = an(y, md), w = []; for (let k = -7; k <= 7; k++) w.push(c0 + k * J1); const ok = w.filter(de); if (ok.length < 4) continue; const b = []; for (let k = 1; k <= 30; k++) { const x = de(c0 - k * J1); if (x) b.push(x); }
      L.push({ y, c0, w, n: ok.length, bons: ok.filter(t => note(t) === 0).length, vent: moy(ok.map(t => de(t)[0])), froid: Math.min(...ok.map(t => de(t)[1])), neige: b.length > 27 ? b.reduce((s, x) => s + x[2], 0) : null, iso: b.length > 27 ? moy(b.map(x => x[3])) : null }); }
    // l'année passée qui ressemble le plus à la dernière connue : neige et isotherme des 30 jours d'avant
    const R = L[0], O = L.slice(1).filter(x => x.neige !== null); let pro = null;
    if (R?.neige != null && O.length) { const d = x => Math.abs(x.neige - R.neige) / 40 + Math.abs(x.iso - R.iso) / 400; pro = O.reduce((a, x) => d(x) < d(a) ? x : a); }
    const M = O.length ? moy(O.map(x => x.neige)) : 0, cm = x => x === null ? '–' : `${r(x)} cm`, w0 = Math.min(51, Math.floor((an(2023, md) - Date.UTC(2023, 0, 1)) / J1 / 7));
    const sorties = x => T ? `<a href="https://www.camptocamp.org/outings?r=${T.r[0]}&date=${iso(x.w[0])},${iso(x.w[14])}" target="_blank" rel="noopener">Sorties</a>` : '';
    c.innerHTML = `<h2>Les autres années à la même date</h2><p>Pour deviner l'état de la voie sans caméra : la neige tombée et le gel des 30 jours d'avant, comparés aux années passées.</p>
      <div class="hdate"><label for="hj">Date</label><input id="hj" class="champ" type="date" value="${choix}"><button data-d="${iso(fin)}">Maintenant</button><button data-d="${A1}-07-15">15 juillet</button><button data-d="${A1}-08-15">15 août</button></div>
      ${pro ? `<div class="creneau"><b>${R.y} ressemble le plus à ${pro.y}</b><span>Neige des 30 jours d'avant : ${cm(R.neige)} en ${R.y}, ${cm(pro.neige)} en ${pro.y}, ${cm(M)} en moyenne les autres années. Isotherme 0° : ${r(R.iso / 50) * 50} m contre ${r(pro.iso / 50) * 50} m.</span></div>` : ''}
      <div class="defile"><table class="etages hist"><tr><th>Année</th><th>Jours bons</th><th>Du ${dit(an(2023, md) - 7 * J1, { day: 'numeric', month: 'short' })} au ${dit(an(2023, md) + 7 * J1, { day: 'numeric', month: 'short' })}</th><th>Vent max</th><th>Neige avant</th><th>Isotherme 0°</th>${T ? '<th></th>' : ''}</tr>
      ${L.map(x => `<tr${x === pro ? ' class="pro"' : ''}><th>${x.y}</th><td><b>${x.bons}</b> sur ${x.n}</td><td><div class="bande15">${x.w.map(t => { const n = note(t); return n < 0 ? '<span></span>' : `<button data-t="${t}" class="${CO[n]}" aria-label="${dit(t, { day: 'numeric', month: 'long', year: 'numeric' })} : ${MOT[n]}"></button>`; }).join('')}</div></td><td>${r(x.vent)} km/h</td><td>${cm(x.neige)}</td><td>${x.iso === null ? '–' : r(x.iso / 50) * 50 + ' m'}</td>${T ? `<td>${sorties(x)}</td>` : ''}</tr>`).join('')}</table></div>
      <p class="lecture" id="hlu" aria-live="polite">Touche un carré pour voir le jour</p>
      <h3>Semaine par semaine</h3><p>Part de jours bons au sommet, de 2021 à ${A1}. Touche une semaine pour la comparer.</p><div class="an52">${S.map(([b, n], k) => `<button data-w="${k}" aria-pressed="${k === w0}" aria-label="Semaine du ${dit(Date.UTC(2023, 0, 1 + k * 7), { day: 'numeric', month: 'long' })} : ${n ? r(b / n * 100) : 0} % de jours bons"><i style="height:${n ? Math.max(2, b / n * 100) : 0}%"></i></button>`).join('')}</div><div class="mois12">${'JFMAMJJASOND'.split('').map(x => `<span>${x}</span>`).join('')}</div><p class="lecture">Semaine du ${dit(Date.UTC(2023, 0, 1 + w0 * 7), { day: 'numeric', month: 'long' })} : <b>${r(S[w0][0] / S[w0][1] * 100)} %</b> de jours bons</p>
      <p class="src">Vert : bon, jaune : limite, violet : non, avec les mêmes seuils de vent et de neige que les prévisions, sans les nuages ni le risque d'avalanche. Vent max et isotherme : moyennes. Ce sont des calculs de modèles, pas des mesures sur place : ils disent la tendance, pas l'état exact des cordes ou de la glace. Pour ça, lire les sorties. Données du ${dit(t0, { day: 'numeric', month: 'long', year: 'numeric' })} au ${dit(fin, { day: 'numeric', month: 'long', year: 'numeric' })}, <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> (vent et gel : GFS, neige : réanalyse).</p>`;
    const va = d => { choix = d; page(); }; c.querySelector('#hj').onchange = e => e.target.value && va(e.target.value); c.querySelectorAll('[data-d]').forEach(b => b.onclick = () => va(b.dataset.d)); c.querySelectorAll('[data-w]').forEach(b => b.onclick = () => va(iso(Date.UTC(A1, 0, 4 + b.dataset.w * 7))));
    c.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const t = +b.dataset.t, x = de(t); c.querySelectorAll('.bande15 .vu').forEach(q => q.classList.remove('vu')); b.classList.add('vu'); c.querySelector('#hlu').textContent = `${dit(t, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} : ${MOT[note(t)].toLowerCase()}, vent ${x[0]} km/h, ${x[1]}°, ${String(x[2]).replace('.', ',')} cm de neige, isotherme 0° à ${x[3]} m`; });
  }
  page();
}
