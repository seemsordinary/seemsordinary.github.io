// Corte os cabos. A queda é calculada (queda livre, disparo a 1.200 pés/min, freada em distância permitida pela norma), não gravada.
(() => {
const NS = 'http://www.w3.org/2000/svg', $ = s => document.querySelector(s), calmo = matchMedia('(prefers-reduced-motion: reduce)');
const el = (tag, at = {}, pai) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; };
const V = $('#poco');
el('style', {}, V).textContent = '#poco .cabo{cursor:pointer;outline:none}#poco .cabo .aceso{opacity:0;transition:opacity .15s}#poco .cabo:focus-visible .aceso{opacity:1}@media(hover:hover){#poco .cabo:hover .aceso{opacity:1}}#poco .cabo.partido{cursor:default;pointer-events:none}#poco .cabo.partido .aceso{opacity:0!important}';
const D = el('defs', {}, V);
const grad = (id, a, b, h) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1 }, D); el('stop', { offset: 0, 'stop-color': a }, g); el('stop', { offset: 1, 'stop-color': b }, g); };
grad('gSala', '#33473c', '#26362e'); grad('gCab', '#eda063', '#b9683a'); grad('gTam', '#70887a', '#3c5044');
const TW = ['tw0', 'twA', 'twB', 'twC', 'twD'].map(id => { const p = el('pattern', { id, width: 20, height: 11, patternUnits: 'userSpaceOnUse' }, D); el('path', { d: 'M-4 13.2L24 -2.2M-4 24.2L24 8.8M-4 2.2L24 -13.2', stroke: '#7f7c68', 'stroke-width': 3.2 }, p); return p; }), torce = (i, y) => TW[i].setAttribute('patternTransform', `translate(0 ${(y % 11).toFixed(2)})`);
const clip = (id, y, h) => el('rect', { x: 0, y, width: 800, height: h, rx: 14 }, el('clipPath', { id }, D)); clip('cAlto', 0, 206); clip('cPoco', 220, 540);
const alto = el('g', { 'clip-path': 'url(#cAlto)' }, V), poco = el('g', { 'clip-path': 'url(#cPoco)' }, V);
const R = (p, x, y, w, h, f, r = 0, ex = {}) => el('rect', { x, y, width: w, height: h, fill: f, rx: r, ...ex }, p);
const P = (p, d, s, w, ex = {}) => el('path', { d, stroke: s, 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...ex }, p);
const T = (p, x, y, t, a = 'middle') => { const e = el('text', { x, y, 'text-anchor': a }, p); e.textContent = t; return e; };
const ACO = '#c9c2a6', TORCE = 'url(#tw0)', COBRE = '#e08a4c', XS = [222, 282, 342, 402, 462, 522], X7 = 660, XV = 740, TETO = 486, CHAO = 690, M = 88;
// metros: andar 3,6; cabine no 12º; fundo 39,6 m abaixo
const ANDAR = 3.6, FUNDO = ANDAR * 11, DISPARO = 6.1, FREIO = 7.1, G = 9.81, PES = 3.281;

// alto do poço: velocímetro, tambor e roda
R(alto, 0, 0, 800, 206, 'url(#gSala)'); R(alto, 0, 188, 800, 18, '#18231e');
const cx = 100, cy = 100, ang = v => -120 + 240 * Math.min(v, 9.6) / 9.15, pt = (g, r) => [cx + r * Math.sin(g * Math.PI / 180), cy - r * Math.cos(g * Math.PI / 180)];
el('circle', { cx, cy, r: 76, fill: '#141d19' }, alto); el('circle', { cx, cy, r: 67, fill: '#f0dfb5' }, alto);
const arco = (a, b, r, c, w) => { const [x, y] = pt(a, r), [u, z] = pt(b, r); P(alto, `M${x} ${y}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${u} ${z}`, c, w, { 'stroke-linecap': 'butt' }); };
arco(-120, ang(DISPARO), 54, '#4a3322', 4); arco(ang(DISPARO), 120, 54, '#c4402a', 13);
const agulha = P(alto, `M${cx} ${cy + 12}V${cy - 47}`, '#1c2a23', 5); el('circle', { cx, cy, r: 9, fill: '#1c2a23' }, alto);
R(alto, 196, 44, 352, 92, '#141d19', 10); R(alto, 204, 52, 336, 76, 'url(#gTam)', 8); R(alto, 176, 78, 24, 24, '#d9cba4', 4); R(alto, 544, 78, 24, 24, '#d9cba4', 4);
T(alto, 692, 34, 'Speed wheel');
const roda = el('g', {}, alto); el('circle', { r: 46, fill: '#141d19' }, roda); el('circle', { r: 40, fill: 'none', stroke: ACO, 'stroke-width': 9 }, roda);
for (let i = 0; i < 3; i++) P(roda, 'M0 0V-36', ACO, 7, { transform: `rotate(${i * 120})` }); el('circle', { r: 9, fill: COBRE }, roda);

