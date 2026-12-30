// Por dentro do chip: rua (sinal), porta de mão única (diodo), trilho de energia e janelas (o resto do chip).
// Regra: a porta só abre quando o sinal está mais alto que o trilho.
(() => {
const NS = 'http://www.w3.org/2000/svg', $ = s => document.querySelector(s), G = $('#pino'); if (!G) return;
const el = (tag, at) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); G.appendChild(e); return e; };
const R = (x, y, width, height, fill, rx = 0, o = {}) => el('rect', { x, y, width, height, fill, rx, ...o });
const P = (d, stroke, w, o = {}) => el('path', { d, stroke, 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...o });
const T = (x, y, t, a = 'start') => { el('text', { x, y, 'text-anchor': a }).textContent = t; };
const MINT = '#40ecd0', CREME = '#d9cba4', ESC = '#0d1613', COBRE = '#e08a4c';
R(0, 0, 800, 580, '#31473b');
// fio, chave e medidor, do lado de fora
P('M0 152 H40', '#a85f33', 11); P('M104 152 H132', '#a85f33', 11); P('M318 152 H411 V214', '#a85f33', 11);
const cor = P('M0 152 H132 M318 152 H411 V240', MINT, 6, { 'stroke-dasharray': '17 13', 'stroke-linecap': 'butt' });
const chave = P('M40 152 H102', COBRE, 12); for (const x of [40, 104]) { el('circle', { cx: x, cy: 152, r: 12, fill: '#1c2a23' }); el('circle', { cx: x, cy: 152, r: 6, fill: CREME }); }
R(120, 20, 210, 156, '#566c5f', 12); R(134, 34, 182, 104, '#1c2a23', 7); R(139, 39, 172, 94, '#f0dfb5', 4);
const pt = (g, r) => { const a = (g - 90) * Math.PI / 180; return `${225 + Math.cos(a) * r} ${140 + Math.sin(a) * r}`; };
P(`M${pt(-54, 78)} A78 78 0 0 1 ${pt(54, 78)}`, '#4a3322', 3.5); for (let g = -54; g <= 54; g += 13.5) P(`M${pt(g, 78)} L${pt(g, 68)}`, '#4a3322', 3);
{ const z = el('text', { x: 150, y: 124, 'text-anchor': 'middle', style: 'fill:#4a3322;font-size:22px' }); z.textContent = '0'; }
const ag = P('M225 126 L225 66', '#c4402a', 4.5); el('path', { d: 'M203 138a22 22 0 0 1 44 0z', fill: '#1c2a23' });
T(350, 86, 'Meter on the power line');
// carcaça cortada
R(22, 206, 762, 362, CREME, 16); R(30, 214, 746, 346, '#33473b', 11);
R(0, 336, 44, 48, CREME, 4);
P('M44 360 H270 V500', ESC, 62, { 'stroke-linecap': 'butt', 'stroke-linejoin': 'miter' }); R(218, 488, 98, 54, '#4d6558', 8); R(229, 500, 76, 30, '#33473b', 5);
R(322, 226, 178, 296, ESC, 8); R(396, 200, 30, 34, ESC); P('M388 206v26M434 206v26', COBRE, 7);
R(299, 330, 30, 60, ESC);
for (let i = 0; i < 6; i++) R(496, 246 + i * 44, 46, 10, ESC);
R(538, 226, 222, 296, ESC, 8);
const cel = []; for (let r = 6; r >= 0; r--) for (let c = 0; c < 4; c++) cel.push(R(332 + c * 41, 235 + r * 40.5, 35, 34, MINT, 3));
const ram = []; for (let i = 0; i < 6; i++) ram.push(R(502, 248 + i * 44, 34, 6, MINT, 2));
const jan = []; for (let i = 0; i < 30; i++) jan.push(R(549 + (i % 5) * 41, 235 + Math.floor(i / 5) * 47.5, 35, 40, MINT, 3));
const blo = []; for (let i = 0; i < 5; i++) blo.push(R(0, 0, 32, 40, MINT, 4));
const fatia = R(0, 342, 26, 36, MINT, 3);
const porta = R(307, 326, 13, 66, COBRE, 3); R(292, 384, 14, 12, CREME, 2); R(300, 318, 26, 12, CREME, 3);
T(292, 312, 'One-way door', 'end'); T(48, 430, 'Signals'); T(411, 548, 'Power rail', 'middle'); T(649, 548, 'Rest of the chip', 'middle');

