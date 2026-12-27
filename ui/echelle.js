// Échelle de l'interface : pensée pour une fenêtre de 1707 x 801. Sur un ordinateur plus petit, tout est réduit d'autant (0,8 au plus bas)
// au lieu de se tasser. Téléphones, tablettes et grands écrans : rien ne change. Le zoom du navigateur garde son effet, il s'ajoute.
// Le reste du code ne voit que la fenêtre « agrandie » : tailles, souris et rectangles sont convertis ici, et nulle part ailleurs.
(() => {
  const R = document.documentElement, W = window, lu = (o, k) => Object.getOwnPropertyDescriptor(o, k)?.get;
  const iw = lu(W, 'innerWidth'), ih = lu(W, 'innerHeight'), dp = lu(W, 'devicePixelRatio'), cx = lu(MouseEvent.prototype, 'clientX'), cy = lu(MouseEvent.prototype, 'clientY'), rect = Element.prototype.getBoundingClientRect;
  if (!iw || !ih || !dp || !cx || !cy) return;
  let Z = 1; const LARG = [1399, 1240, 1239, 1180, 1080];
  // zoom CSS normalisé (rectangles à l'échelle de la fenêtre, offsetWidth à celle de l'élément) : sinon on ne touche à rien
  const sait = (() => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;width:100px;height:10px'; R.style.zoom = .8; R.append(d); const ok = Math.abs(rect.call(d).width - 80) < .5 && d.offsetWidth === 100; d.remove(); R.style.zoom = ''; return ok; })();
  const calcule = () => { const w = iw.call(W), h = ih.call(W), nav = W.outerWidth > 300 ? Math.min(3, Math.max(.25, W.outerWidth / w)) : 1, w1 = w * nav, h1 = h * nav; // fenêtre telle qu'elle serait à 100 %
    let z = 1; if (sait && matchMedia('(hover:hover) and (pointer:fine)').matches && w1 >= 900 && h1 >= 480) { z = Math.max(.8, Math.min(1, w1 / 1707, h1 / 801)); if (z > .93) z = 1; }
    if (z !== Z) { Z = z; R.style.zoom = z === 1 ? '' : z; R.style.setProperty('--Z', z); }
    for (const l of LARG) R.classList.toggle('w' + l, w / Z <= l); };
  Object.defineProperty(W, 'innerWidth', { configurable: true, get: () => Math.round(iw.call(W) / Z) }); Object.defineProperty(W, 'innerHeight', { configurable: true, get: () => Math.round(ih.call(W) / Z) }); Object.defineProperty(W, 'devicePixelRatio', { configurable: true, get: () => dp.call(W) * Z });
  Object.defineProperty(MouseEvent.prototype, 'clientX', { configurable: true, get() { return cx.call(this) / Z; } }); Object.defineProperty(MouseEvent.prototype, 'clientY', { configurable: true, get() { return cy.call(this) / Z; } });
  Element.prototype.getBoundingClientRect = function () { const r = rect.call(this); return Z === 1 ? r : new DOMRect(r.x / Z, r.y / Z, r.width / Z, r.height / Z); };
  const sous = Document.prototype.elementFromPoint; Document.prototype.elementFromPoint = function (x, y) { return sous.call(this, x * Z, y * Z); };
  calcule(); W.addEventListener('resize', calcule, true); document.addEventListener('visibilitychange', () => { const a = Z; calcule(); if (a !== Z) W.dispatchEvent(new Event('resize')); });
  W.__ech = () => Z;
})();