// poço: o fundo anda com o prédio
R(poco, 0, 220, 800, 540, '#141d19');
const andares = el('g', {}, poco), LA = ANDAR * M, pisos = [];
for (let i = 0; i < 4; i++) { const g = el('g', {}, andares); R(g, 80, 0, 704, 20, '#2b3d34'); R(g, 250, 92, 250, LA - 92, '#22312a', 4); P(g, `M375 92V${LA}`, '#141d19', 4); R(g, 0, 0, 78, 20, '#2b3d34'); const t = T(g, 38, 190, ''); pisos.push([g, t]); }
const fundo = el('g', {}, poco); R(fundo, 0, 0, 800, 400, '#3b4a42'); R(fundo, 0, 0, 800, 10, '#566a5e'); R(fundo, 345, -50, 54, 52, '#8a9388', 5); R(fundo, 357, -74, 30, 28, '#c9c2a6', 4);
for (const x of [126, 598]) { R(poco, x, 220, 20, 540, '#8f9a8e'); R(poco, x + 7, 220, 5, 540, '#d3d5c2'); }

// um cabo: corpo, torção e o realce
function cabo(x, w, nome) {
  const g = el('g', { class: 'cabo', role: 'button', tabindex: 0, 'aria-label': nome }, V);
  const faz = (pai, aceso) => ({ c: P(pai, '', ACO, w, { 'stroke-linecap': 'butt' }), t: P(pai, '', TORCE, w, { 'stroke-linecap': 'butt' }) });
  const a = el('g', { 'clip-path': 'url(#cAlto)' }, g), b = el('g', { 'clip-path': 'url(#cPoco)' }, g);
  const aceso = el('g', { class: 'aceso', stroke: COBRE, 'stroke-width': w + 5 }, g); P(aceso, `M${x} 220V${TETO}`, COBRE, w + 7, { opacity: .85 }); P(aceso, `M${x - 22} 372l44 -22`, '#fff6e4', 5);
  const k = { g, x, w, alto: faz(a), cima: faz(b), baixo: faz(b), partido: false, c: 0, y0: 0 };
  R(g, x - 29, 140, 58, TETO - 140, 'transparent'); return k;
}
const seis = XS.map((x, i) => cabo(x, 15, `Cut cable ${i + 1} of the six that hold the car`)), longe = el('g', {}, V);
const volta = [P(el('g', { 'clip-path': 'url(#cAlto)' }, longe), '', ACO, 9), P(el('g', { 'clip-path': 'url(#cPoco)' }, longe), '', ACO, 9)], voltaT = volta.map((v, i) => P(v.parentNode, '', `url(#${['twC', 'twD'][i]})`, 9, { 'stroke-linecap': 'butt' }));
const sete = cabo(X7, 9, 'Cut the seventh cable, the one that checks the speed');
const garraRoda = [el('g', {}, alto), el('g', {}, alto)]; R(garraRoda[0], -30, 150, 24, 26, COBRE, 4); R(garraRoda[1], 6, 150, 24, 26, COBRE, 4);

// cabine, alavanca e garras
const cab = el('g', { 'clip-path': 'url(#cPoco)' }, V), car = el('g', {}, cab);
R(car, 152, TETO, 440, CHAO - TETO, 'url(#gCab)', 8); R(car, 172, TETO + 24, 400, CHAO - TETO - 44, '#eedaae', 4);
P(car, `M372 ${TETO + 24}V${CHAO - 20}`, '#8a4a26', 5); P(car, `M192 ${TETO + 128}H352M392 ${TETO + 128}H552`, '#b98a58', 7);
for (const x of XS) { R(car, x - 13, TETO - 14, 26, 18, '#4d6558', 4); }
R(car, 140, CHAO, 464, 22, '#4d6558', 4);
const garras = [[126, -1], [126, 1], [598, -1], [598, 1]].map(([x, s]) => { const g = el('g', {}, car); R(g, s < 0 ? x - 18 : x + 20, CHAO - 4, 18, 48, '#c4402a', 4); return [g, s]; });
const alav = el('g', {}, car); R(alav, 0, -7, X7 - 560, 14, COBRE, 6); el('circle', { cx: X7 - 560, cy: 0, r: 11, fill: '#c98a4a' }, alav); P(car, `M560 ${TETO + 40}V${CHAO}`, '#4d6558', 9);
const poeira = Array.from({ length: 14 }, (_, i) => el('circle', { cx: 130 + i * 42, cy: 0, r: 16 + (i * 7) % 15, fill: '#8a9388', opacity: 0 }, cab));
const dica = el('g', { 'pointer-events': 'none' }, V); R(dica, 222, 256, 300, 54, '#1d2b25', 12, { opacity: .94 }); { const t = T(dica, 372, 293, 'Tap a cable'); t.style.fill = '#fff6e4'; }

