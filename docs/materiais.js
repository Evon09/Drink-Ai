/* Lista de materiais do DrinkAi. As contas saem de quantos andares e quais bombas estão marcadas. */
(() => {
const L = window.lingua === 'en' ? 1 : 0, t = (pt, en) => L ? en : pt, el = i => document.getElementById(i);
const num = (n, c = 0) => n.toLocaleString(L ? 'en' : 'pt-BR', { minimumFractionDigits: c, maximumFractionDigits: c });
// Corte de cada bomba, 1 a 10, em cm
const CORTE = [[80, 80, 90, 95, 95, 100, 95, 90, 85, 80], [65, 65, 75, 80, 80, 85, 80, 80, 70, 65], [80, 85, 90, 95, 100, 100, 100, 95, 85, 85]];
const COR = ['#c98a00', '#3aa655', '#f08a24', '#7b4fc4', '#e3476b', '#2f9fd0', '#d9c21c', '#8a4b2a', '#5cc9a7', '#b0002c'];
// Gramas de filamento por peça, com o preenchimento de cada uma. [cor, gramas, quantas]
const PECAS = [
  ['branco', 215, 'F'], ['branco', 318, 'F'], ['branco', 91, 'F'], ['branco', 205, 1], ['branco', 5, 1], ['branco', 7, 1], ['branco', 3, 1], ['branco', 2, 1], ['branco', 2, 1], ['branco', 6, 'P'], ['branco', 0.4, 'P*4'],
  ['agua', 54, 'F'], ['agua', 53, 'F'], ['agua', 21, 1], ['agua', 48, 'cima'], ['agua', 7, 1], ['agua', 2, 1], ['agua', 8, 'F'], ['agua', 5, 'P'], ['agua', 6, 'P'], ['agua', 3, 'P'],
  ['translucido', 2, 8], ['translucido', 2, 'cima*4'], ['translucido', 113, 1], ['translucido', 52, 1], ['translucido', 20, 'P'], ['translucido', 5, 'E'],
  ['verde', 54, 'gomos'], ['verde', 41, 1], ['verde', 7, 1], ['verde', 5, 1], ['verde', 45, 'folhas'], ['verde', 22, 'postes'], ['verde', 8, 'curtos'], ['verde', 44, 1], ['verde', 7, 'E'],
  ['amarelo', 17, 1]];
const TINTA = { branco: ['#f6f9fa', 'Branco', 'White'], agua: ['#2fb4cc', 'Azul-água', 'Aqua'], translucido: ['#a5e6f2', 'Azul translúcido', 'Clear blue'], verde: ['#8cc56a', 'Verde', 'Green'], amarelo: ['#e8b84a', 'Amarelo', 'Yellow'] };

let est = { a: 1, b: [0, 1, 2].map(() => Array(10).fill(true)), e: false, tem: {} };
try { const g = JSON.parse(localStorage.getItem('drinkai.materiais')); if (g?.b?.length === 3 && g.a >= 1 && g.a <= 3) est = g; } catch { /* começa do zero */ }
const guarda = () => { try { localStorage.setItem('drinkai.materiais', JSON.stringify(est)); } catch { /* sem armazenamento */ } };

function conta() {
  const F = est.a, usa = est.b.slice(0, F), P = usa.flat().filter(Boolean).length, cm = usa.map((v, a) => v.reduce((s, x, i) => s + (x ? CORTE[a][i] : 0), 0));
  const pares = usa.map(v => [0, 2, 4, 6, 8].filter(i => v[i] || v[i + 1]).length), folhas = pares.reduce((a, b) => a + b, 0), postes = folhas - pares[0], E = est.e;
  const q = { F, P, folhas, postes, curtos: pares[0], E: E ? P : 0, cima: F - 1, gomos: Math.max(1, F - 1), base: 1 };
  const g = {}; for (const [c, gr, k] of PECAS) g[c] = (g[c] ?? 0) + gr * (typeof k === 'number' ? k : k.split('*').reduce((s, x) => s * (q[x] ?? +x), 1));
  const m = cm.reduce((a, b) => a + b, 0) / 100;
  return { ...q, tag: E, cm, m, compra: P ? Math.ceil(m + 0.3) : 0, g, kg: Object.values(g).reduce((a, b) => a + b, 0) / 1000 };
}
// [grupo, id, nome, para quê, quantidade, unidade, preço de cada]
function lista(c) {
  const un = t('un.', 'pcs'), G = [t('Eletrônica', 'Electronics'), t('Bombas e frascos', 'Pumps and bottles'), t('Parafusos M3', 'M3 screws'), t('Montagem', 'Assembly'), t('Etiquetas dos frascos', 'Bottle tags')], r = [];
  const p = (g, id, n, o, q, u, e) => q && r.push({ g: G[g], id, n, o, q, u, e: q * e });
  p(0, 'esp', t('Placa ESP32 DevKit', 'ESP32 DevKit board'), t('Com módulo WROOM', 'With a WROOM module'), 1, un, 6);
  p(0, 'nema', t('Motor NEMA17', 'NEMA17 motor'), t('Um gira a torre, e cada andar tem o seu', 'One turns the tower, plus one per floor'), 1 + c.F, un, 12);
  p(0, 'drv', 'Driver DRV8825', t('Um por motor', 'One per motor'), 1 + c.F, un, 2.5);
  p(0, 'fonte', t('Fonte chaveada metálica 12 V 5 A', 'Metal 12 V 5 A switching supply'), t('Com 5 parafusos, 85 × 58 × 33 mm. Uma serve até três andares', 'With 5 screw terminals, 85 × 58 × 33 mm. One is enough for three floors'), 1, un, 9);
  p(0, 'c14', t('Tomada de painel C14 com porta-fusível', 'C14 panel inlet with fuse holder'), t('Recorte de 31,5 × 27,5 mm. Fusível retardado de 2 A', '31.5 × 27.5 mm cutout. 2 A slow-blow fuse'), 1, un, 2.5);
  p(0, 'tecla', t('Tecla liga-desliga KCD1', 'KCD1 rocker switch'), t('250 V, recorte de 19 × 13 mm', '250 V, 19 × 13 mm cutout'), 1, un, 0.5);
  p(0, 'forca', t('Cabo de força de computador, com terra', 'Computer power cord, with earth'), t('Serve o de um monitor velho', 'One from an old monitor will do'), 1, un, 3);
  p(0, 'f075', t('Fio de 0,75 mm² e terminais isolados', '0.75 mm² wire and insulated terminals'), t('Marrom, azul e verde-amarelo, para a rede', 'Brown, blue and green-yellow, for the mains'), 1, t('kit', 'kit'), 1.5);
  p(0, 'buck', t('Conversor 12 V para 5 V', '12 V to 5 V converter'), t('1 A ou mais', '1 A or more'), 1, un, 2);
  p(0, 'hall', t('Sensor hall A3144', 'A3144 hall sensor'), t('Vê se a lâmina está alinhada', 'Sees if the blade is lined up'), c.F, un, 0.5);
  p(0, 'ima', t('Ímã de 5 × 2 mm', '5 × 2 mm magnet'), t('Dois em cada lâmina', 'Two on each blade'), 2 * c.F, un, 0.25);
  p(0, 'ir', t('Módulo infravermelho HW-201', 'HW-201 infrared module'), t('Confere a posição da torre. Já vem com os resistores', 'Checks where the tower is. Comes with its resistors'), 1, un, 1);
  p(0, 'chave', t('Microchave KW12-3', 'KW12-3 microswitch'), t('Zero da torre, casca e tampa de cima', 'Tower zero, shell and top cover'), 3, un, 0.5);
  p(0, 'cap', t('Capacitor de 100 µF, 35 V', '100 µF, 35 V capacitor'), t('Um por driver', 'One per driver'), 1 + c.F, un, 0.25);
  p(0, 'perf', t('Placa perfurada 7 × 9 cm', '7 × 9 cm perfboard'), t('Uma inteira para a placa principal. Do resto saem as placas dos andares, de 40 × 34 mm', 'One whole for the main board. The rest makes the 40 × 34 mm floor boards'), c.F > 2 ? 3 : 2, un, 1);
  p(0, 'fita16', t('Cabo chato de 16 vias', '16-way flat cable'), t('Liga a placa principal aos andares', 'Joins the main board to the floors'), Math.ceil(0.7 * c.F + 0.1), 'm', 1.2);
  p(0, 'idc', t('Plugue IDC fêmea de 16 vias', '16-way IDC socket plug'), t('Três por andar, prensados no cabo', 'Three per floor, pressed onto the cable'), 3 * c.F, un, 0.3);
  p(0, 'idcs', t('Soquete de caixa de 16 vias', '16-way box header'), t('Um na placa principal e três por andar', 'One on the main board and three per floor'), 1 + 3 * c.F, un, 0.3);
  p(0, 'xh', t('Kit JST-XH de 2, 3 e 4 vias, com fios', '2, 3 and 4-way JST-XH kit, with wires'), t('Motores, sensores e chaves', 'Motors, sensors and switches'), 1, t('kit', 'kit'), 4);
  p(0, 'barra', t('Barra de pinos fêmea, 40 vias', '40-way female header strip'), t('Soquetes do ESP32 e dos drivers', 'Sockets for the ESP32 and the drivers'), Math.ceil((54 + 16 * c.F) / 40), un, 0.4);
  p(0, 'f4a', t('Borne, porta-fusível com fusível de 4 A, jumper e abraçadeiras', 'Terminal, fuse holder with a 4 A fuse, jumper and cable ties'), t('Entrada dos 12 V na placa principal', '12 V input on the main board'), 1, t('kit', 'kit'), 1.5);
  p(0, 'r10', t('Resistor de 10 kΩ', '10 kΩ resistor'), c.tag ? t('Sensores hall e leitoras', 'Hall sensors and tag readers') : t('Um por sensor hall', 'One per hall sensor'), c.F + (c.tag ? 1 + c.F : 0), un, 0.1);
  p(0, 'r4', t('Resistor de 4,7 kΩ', '4.7 kΩ resistor'), t('Na linha EN', 'On the EN line'), 1, un, 0.1);
  p(0, 'f22', t('Fio 18 ou 22 AWG', '18 or 22 AWG wire'), t('12 V e GND, da fonte à placa', '12 V and GND, from the supply to the board'), 1, 'm', 0.5);
  p(0, 'f26', t('Fio 26 AWG, em cores', '26 AWG wire, several colors'), t('Sinais', 'Signals'), 4 + 2 * (c.F - 1), 'm', 0.3);
  p(1, 'tubo', t('Mangueira de silicone 2 × 4 mm', '2 × 4 mm silicone tube'), t('Própria para alimentos. Os cortes somam ', 'Food grade. The cuts add up to ') + num(c.m, 1) + ' m', c.compra, 'm', 0.9);
  p(1, 'r608', t('Rolamento 608', '608 bearing'), t('Um por bomba', 'One per pump'), c.P, un, 0.5);
  p(1, 'fr', t('Frasco PET de 250 ml', '250 ml PET bottle'), t('Próprio para alimentos, até 62 mm de diâmetro', 'Food grade, up to 62 mm in diameter'), c.P, un, 1);
  p(2, 'e8', t('Escareado × 8', 'Countersunk × 8'), t('Motores, eixo, casca e juntas', 'Motors, shaft, shell and joints'), 16 + 10 * c.cima, un, 0.07);
  p(2, 'e10', t('Escareado × 10', 'Countersunk × 10'), t('Pescoço da torre e tampa da rede', 'Tower neck and mains cover'), 7 + 4 * c.cima, un, 0.07);
  p(2, 'c16', t('Cabeça cilíndrica × 16', 'Socket head × 16'), t('Mesa da torre', 'Tower table'), 3 * c.F, un, 0.07);
  p(2, 's5', t('Sem cabeça × 5', 'Grub × 5'), t('Trava a lâmina no eixo do motor', 'Locks the blade on the motor shaft'), c.F, un, 0.07);
  p(3, 'petg', t('Filamento PETG', 'PETG filament'), t('Já com 10% de perdas. As cores estão mais abaixo', 'With 10% waste. See the colors below'), Math.ceil(c.kg * 11) / 10, 'kg', 18);
  p(3, 'pe', t('Pé adesivo de borracha, 12 × 4 mm', 'Stick-on rubber foot, 12 × 4 mm'), t('Embaixo do rodapé e do pilar', 'Under the plinth and the pillar'), 9, un, 0.15);
  p(3, 'cola', t('Graxa branca, cola quente, cola instantânea, termorretrátil e fita isolante preta', 'White grease, hot glue, super glue, heat-shrink and black electrical tape'), t('Um pouco de cada', 'A little of each'), 1, t('kit', 'kit'), 6);
  if (c.tag) {
    p(4, 'fita10', t('Cabo chato, plugues e soquetes de 10 vias', '10-way flat cable, plugs and headers'), t('Da placa principal às leitoras', 'From the main board to the readers'), 1, t('kit', 'kit'), 3);
    p(4, 'mux', t('Plaquinha CD74HC4067', 'CD74HC4067 board'), t('Lê os frascos de um andar', 'Reads the bottles of one floor'), c.F, un, 2);
    p(4, 'cobre', t('Fita de cobre de 5 mm', '5 mm copper tape'), t('Rolo de 5 m, com cola que conduz', '5 m roll, with conductive glue'), 1, un, 3);
    p(4, 'r1', t('Resistor de 1%, um valor por sabor', '1% resistor, one value per flavor'), t('Um kit tem todos', 'One kit has them all'), c.P, un, 4 / Math.max(1, c.P));
    p(4, 'f28', t('Fio 28 AWG, em cores', '28 AWG wire, several colors'), t('Dos leitores até a plaquinha', 'From the readers to the board'), 5 * c.F, 'm', 0.4);
  }
  return r;
}
const cria = (nome, at = {}, ...f) => { const e = document.createElement(nome); for (const k in at) k === 'texto' ? e.textContent = at[k] : e.setAttribute(k, at[k]); e.append(...f); return e; };
const SVG = 'http://www.w3.org/2000/svg', pol = (r, a) => [r * Math.cos(a), -r * Math.sin(a)], pt = v => v.map(x => x.toFixed(1)).join(' ');
const s = (nome, at, ...f) => { const e = document.createElementNS(SVG, nome); for (const k in at) k === 'texto' ? e.textContent = at[k] : e.setAttribute(k, at[k]); e.append(...f); return e; };

function anel(a, c) {
  const d = s('svg', { viewBox: '-178 -178 356 364', role: 'group', 'aria-label': t(`Andar ${a + 1}, visto de cima`, `Floor ${a + 1}, seen from above`) });
  d.append(s('path', { d: 'M -61 89.1 A 108 108 0 1 1 61 89.1 A 63 63 0 0 0 -61 89.1 Z', fill: 'var(--seixo)' }), s('circle', { cx: 0, cy: 131, r: 42, fill: 'var(--seixo)' }));
  for (let i = 0; i < 10; i++) {                             // mangueira: do frasco para a bomba e, por baixo, até o copo
    if (!est.b[a][i]) continue;
    const an = (-45 + 30 * i) * Math.PI / 180, k = i < 5 ? i : 9 - i, r = 80 - 7 * k, x = (24 - 5 * k) * (i < 5 ? 1 : -1), fim = [x, Math.sqrt(r * r - x * x)];
    d.append(s('path', { class: 'tb', stroke: COR[i], d: `M ${pt(pol(118, an))} L ${pt(pol(r, an))} A ${r} ${r} 0 0 ${i < 5 ? 1 : 0} ${pt(fim)} L ${pt([x, 118])}` }));
  }
  d.append(s('text', { x: 0, y: 142, 'font-size': 15, 'font-weight': 700, texto: t('copo', 'glass') }));
  for (let i = 0; i < 10; i++) {
    const [x, y] = pol(141.2, (-45 + 30 * i) * Math.PI / 180), tem = est.b[a][i], g = s('g', { class: 'fr', role: 'button', tabindex: 0, id: `f${a}-${i}`, 'aria-pressed': !!tem, 'aria-label': t(`Bomba ${i + 1}, ${CORTE[a][i]} cm de mangueira`, `Pump ${i + 1}, ${CORTE[a][i]} cm of tube`) });
    g.append(s('circle', { cx: x, cy: y, r: 32, stroke: COR[i] }), s('text', { class: 'n', x, y: y - 1, texto: i + 1 }), s('text', { class: 'c', x, y: y + 17, texto: tem ? CORTE[a][i] + ' cm' : '+' }));
    const vira = () => { est.b[a][i] = !tem; mostra(); el(`f${a}-${i}`)?.focus({ preventScroll: true }); };
    g.addEventListener('click', vira); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); vira(); } });
    d.append(g);
  }
  return cria('figure', {}, cria('figcaption', {}, cria('span', { texto: t('Andar ', 'Floor ') + (a + 1) }), cria('span', { texto: num(c.cm[a] / 100, 1) + ' m' })), d);
}
const dado = (n, v, o) => { const d = cria('dd', { texto: v }); d.append(cria('small', { texto: o })); return cria('div', {}, cria('dt', { texto: n }), d); };
const euro = v => '€ ' + num(v, v < 10 ? 1 : 0);

