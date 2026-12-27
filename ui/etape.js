// Fiche d'une étape : de ce point au suivant. Contenu : lib/detail.js (sources par étape), cordee.js (encordement, matériel), passages.js (dangers), technique.js (repli, comptes rendus)
import { DET, SD } from 'detail';
import { mesure, metres, km, topoDe } from 'fiche_topo';
import { corde } from 'v/cordee';
const li = l => `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`, m = x => Math.round(x).toLocaleString('fr-FR') + ' m';
export const coul = d => d < 25 ? '#4b7f61' : d < 40 ? '#a87508' : d < 50 ? '#c15312' : '#a51f44';
// chiffres d'une étape, calculés une fois. Sommet : altitude officielle si on l'a, le relief donne 1 à 2 m de moins
export function chiffres(A) { return A.P.map((p, i) => { const q = A.P[i + 1]; if (!q) return { z: +(topoDe().de.match(/, (\d{4}) m/)?.[1] || p.pos.y) }; const x = mesure(A.PTS, A.pas, p.s, q.s), l = A.pentes.slice(p.s / A.pas | 0, Math.max((p.s / A.pas | 0) + 1, q.s / A.pas | 0)).sort((a, b) => a - b), d = DET[p.id] || {};
  return { ...x, z: p.pos.y, z2: q.pos.y, deg: Math.round(l[l.length >> 1]), max: Math.round(l[l.length * .95 | 0]), cot: d.cot, monte: x.up >= x.bas }; }); }
