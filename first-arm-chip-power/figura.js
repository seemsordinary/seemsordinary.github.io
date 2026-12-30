// Figura das três versões. Tudo é desenhado por código; o verde-água só marca eletricidade.
(() => {
const NS = 'http://www.w3.org/2000/svg', $ = s => document.querySelector(s);
const el = (tag, at = {}, pai) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (pai) pai.appendChild(e); return e; };
const M = $('#mundo'), MINT = '#40ecd0', PARADO = '#2a8e7d', COBRE = '#c98a4a';
const R = (x, y, w, h, f, r = 0, extra = {}, pai = M) => el('rect', { x, y, width: w, height: h, fill: f, rx: r, ...extra }, pai);
const P = (d, stroke, w, extra = {}, pai = M) => el('path', { d, stroke, 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, pai);
const T = (x, y, t, a = 'middle') => { const e = el('text', { x, y, 'text-anchor': a }, M); e.textContent = t; };

// sala
R(0, 0, 800, 300, 'url(#gPar)'); R(0, 296, 800, 464, 'url(#gMad)'); R(0, 296, 800, 5, '#a76a40');
// fonte
R(58, 296, 196, 12, '#2b190f', 6, { opacity: .45 });
R(50, 130, 210, 170, 'url(#gCx)', 14); R(70, 150, 170, 50, '#23332b', 8);
for (let i = 0; i < 6; i++) R(84 + i * 25, 161, 10, 28, '#40564a', 5);
el('circle', { cx: 96, cy: 250, r: 21, fill: '#1c2a23' }, M); P('M96 250 L106 236', '#eedaae', 5);
el('circle', { cx: 206, cy: 250, r: 18, fill: '#1c2a23' }, M); el('circle', { cx: 206, cy: 250, r: 12, fill: 'url(#gMo)' }, M); el('circle', { cx: 206, cy: 250, r: 5, fill: '#1c1410' }, M);
T(155, 112, 'Power supply');
// medidor
R(438, 296, 314, 12, '#2b190f', 6, { opacity: .45 });
R(430, 50, 330, 250, 'url(#gCx)', 16); R(452, 70, 286, 140, '#1c2a23', 10); R(459, 77, 272, 126, '#f0dfb5', 6);
const PX = 595, PY = 212, ponto = (g, r) => { const a = (g - 90) * Math.PI / 180; return [PX + Math.cos(a) * r, PY + Math.sin(a) * r]; };
{ const [a, b] = ponto(-58, 112), [c, d] = ponto(58, 112); P(`M${a} ${b} A112 112 0 0 1 ${c} ${d}`, '#4a3322', 4); }
for (let g = -58, i = 0; g <= 58.1; g += 11.6, i++) { const [a, b] = ponto(g, 112), [c, d] = ponto(g, i % 5 ? 101 : 92); P(`M${a} ${b} L${c} ${d}`, '#4a3322', i % 5 ? 3 : 5); }
{ const [a, b] = ponto(-73, 116); const z = el('text', { x: a, y: b + 9, 'text-anchor': 'middle', style: 'fill:#4a3322;font-size:25px' }, M); z.textContent = '0'; }
const agulha = P(`M${PX} ${PY - 14} L${PX} ${PY - 106}`, '#c4402a', 5);
el('path', { d: `M${PX - 27} 210 A27 27 0 0 1 ${PX + 27} 210 Z`, fill: '#1c2a23' }, M);
for (const x of [480, 710]) { el('circle', { cx: x, cy: 252, r: 18, fill: '#1c2a23' }, M); el('circle', { cx: x, cy: 252, r: 12, fill: 'url(#gMo)' }, M); }
T(595, 36, 'Meter on the power line');
// placa
R(62, 374, 684, 352, '#2b190f', 16, { opacity: .4 }); R(56, 362, 684, 352, 'url(#gPl)', 14);
for (const [x, y] of [[78, 384], [718, 692], [78, 692]]) { el('circle', { cx: x, cy: y, r: 9, fill: '#c98a4a' }, M); el('circle', { cx: x, cy: y, r: 4.5, fill: '#52301d' }, M); }
T(110, 404, 'Rest of the board', 'start'); T(400, 676, 'The chip');

// sinais: dos chips vizinhos até as pernas da esquerda
const PINOS = [478, 505, 532, 559, 586, 613], SAIDA = [446, 470, 494, 582, 606, 630], DOBRA = [262, 246, 230, 230, 246, 262];
const sinais = PINOS.map((y, i) => `M196 ${SAIDA[i]} H${DOBRA[i]} V${y} H300`);
sinais.forEach(d => P(d, '#1b4f39', 11)); sinais.forEach(d => P(d, COBRE, 6));
for (const y of [430, 566]) { R(108, y, 88, 80, '#18221d', 8); R(108, y, 88, 6, '#33443b', 3); for (let i = 0; i < 3; i++) { R(194, y + 11 + i * 24, 14, 10, '#d9cba4', 2); R(96, y + 11 + i * 24, 14, 10, '#d9cba4', 2); } }
// trilha de energia (duas metades, para a falha abrir entre elas) e soquete
P('M706 440 V545 H526', '#1b4f39', 17);
const tA = P('', COBRE, 11, { 'stroke-linecap': 'butt' }), tB = P('', COBRE, 11, { 'stroke-linecap': 'butt' });
R(506, 532, 24, 26, '#d99a55', 4);
R(682, 398, 48, 48, '#18221d', 8); el('circle', { cx: 706, cy: 422, r: 13, fill: 'url(#gMo)' }, M);
// chip
R(322, 466, 164, 164, '#0c1512', 10, { opacity: .45 });
for (const y of PINOS) R(298, y - 6, 24, 12, '#d9cba4', 3);
for (const y of [478, 505, 586, 613]) R(478, y - 6, 24, 12, '#d9cba4', 3);
for (let i = 0; i < 6; i++) { R(327 + i * 27, 438, 12, 24, '#d9cba4', 3); R(327 + i * 27, 616, 12, 24, '#d9cba4', 3); }
const perna = el('g', {}, M); R(478, 537, 40, 16, 'url(#gMo)', 3, {}, perna);
R(316, 456, 168, 168, '#18221d', 10); R(316, 456, 168, 8, '#33443b', 4); R(346, 486, 108, 108, '#0b1210', 6);
const aro = R(341, 481, 118, 118, 'none', 8, { stroke: MINT, 'stroke-width': 4 });
const cel = []; for (let i = 0; i < 25; i++) cel.push(R(353 + (i % 5) * 20, 493 + Math.floor(i / 5) * 20, 15, 15, MINT, 2));
const entra = PINOS.map(y => P(`M322 ${y} H341`, MINT, 5));
// fios
const fio = () => [P('', '#2b190f', 15, { opacity: .35 }), P('', '#a85f33', 11), P('', '#e6a26a', 3, { opacity: .7 })];
const fA = fio(), fB = fio(), plugue = el('g', {}, M);
R(-2, -5, 22, 10, '#d9cba4', 2, {}, plugue); R(18, -12, 40, 24, '#e08a4c', 6, {}, plugue); R(28, -12, 5, 24, '#8a4a26', 0, {}, plugue); R(38, -12, 5, 24, '#8a4a26', 0, {}, plugue);
// luz: parada (tensão, sem corrente) e em movimento (corrente)
const luz = (d, w, pai) => ({ halo: P(d, MINT, w * 2.4, { opacity: .2, 'stroke-linecap': 'butt', 'stroke-dasharray': '17 13' }, pai), blocos: P(d, MINT, w, { 'stroke-linecap': 'butt', 'stroke-dasharray': '17 13' }, pai) });
const lS = sinais.map(d => luz(d, 7));
const paradas = ['A', 'B', 'T', 'P'].map(k => P('', PARADO, k === 'P' ? 7 : 6, { 'stroke-linecap': 'butt' }));
const lE = [luz('', 6), luz('', 6), luz('', 7)];

// estado: abertura de cada falha (0 fechada, 1 aberta), agulha e lupa
const ALVO = { furber: { f: 1, w: 0, h: 0, x: 243, y: 276, g: 112, z: 1.25 }, wilson: { f: 0, w: 1, h: 0, x: 610, y: 545, g: 0, z: 1.55 }, hauser: { f: 0, w: 0, h: 1, x: 506, y: 545, g: 0, z: 1.55 } };
const NOTA = {
  furber: 'Drawing, not to scale.',
  wilson: "Drawing, not to scale. She doesn't say where on the board the fault was; the spot is our choice. The signals follow Furber's explanation.",
  hauser: "Drawing, not to scale. The signals follow Furber's explanation.",
};
const LIGADO = "With the supply connected, Furber says, the reading was very low but not zero. He gives no figure, so neither does our meter.";
let quem = 'furber', ligado = false, S = { ...ALVO.furber, n: 0 }, tw = null, t = 0, ult = 0, parado = false, visivel = true;
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const alvo = () => { const a = { ...ALVO[quem], n: ligado ? 1 : 0 }; if (ligado) a.f = a.w = a.h = 0; return a; };
const sai = u => 1 - Math.pow(1 - u, 4);

function desenha() {
  const { f, w, h, n } = S, mix = (a, b) => a + (b - a) * f;
  // fio da fonte: o plugue sai do borne e cai na bancada
  const qx = mix(206, 266), qy = mix(250, 300), ang = mix(0, 16) * Math.PI / 180;
  const bx = qx + 58 * Math.cos(ang), by = qy + 58 * Math.sin(ang);
  const dA = `M${bx} ${by} C${mix(330, 366)} ${mix(262, 330)} ${mix(370, 420)} ${mix(330, 340)} 480 252`;
  const dB = 'M710 252 C716 300 776 326 768 366 C760 402 740 420 706 422';
  fA.forEach((p, i) => p.setAttribute('d', dA)); fA[0].setAttribute('transform', 'translate(3 8)');
  fB.forEach(p => p.setAttribute('d', dB)); fB[0].setAttribute('transform', 'translate(3 8)');
  plugue.setAttribute('transform', `translate(${qx} ${qy}) rotate(${ang * 180 / Math.PI})`);
  // trilha partida: as pontas recuam em diagonal
  tA.setAttribute('d', `M706 440 V545 H${610 + 17 * w}`); tB.setAttribute('d', `M${610 - 17 * w} 545 H518`);
  perna.setAttribute('transform', `rotate(${-34 * h} 482 545)`);
  agulha.setAttribute('transform', `rotate(${-58 + 9 * n} ${PX} ${PY})`);
  // onde a tensão chega sem corrente
  const falta = 1 - n, por = (i, d, o) => { paradas[i].setAttribute('d', d); paradas[i].setAttribute('opacity', o); };
  por(0, dA, falta * (1 - f)); por(1, dB, falta * (1 - f));
  por(2, `M706 440 V545 H${610 + 17 * w}`, falta * (1 - f));
  por(3, `M${610 - 17 * w} 545 H518`, falta * (1 - f) * (1 - w));
  [dA, dB, 'M706 440 V545 H484'].forEach((d, i) => { const o = n > .6 ? (n - .6) / .4 : 0; lE[i].halo.setAttribute('d', d); lE[i].blocos.setAttribute('d', d); lE[i].halo.setAttribute('opacity', .2 * o); lE[i].blocos.setAttribute('opacity', o); });
  // lupa
  const Z = S.z; $('#lc').setAttribute('cx', S.x); $('#lc').setAttribute('cy', S.y);
  $('#lupa').setAttribute('transform', `translate(${S.x} ${S.y}) rotate(${S.g})`);
  $('#zoom').setAttribute('transform', `translate(${S.x * (1 - Z)} ${S.y * (1 - Z)}) scale(${Z})`);
}
function pulsa() {
  lS.forEach((l, i) => { const o = -t * 62 - i * 11; l.halo.setAttribute('stroke-dashoffset', o); l.blocos.setAttribute('stroke-dashoffset', o); });
  lE.forEach(l => { const o = -t * 40; l.halo.setAttribute('stroke-dashoffset', o); l.blocos.setAttribute('stroke-dashoffset', o); });
  cel.forEach((c, i) => c.setAttribute('opacity', (.28 + .72 * Math.pow(.5 + .5 * Math.sin(t * 2.1 + i * 2.4 + (i % 7)), 2)).toFixed(3)));
  entra.forEach((c, i) => c.setAttribute('opacity', (.45 + .55 * Math.max(0, Math.sin(t * 5 + i * 1.7))).toFixed(3)));
  aro.setAttribute('opacity', (.62 + .12 * Math.sin(t * 1.6)).toFixed(3));
}
function vai() {
  const a = alvo(); $('#nota').textContent = ligado ? LIGADO : NOTA[quem];
  if (calmo.matches) { S = a; tw = null; desenha(); return; }
  tw = { de: { ...S }, ate: a, u: 0 };
}
function quadro(ms) {
  const dt = Math.min(.05, (ms - ult) / 1000); ult = ms;
  if (visivel) {
    if (tw) { tw.u = Math.min(1, tw.u + dt / .95); const e = sai(tw.u); for (const k in tw.ate) S[k] = tw.de[k] + (tw.ate[k] - tw.de[k]) * e; if (tw.u >= 1) tw = null; desenha(); }
    if (!parado && !calmo.matches) { t += dt; pulsa(); }
  }
  requestAnimationFrame(quadro);
}
function mostra() {
  document.querySelectorAll('[data-who]').forEach(b => b.setAttribute('aria-pressed', b.dataset.who === quem));
  document.querySelectorAll('[data-de]').forEach(a => a.hidden = a.dataset.de !== quem);
}
document.documentElement.classList.add('js');
document.querySelectorAll('[data-who]').forEach(b => b.addEventListener('click', () => { quem = b.dataset.who; if (ligado) trocaEnergia(false); mostra(); vai(); }));
function trocaEnergia(v) { ligado = v; $('#ligar').setAttribute('aria-pressed', v); $('#ligar').textContent = v ? 'Undo the connection' : 'Connect the power'; }
$('#ligar').addEventListener('click', () => { trocaEnergia(!ligado); vai(); });
$('#pausa').addEventListener('click', () => { parado = !parado; $('#pausa').setAttribute('aria-pressed', parado); $('#pausa').textContent = parado ? 'Play' : 'Pause'; });
if (calmo.matches) $('#pausa').hidden = true;
new IntersectionObserver(e => visivel = e[0].isIntersecting).observe($('#cena'));
// ?v=wilson abre direto numa versão; &on=1 com a energia ligada
const q = new URLSearchParams(location.search); if (ALVO[q.get('v')]) quem = q.get('v'); if (q.get('on')) trocaEnergia(true);
S = alvo(); mostra(); $('#nota').textContent = ligado ? LIGADO : NOTA[quem]; t = 1.3; desenha(); pulsa(); requestAnimationFrame(quadro);
})();
