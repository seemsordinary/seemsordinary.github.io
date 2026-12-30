// Um objeto aberto por vez: o que está sob o cursor ou com foco; no toque, o mais perto do meio da tela.
(() => {
const as = [...document.querySelectorAll('.prat a')]; if (!as.length) return;
const abre = a => as.forEach(x => x.classList.toggle('aberto', x === a));
as.forEach(a => { a.addEventListener('pointerenter', e => e.pointerType === 'mouse' && abre(a)); a.addEventListener('focus', () => abre(a)); });
if (matchMedia('(hover: none)').matches && as.length > 1) {
  const meio = () => { const c = innerHeight / 2; abre(as.reduce((m, a) => { const d = x => { const r = x.querySelector('svg').getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - c); }; return d(a) < d(m) ? a : m; })); };
  let v = 0; addEventListener('scroll', () => { if (!v) v = requestAnimationFrame(() => { v = 0; meio(); }); }, { passive: true }); setTimeout(meio, 900);
} else setTimeout(() => abre(as[0]), 900);
})();