function mostra() {
  guarda();
  const c = conta(), l = lista(c), falta = l.reduce((x, i) => x + (est.tem[i.id] ? 0 : i.e), 0);
  el('andares').replaceChildren(...[1, 2, 3].map(n => { const b = cria('button', { 'aria-pressed': n === est.a, id: 'a' + n, texto: n === 1 ? t('1 andar', '1 floor') : t(`${n} andares`, `${n} floors`) }); b.onclick = () => { est.a = n; mostra(); el('a' + n).focus(); }; return b; }));
  el('res').replaceChildren(
    dado(t('Sabores', 'Flavors'), num(c.P), t('de 250 ml cada', '250 ml each')),
    dado(t('Mangueira', 'Tube'), num(c.m, 1) + ' m', t(`compre ${c.compra} m`, `buy ${c.compra} m`)),
    dado(t('Filamento', 'Filament'), num(c.kg, 1) + ' kg', 'PETG'),
    dado(t('Custo total', 'Total cost'), euro(l.reduce((x, i) => x + i.e, 0)), t('estimativa', 'estimate')));
  el('aneis').replaceChildren(...Array.from({ length: est.a }, (_, a) => anel(a, c)));
  el('etq').setAttribute('aria-pressed', est.e);
  const linhas = []; let g = '';
  for (const i of l) {
    if (i.g !== g) linhas.push(cria('tr', {}, cria('th', { class: 'g', colspan: 4, scope: 'rowgroup', texto: g = i.g })));
    const k = cria('input', { type: 'checkbox', id: 't-' + i.id, 'aria-label': t('Já tenho: ', 'I have: ') + i.n }); k.checked = !!est.tem[i.id];
    k.onchange = () => { est.tem[i.id] = k.checked; mostra(); el('t-' + i.id).focus(); };
    linhas.push(cria('tr', { class: k.checked ? 'tem' : '' }, cria('td', {}, cria('label', {}, k)), cria('td', {}, cria('b', { texto: i.n }), cria('span', { texto: i.o })), cria('td', { class: 'q', texto: num(i.q, i.u === 'kg' ? 1 : 0) + ' ' + i.u }), cria('td', { class: 'e', texto: num(i.e, 1) })));
  }
  el('lista').replaceChildren(...linhas); el('total').textContent = euro(falta);
  const maior = Math.max(...Object.values(c.g));
  el('fil').replaceChildren(...Object.entries(c.g).flatMap(([k, v]) => [cria('span', { texto: TINTA[k][1 + L] }), cria('i', { style: `width:${100 * v / maior}%;background:${TINTA[k][0]}` }), cria('b', { texto: num(v) + ' g' })]));
  const rolos = Object.entries(c.g).reduce((x, [k, v]) => x + (k === 'amarelo' ? 0 : Math.ceil(v * 1.1 / 1000)), 0), um = Math.ceil(c.kg * 1.1);
  el('rolos').textContent = t(`Nas quatro cores principais são ${rolos} rolos de 1 kg, e sobra bastante. A tampa amarela da rede usa qualquer resto. Numa cor só, ${um === 1 ? 'basta 1 rolo' : `bastam ${um}`}. O custo total conta só o que vai nas peças, não os rolos inteiros.`, `In the four main colors that is ${rolos} spools of 1 kg, with plenty left over. The yellow mains cover can use any scraps. In a single color, ${um === 1 ? '1 spool is' : `${um} are`} enough. The total cost counts only what goes into the parts, not full spools.`);
  const gb = PECAS.filter(p => String(p[2]).startsWith('P')).reduce((x, p) => x + p[1] * (+String(p[2]).split('*')[1] || 1), 0);
  el('mais').replaceChildren(...[t(`Uma bomba impressa, com ${num(gb)} g de PETG`, `One printed pump, ${num(gb)} g of PETG`), t('Um rolamento 608', 'One 608 bearing'), t('De 65 a 100 cm de mangueira', '65 to 100 cm of tube'), t('Um frasco de 250 ml', 'One 250 ml bottle'), t('Meia folha: cada folha impressa segura dois frascos', 'Half a leaf: each printed leaf holds two bottles')].map(x => cria('li', { texto: x })));
  copia.texto = `DrinkAi, ${c.P} ${t('sabores', 'flavors')}\n` + l.filter(i => !est.tem[i.id]).map(i => `- ${num(i.q, i.u === 'kg' ? 1 : 0)} ${i.u} ${i.n}`).join('\n')
    + '\n' + t('Cortes da mangueira, em cm', 'Tube cuts, in cm') + ':\n' + c.cm.map((_, a) => `${t('Andar', 'Floor')} ${a + 1}: ` + est.b[a].map((x, i) => x ? `${i + 1}=${CORTE[a][i]}` : '').filter(Boolean).join(', ')).join('\n');
}
function copia() {}
el('etq').onclick = () => { est.e = !est.e; mostra(); };
el('copia').onclick = async () => { let certo = true; try { await navigator.clipboard.writeText(copia.texto); } catch { certo = false; } el('ok').textContent = certo ? t('Copiada.', 'Copied.') : t('O navegador não deixou copiar.', 'The browser did not allow copying.'); setTimeout(() => { el('ok').textContent = ''; }, 3000); };
mostra();
})();