let S, rodando = false, ult = 0, tempo = 0, poAt = 0;
const novo = () => ({ y: 0, v: 0, g: 0, modo: 'parado', disparou: false, intro: 0, alvo7: 0, bate: 0, rodaA: 0 });
const inteiros = () => seis.filter(k => !k.partido).length, pes = m => Math.round(m * PES);

// desenho: y = metros caídos; a câmera segue a cabine
function pinta(k, d, desl, parte) { for (const q of parte) { q.c.setAttribute('d', d); q.t.setAttribute('d', d); if (desl) q.t.setAttribute('stroke', `url(#${desl})`); } }
function desenha() {
  const px = S.y * M, sub = S.intro * M;              // sub: a viagem curta do começo
  const pos = S.y + S.intro, base = 560 - ((pos * M) % LA + LA) % LA, n0 = 12 - Math.floor(pos / ANDAR);
  pisos.forEach(([g, t], i) => { const n = n0 + 1 - i; g.setAttribute('transform', `translate(0 ${base + (i - 2) * LA + LA - 200})`); g.setAttribute('opacity', n < 1 ? 0 : 1); t.textContent = n; });
  const yf = CHAO + 74 + 22 + (FUNDO - S.y) * M; fundo.setAttribute('transform', `translate(0 ${Math.min(yf, 1400)})`);
  const treme = S.bate > 0 ? Math.sin(S.bate * 60) * 9 * S.bate : 0; car.setAttribute('transform', `translate(0 ${treme})`);
  for (const k of seis) {
    pinta(k, `M${k.x} 52V206`, 'twA', [k.alto]);
    if (!k.partido) { pinta(k, `M${k.x} 220V${TETO}`, 0, [k.cima]); pinta(k, '', 0, [k.baixo]); continue; }
    const c = k.c, h = 130 * (1 - c) + 46, b = 34 * c * (k.x < 372 ? -1 : 1);
    pinta(k, `M${k.x} ${TETO - 10}C${k.x} ${TETO - h * .6} ${k.x + b * .2} ${TETO - h} ${k.x + b} ${TETO - h + 26 * c}`, 0, [k.baixo]);
    const topo = 220 + 130 * (1 - .55 * c) - (S.y - k.y0) * M; pinta(k, topo > 222 ? `M${k.x} 220V${topo}` : '', 0, [k.cima]);
  }
  const lev = Math.min(1, Math.max(0, (S.y - S.g) / .35)), a7 = -24 * lev, yA = TETO + 40, r7 = X7 - 560, px7 = 560 + r7 * Math.cos(a7 * Math.PI / 180), py7 = yA + r7 * Math.sin(a7 * Math.PI / 180);
  alav.setAttribute('transform', `translate(560 ${yA}) rotate(${a7})`);
  garras.forEach(([g, s]) => g.setAttribute('transform', `translate(${s < 0 ? -9 * (1 - lev) : 9 * (1 - lev)} 0)`));
  const k = sete, corre = (S.g + S.intro) * M; torce(1, sub); torce(2, corre); torce(3, -corre); torce(4, -2 * corre);
  if (!k.partido) {
    pinta(k, `M${X7} 100V206`, 'twB', [k.alto]); pinta(k, `M${X7} 220V${py7}`, 0, [k.cima]); pinta(k, `M${px7} ${py7}L${X7} ${py7 + 30}V760`, 0, [k.baixo]);
    const da = `M${X7} 100A40 40 0 0 1 ${XV} 100V206`, db = `M${XV} 220V760`; [da, db].forEach((d, i) => { volta[i].setAttribute('d', d); voltaT[i].setAttribute('d', d); }); longe.setAttribute('opacity', 1);
  } else {
    const c = k.c; pinta(k, '', 0, [k.alto]); const topo = 350 - 300 * c; pinta(k, topo > 222 ? `M${X7} 220V${topo}` : '', 0, [k.cima]);
    pinta(k, `M${px7} ${py7}C${X7 + 4} ${py7 - 50 + 80 * c} ${X7 + 30 * c} ${350 + 190 * c} ${X7 + 26 * c} ${350 + 290 * c}`, 0, [k.baixo]); longe.setAttribute('opacity', 1 - c);
  }
  roda.setAttribute('transform', `translate(700 100) rotate(${(S.rodaA * M / 40) * 57.3})`);
  const ap = S.disparou ? 1 : 0; garraRoda[0].setAttribute('transform', `translate(${X7 - 10 + 11 * ap} 0)`); garraRoda[1].setAttribute('transform', `translate(${X7 + 10 - 11 * ap} 0)`);
  agulha.setAttribute('transform', `rotate(${ang(Math.abs(S.v || S.vi || 0))} ${cx} ${cy})`);
  poeira.forEach((p, i) => { const u = poAt; p.setAttribute('opacity', u > 0 ? .5 * u : 0); p.setAttribute('cy', 740 - (1 - u) * (70 + (i * 37) % 90)); });
}
let dito = '';
function diz(t, x) { if (dito !== t + x) { dito = t + x; $('#et').textContent = t; $('#ex').innerHTML = x; } }
const AP = '<a href="https://cdnc.ucr.edu/?a=d&amp;d=SPNP19450731.2.29">AP, 1945</a>';
function conta() {
  const n = inteiros(), nomes = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
  $('#d6').textContent = n ? `${nomes[n]} of six cables` : S.modo === 'freou' ? 'The jaws on the rails' : 'Nothing';
  $('#d7').textContent = sete.partido ? 'Nothing' : 'The seventh cable';
  $('#dq').textContent = S.y < .05 ? 'Nothing' : `About ${pes(S.y)} feet`;
}
function estado() {
  conta(); const n = inteiros();
  if (S.modo === 'freou') return diz('It stopped', sete.partido ? 'You cut the seventh, but too late to matter. It has already made the call, and the jaws are holding the rails.' : `None of the six is left. The car sped up until the wheel grabbed the seventh cable, and that pulled the jaws shut on the rails. Start again, and cut the seventh first.`);
  if (S.modo === 'fundo') return diz('Nothing stopped it', `The jaws are still under the car, and nothing is wrong with them. But with the seventh cable gone, nothing told them it was falling. That’s what the man from Otis said happened in 1945. (${AP})`);
  if (S.modo === 'cai') return diz('Falling', sete.partido ? 'The speed wheel isn’t turning.' : 'Watch the wheel at the top.');
  if (sete.partido) return diz('Nothing happened', 'That’s the problem. The car hangs there just as before, and it feels no different inside. Now cut the others.');
  if (n === 6) return diz('Cut any cable', 'Tap them in any order. Six hold the car up. The one on the right, a little thinner, doesn’t.');
  if (n === 1) return diz('One left, and it holds', 'By the numbers below, one of six should be enough for a full car standing still. Cut it, if you like.');
  diz('Still holding', 'The others take the weight. Keep going, or try the one on the right.');
}
function corta(k) {
  if (k.partido) return; k.partido = true; k.c = calmo.matches ? 1 : 0; k.y0 = S.y; k.g.classList.add('partido'); k.g.setAttribute('aria-disabled', 'true'); dica.setAttribute('opacity', 0);
  S.intro = 0; S.vi = 0; if (!inteiros() && S.modo === 'parado') { S.modo = 'cai'; tempo = 0; }
  if (calmo.matches) while (S.modo === 'cai') passo(.01);
  estado(); liga();
}
function passo(dt) { // física em metros e segundos
  if (S.modo !== 'cai') return;
  const lev = (S.y - S.g) / .35, morde = S.disparou && lev >= .999;
  S.v += (morde ? -FREIO : G) * dt; if (morde && S.v <= 0) { S.v = 0; S.modo = 'freou'; }
  const dy = S.v * dt; S.y += dy; tempo += dt;
  if (!S.disparou) { S.g = S.y; if (!sete.partido) { S.rodaA += dy; if (S.v >= DISPARO) S.disparou = true; } } else S.g = Math.max(S.g, S.y - .35);
  if (S.y >= FUNDO) { S.y = S.g = FUNDO; S.v = 0; S.modo = 'fundo'; S.bate = 1; poAt = 1; }
}
function quadro(ms) {
  const dt = Math.min(.04, (ms - ult) / 1000 || 0); ult = ms; let vivo = false;
  for (const k of [...seis, sete]) if (k.partido && k.c < 1) { k.c = Math.min(1, k.c + dt * 2.6); vivo = true; }
  if (S.intro > 0) { const a = S.intro; S.it += dt; const u = Math.min(1, S.it / 2.2); S.intro = 3.6 * (1 - (u * u * (3 - 2 * u))); S.vi = (a - S.intro) / Math.max(dt, .001); S.rodaA -= a - S.intro; if (u >= 1) { S.intro = 0; S.vi = 0; } vivo = true; }
  if (S.modo === 'cai') { const lento = sete.partido && !S.disparou ? Math.min(.85, .3 + tempo * .5) : .3; for (let i = 0; i < 4 && S.modo === 'cai'; i++) passo(dt * lento / 4); S.modo === 'cai' ? conta() : estado(); vivo = true; }
  if (S.bate > 0) { S.bate = Math.max(0, S.bate - dt * 2.2); vivo = true; } if (poAt > 0) { poAt = Math.max(0, poAt - dt * .55); vivo = true; }
  desenha(); if (vivo) requestAnimationFrame(quadro); else rodando = false;
}
function liga() { if (!rodando) { rodando = true; ult = performance.now(); requestAnimationFrame(quadro); } }
function recomeca(viagem) {
  S = novo(); poAt = 0; fila.forEach(clearTimeout); fila = []; [...seis, sete].forEach(k => { k.partido = false; k.c = 0; k.g.classList.remove('partido'); k.g.removeAttribute('aria-disabled'); }); dica.setAttribute('opacity', 1);
  if (viagem && !calmo.matches) { S.intro = 3.6; S.it = 0; } estado(); liga();
}
let fila = [];
for (const k of [...seis, sete]) { k.g.addEventListener('click', () => corta(k)); k.g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); corta(k); } }); }
$('#novos').addEventListener('click', () => recomeca(true));
$('#aviao').addEventListener('click', () => { recomeca(false); [sete, ...seis].forEach(k => corta(k)); });
S = novo(); estado(); desenha();
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); if (S.modo === 'parado' && inteiros() === 6 && !sete.partido) recomeca(true); } }, { threshold: .3 }).observe(V);