const calmo = matchMedia('(prefers-reduced-motion: reduce)'), lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
let fonte = false, sinal = true, parado = false, vis = true, t = 0, L = .84, ch = 0, ag0 = 0, sN = 1, fase = 0, abre = 0, ft = 1, ult = 0;
function passo(dt) {
  t += dt; const suave = (v, a, k) => v + (a - v) * (1 - Math.exp(-dt * k));
  ch = suave(ch, fonte ? 1 : 0, 9); sN = suave(sN, sinal ? 1 : 0, 5); ag0 = suave(ag0, fonte ? (sinal ? 9 : 3) : 0, 7);
  L += (fonte ? (1 - L) * 5 * dt : 0) - L * (sinal ? .28 : .85) * dt * (fonte ? 0 : 1);
  const f0 = fase; fase += dt / .56;
  if (Math.floor(fase) > Math.floor(f0) && sN > .6 && !fonte && L < .92) { abre = 1; ft = 0; L += (.93 - L) * .75; }
  abre = Math.max(0, abre - dt * 2.4); ft = Math.min(1, ft + dt * 2.6);
}
function pinta() {
  chave.setAttribute('transform', `rotate(${-38 * (1 - ch)} 40 152)`); ag.setAttribute('transform', `rotate(${-54 + ag0} 225 140)`);
  cor.setAttribute('opacity', ch > .9 ? 1 : 0); cor.setAttribute('stroke-dashoffset', -t * (sinal ? 42 : 14));
  const n = L * 28; cel.forEach((c, i) => c.setAttribute('opacity', (.06 + .86 * lim(n - i)).toFixed(3)));
  const b = lim((L - .3) / .42);
  ram.forEach(c => c.setAttribute('opacity', (.08 + .8 * b).toFixed(3)));
  jan.forEach((c, i) => { const w = .5 + .5 * Math.sin(t * 2.2 + i * 2.4 + i % 7); c.setAttribute('opacity', (.05 + b * (sN * (.16 + .74 * w * w) + (1 - sN) * .3)).toFixed(3)); });
  // cada bloco anda 92 px por ciclo e chega à esquina (x = 270) quando a fase vira
  blo.forEach((c, i) => { const s = (fase % 1 + i) * 92 - 138; const h = s <= 230, x = h ? 40 + s : 270, y = h ? 360 : 360 + s - 230; c.setAttribute('x', x - 16); c.setAttribute('y', y - 20); c.setAttribute('opacity', (sN * lim((s + 20) / 40) * lim((345 - s) / 40)).toFixed(3)); });
  porta.setAttribute('transform', `rotate(${-52 * Math.sin(Math.min(1, abre * 1.4) * Math.PI / 2)} 313 330)`);
  fatia.setAttribute('x', 286 + ft * 60); fatia.setAttribute('opacity', ft < 1 ? (1 - ft).toFixed(3) : 0);
}
function diz() {
  $('#pf').textContent = fonte ? 'Disconnect the supply' : 'Connect the supply'; $('#ps').textContent = sinal ? 'Stop the signals' : 'Send the signals';
  $('#pn').textContent = fonte ? (sinal ? 'A normal day: the rail is full, the door stays shut, and signals only carry information.' : 'Powered, with no signals to work on.')
    : (sinal ? 'Supply unconnected, meter at zero. Each signal pushes a little electricity through the door, and the chip keeps working.' : 'Nothing connected and nothing coming in. The rail drains and the chip goes dark.');
  if (calmo.matches) { for (let i = 0; i < 400; i++) passo(.016); pinta(); }
}
$('#pf').addEventListener('click', () => { fonte = !fonte; solta(); diz(); }); $('#ps').addEventListener('click', () => { sinal = !sinal; solta(); diz(); });
function pausa(v) { parado = v; $('#pp').setAttribute('aria-pressed', v); $('#pp').textContent = v ? 'Play' : 'Pause'; }
function solta() { if (parado) pausa(false); }
$('#pp').addEventListener('click', () => pausa(!parado)); if (calmo.matches) $('#pp').hidden = true;
new IntersectionObserver(e => vis = e[0].isIntersecting).observe(G);
const quadro = ms => { const dt = Math.min(.04, (ms - ult) / 1000); ult = ms; if (vis && !parado && !calmo.matches) { passo(dt); pinta(); } requestAnimationFrame(quadro); };
for (let i = 0; i < 90; i++) passo(.016); diz(); pinta(); requestAnimationFrame(quadro);
// a linha do tempo: o medidor corre até o lugar que cada um lhe dá, uma vez, quando aparece
const tp = $('#tempo'); if (tp && !calmo.matches) { tp.classList.add('espera'); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { tp.classList.remove('espera'); o.disconnect(); } }, { threshold: .35 }).observe(tp); }
})();