export const denivele = c => c.monte ? '+' + m(c.up) : '−' + m(c.bas);
const lien = ([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`;
export function etape(c, i, A, CH, O = {}) {
  const p = A.P[i], q = A.P[i + 1], x = CH[i], d = DET[p.id] || {}, T = A.TECH[p.id], R = corde.tron(p.id), ete = window.SAISON === 'ete', saison = ete && p.ete ? p.ete : p.hiver, so = A.soleilA(i), vids = A.mem('videos', {})[p.id] || [];
  const faits = [d.cot && [d.cot, 'cotation' + (d.cotn ? `, ${d.cotn}` : '')], d.pt && [d.pt, 'pente annoncée'], q && [x.up >= 5 && x.bas >= 20 ? `+${m(x.up)}, −${m(x.bas)}` : denivele(x), 'dénivelé'], q && [km(x.l), 'longueur'], q && [`${x.deg}°`, 'pente médiane'], q && [`${x.max}°`, 'pente max'], d.t && [d.t[0].toUpperCase() + d.t.slice(1), 'temps']].filter(Boolean);
  const D = ['Crevasses', 'Chutes de pierres', 'Corniches', 'Plaques à vent'], NIV = { Non: 0, Possible: 1, Oui: 2 };
  const N = A.P.length, dang = R ? D.map((n, k) => [n, NIV[R.d[k]]]).filter(x => x[1]).sort((a, b) => b[1] - a[1]) : [];
  c.innerHTML = `<div class="tt"><h2 class="gt"><i class="no${p.danger === 3 ? ' dg' : ''}">${i + 1}</i>${p.nom}</h2><div class="pn"><button data-i="${i - 1}" aria-label="Étape précédente"${i ? '' : ' disabled'}>‹</button><button data-i="${i + 1}" aria-label="Étape suivante"${i < N - 1 ? '' : ' disabled'}>›</button></div></div><p class="al">${q ? `De ${m(x.z)} à ${m(x.z2)}, jusqu'à : ${q.nom}` : m(x.z)}</p>
    <dl class="faits">${faits.map(([v, n]) => `<div${v.length > 14 ? ' class="lg"' : ''}><dt>${v}</dt><dd>${n}</dd></div>`).join('')}</dl>
    ${O.heures?.length ? `<p class="hprev"><b>Heure prévue</b>${O.heures.map(h => `<span>${h}</span>`).join('')}</p>` : ''}${dang.length ? `<p class="puces">${dang.map(([n, k]) => `<span class="g${k}">${n}${k === 1 ? ' possibles' : ''}</span>`).join('')}</p>` : ''}
    <button data-f="plein" class="bplein" aria-expanded="${!!O.plein}">${O.plein ? 'Réduire la fiche' : 'Fiche complète'}</button>${O.plein ? '<div class="suite">' : '<div class="suite" hidden>'}
    <h3>Itinéraire</h3><p>${d.it || p.texte}</p>${d.eq ? `<h3>Équipement en place</h3>${li(d.eq)}` : ''}
    ${R ? `<h3>Encordement et assurage</h3><p class="fort">${R.nom}</p><p>${R.quoi}</p>${R.schema}${(l => l.length ? li(l) : '')((d.as || R.as || []).filter(x => !/^Encordement glacier(, 18 m( à deux)?|, corde tendue)?$/.test(x)))}<dl class="mat"><div><dt>Crampons</dt><dd>${R.cr}</dd></div><div><dt>Piolet</dt><dd>${R.pi}</dd></div><div><dt>À portée de main</dt><dd>${T.main.join(', ')}</dd></div></dl>` : d.as ? `<h3>Encordement et assurage</h3>${li(d.as)}` : ''}
    <h3>Dangers ${ete && p.ete ? "en été" : window.SAISON === 'printemps' ? 'au printemps' : 'en hiver'}</h3>${R ? `<dl class="dg">${D.map((n, k) => `<div class="g${NIV[R.d[k]]}"><dt>${n}</dt><dd>${R.d[k].toLowerCase()}</dd></div>`).join('')}</dl>` : ''}${li(saison)}
    ${p.stop ? `<div class="stop"><h3>Critères de demi-tour</h3><p>${p.stop}</p></div>` : ''}
    ${d.de || R?.de ? `<h3>${q ? 'Descente' : 'Descente depuis le sommet'}</h3><p>${d.de || R.de}</p>` : ''}<h3>Repli</h3><p>${T.sortie}</p>${R?.x ? `<h3>En cas d'incident</h3><p>${R.x}</p>` : ''}
    <h3>Ensoleillement</h3><p>${so ? `De ${so[0]} à ${so[1]} ${A.CONF.date}, à 30 min près.` : `Aucun soleil direct ${A.CONF.date}.`}</p>
    ${A.blocAcc(p.id).replace(/h2>/g, 'h3>')}${T.vecu.length ? `<h3>Comptes rendus et informations datées</h3><ul>${T.vecu.map(([t, k]) => `<li>${t} ${lien(A.SRCT[k])}</li>`).join('')}</ul>` : ''}
    <h3>Vos vidéos</h3>${vids.map((u, k) => `<div class="vid"><a href="${A.esc(u)}" target="_blank" rel="noopener">${A.esc(u.replace(/^https?:\/\/(www\.)?/, ''))}</a><button data-r="${k}" aria-label="Retirer">✕</button></div>`).join('')}<div class="ajout"><input class="champ" id="lien" placeholder="Lien YouTube" aria-label="Lien vidéo"><button id="ajv">Ajouter</button></div>
    <p class="src">${d.s ? `Itinéraire, équipement et descente : ${d.s.map(k => lien(SD[k])).join(', ')}. ` : ''}${R?.s.length ? `Encordement : ${R.s.map(lien).join(', ')}. ` : ''}${R ? 'Niveaux de danger : notre évaluation du terrain, à confirmer selon les conditions du jour. ' : ''}Dénivelé, longueur et pente : mesurés sur le relief 3D, pour la paroi autour du tracé.</p></div>`;
  const sauve = l => { const o = A.mem('videos', {}); o[p.id] = l; A.garde('videos', o); const y = c.scrollTop; etape(c, i, A, CH, O); c.scrollTop = y; };
  const aj = () => { const u = c.querySelector('#lien').value.trim(); if (/^https?:\/\//.test(u)) sauve([...vids, u]); else c.querySelector('#lien').placeholder = 'Le lien doit commencer par https://'; };
  c.querySelector('#ajv').onclick = aj; c.querySelector('#lien').onkeydown = e => { if (e.key === 'Enter') aj(); }; c.querySelectorAll('[data-r]').forEach(b => b.onclick = () => sauve(vids.filter((_, k) => k !== +b.dataset.r)));
}
export { metres, km };