// segunda figura: quatro alturas, quatro fontes
const A = $('#alturas'), CH = 590, andar = n => CH - n * 6.1; el('rect', { width: 800, height: 640, fill: '#141d19' }, A); R(A, 0, CH, 800, 50, '#3b4a42');
const predio = [[290, 220, 0, 6], [306, 188, 6, 25], [318, 164, 25, 72], [330, 140, 72, 82], [348, 104, 82, 86], [385, 30, 86, 92]]; for (const [x, w, a, b] of predio) R(A, x, andar(b), w, (b - a) * 6.1 + 1, '#4d6558');
P(A, `M400 ${andar(92)}V${andar(96)}`, '#4d6558', 7);
const quedas = [[78.5, 424, 1, 'Nearly 80', 'Associated', 'Press, 1945'], [75, 392, -1, '75 floors', 'Elevator World', '2020'], [38, 456, 1, '38th floor', 'Washington', 'Post, 1995'], [17, 360, -1, 'About 17th', 'Petersen, 1945', 'cited by Cooper']];
const trilhos = quedas.map(([n, x, l, a, b, c]) => {
  const y = andar(n), tx = l > 0 ? 540 : 260, an = l > 0 ? 'start' : 'end'; R(A, x - 11, y - 4, 22, CH - y + 4, '#141d19', 3); P(A, `M${x} ${y}H${l > 0 ? 526 : 274}`, COBRE, 3);
  const t = T(A, tx, y + 10, a, an); t.style.cssText = 'font-weight:800;fill:#fff6e4'; T(A, tx, y + 46, b, an); T(A, tx, y + 82, c, an);
  return { y, x, r: P(A, '', COBRE, 8, { 'stroke-linecap': 'butt' }), c: R(A, x - 10, y, 20, 24, '#eedaae', 3) };
});
const cai2 = u => trilhos.forEach(q => { const f = CH - 24 - q.y, y = q.y + Math.min(f, u * u * (CH - 24 - trilhos[0].y)); q.c.setAttribute('y', y); q.r.setAttribute('d', `M${q.x} ${q.y}V${y}`); });
cai2(calmo.matches ? 1 : 0);
if (!calmo.matches) new IntersectionObserver((e, o) => { if (!e[0].isIntersecting) return; o.disconnect(); let t0; const f = t => { t0 ??= t; const u = Math.min(1, (t - t0) / 1900); cai2(u); if (u < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }, { threshold: .5 }).observe(A);
})();
