/* Faz a lista de compras em .xlsx dentro do navegador, sem servidor. Os itens e as contas vêm de compras.js.
   planilha(est, en) devolve os bytes do arquivo. est é o mesmo estado da página: a andares, b bombas, e etiquetas, l tampa de luzes, u uma cor só, tem o que a pessoa já tem.
   As células levam a fórmula e também o valor, para o arquivo abrir certo até em quem não recalcula. */
(raiz => {
const C = typeof module === 'object' ? require('./compras.js') : raiz.COMPRAS;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const LETRA = n => (n > 25 ? LETRA(Math.floor(n / 26) - 1) : '') + String.fromCharCode(65 + n % 26);

// ---------------- zip sem compressão
const TAB = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc = b => { let c = ~0; for (const x of b) c = TAB[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; };
function zip(arquivos) {
  const te = new TextEncoder(), partes = [], indice = []; let pos = 0;
  const cab = (assina, campos) => { const v = new DataView(new ArrayBuffer(4 + campos.reduce((s, [t]) => s + t, 0))); v.setUint32(0, assina, true); let p = 4; for (const [t, x] of campos) { t === 2 ? v.setUint16(p, x, true) : v.setUint32(p, x, true); p += t; } return new Uint8Array(v.buffer); };
  for (const [nome, texto] of arquivos) {
    const n = te.encode(nome), d = te.encode(texto), comum = [[2, 20], [2, 0x800], [2, 0], [2, 0], [2, 0x5d9c], [4, crc(d)], [4, d.length], [4, d.length], [2, n.length], [2, 0]];
    indice.push(cab(0x02014b50, [[2, 20], ...comum, [2, 0], [2, 0], [2, 0], [4, 0], [4, pos]]), n);
    const c = cab(0x04034b50, comum); partes.push(c, n, d); pos += c.length + n.length + d.length;
  }
  const tam = indice.reduce((s, x) => s + x.length, 0); partes.push(...indice, cab(0x06054b50, [[2, 0], [2, 0], [2, arquivos.length], [2, arquivos.length], [4, tam], [4, pos], [2, 0]]));
  const r = new Uint8Array(partes.reduce((s, x) => s + x.length, 0)); let p = 0; for (const x of partes) { r.set(x, p); p += x.length; } return r;
}

// ---------------- estilos: cada combinação vira um número
function estilos() {
  const fontes = [], fundos = ['<fill><patternFill patternType="none"/></fill>', '<fill><patternFill patternType="gray125"/></fill>'], bordas = ['<border><left/><right/><top/><bottom/><diagonal/></border>'], nums = [], xfs = [];
  const acha = (l, x) => { const i = l.indexOf(x); return i < 0 ? l.push(x) - 1 : i; };
  const de = ({ negrito, tam = 10, cor = '173540', sub, fundo, fio, num, quebra = 1, alinha, meio, recuo }) => {
    const f = acha(fontes, `<font>${negrito ? '<b/>' : ''}${sub ? '<u/>' : ''}<sz val="${tam}"/><color rgb="FF${cor}"/><name val="Arial"/><family val="2"/></font>`);
    const p = fundo ? acha(fundos, `<fill><patternFill patternType="solid"><fgColor rgb="FF${fundo}"/><bgColor indexed="64"/></patternFill></fill>`) : 0;
    const b = fio ? acha(bordas, `<border><left/><right/><top/><bottom style="thin"><color rgb="FFC6E0E8"/></bottom><diagonal/></border>`) : 0;
    const n = num ? 164 + acha(nums, num) : 0;
    return acha(xfs, `<xf numFmtId="${n}" fontId="${f}" fillId="${p}" borderId="${b}" xfId="0"${n ? ' applyNumberFormat="1"' : ''} applyFont="1"${p ? ' applyFill="1"' : ''}${b ? ' applyBorder="1"' : ''} applyAlignment="1"><alignment${alinha || recuo ? ` horizontal="${alinha ?? 'left'}"` : ''} vertical="${meio ? 'center' : 'top'}"${quebra ? ' wrapText="1"' : ''}${recuo ? ' indent="1"' : ''}/></xf>`);
  };
  de({ quebra: 0 });
  const xml = () => `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">`
    + (nums.length ? `<numFmts count="${nums.length}">${nums.map((n, i) => `<numFmt numFmtId="${164 + i}" formatCode="${esc(n)}"/>`).join('')}</numFmts>` : '')
    + `<fonts count="${fontes.length}">${fontes.join('')}</fonts><fills count="${fundos.length}">${fundos.join('')}</fills><borders count="${bordas.length}">${bordas.join('')}</borders>`
    + `<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${xfs.length}">${xfs.join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>`
    + `<dxfs count="1"><dxf><font><color rgb="FF9AAEB5"/></font></dxf></dxfs></styleSheet>`;
  return { de, xml };
}

function planilha(est, en) {
  const L = en ? 1 : 0, t = (pt, i) => L ? i : pt, x = v => Array.isArray(v) ? v[L] : v, c = C.conta(est), E = estilos(), soltas = [], ondeSolta = new Map();
  const solta = s => { if (!ondeSolta.has(s)) ondeSolta.set(s, soltas.push(s) - 1); return ondeSolta.get(s); };
  const AMARELO = 'FFF6C8', AZUL = '0000FF', AGUA = 'A9E2F0', CLARO = 'E6F5F9', EUR = '#,##0.00\\ "€"';
  const S = { titulo: { negrito: 1, tam: 16, quebra: 0 }, nota: { cor: '46656F', quebra: 0 }, notaq: { cor: '46656F' }, cab: { negrito: 1, fundo: AGUA, meio: 1, recuo: 1 }, cabd: { negrito: 1, fundo: AGUA, meio: 1, alinha: 'right' }, cabc: { negrito: 1, fundo: AGUA, meio: 1, alinha: 'center' },
    txt: { fio: 1, recuo: 1 }, forte: { fio: 1, negrito: 1, recuo: 1 }, avisa: { fio: 1, negrito: 1, cor: 'A65300', recuo: 1 }, n: { fio: 1, alinha: 'right', num: '0' }, nn: { fio: 1, alinha: 'right' }, n1: { fio: 1, alinha: 'right', num: '0.0' }, n2: { fio: 1, alinha: 'right', num: '0.00' }, eur: { fio: 1, alinha: 'right', num: EUR }, eurf: { fio: 1, negrito: 1, alinha: 'right', num: EUR },
    entra: { fio: 1, fundo: AMARELO, cor: AZUL, alinha: 'right' }, entrac: { fio: 1, fundo: AMARELO, cor: AZUL, alinha: 'center' }, entrae: { fio: 1, fundo: AMARELO, cor: AZUL, alinha: 'right', num: EUR }, preco: { fio: 1, cor: AZUL, alinha: 'right', num: EUR }, dado: { fio: 1, cor: AZUL, alinha: 'right' }, link: { fio: 1, cor: '0B6E8A', sub: 1, recuo: 1 },
    total: { negrito: 1, fundo: CLARO, recuo: 1 }, totald: { negrito: 1, fundo: CLARO, alinha: 'right' }, totale: { negrito: 1, tam: 12, fundo: CLARO, alinha: 'right', num: EUR }, totaln: { negrito: 1, fundo: CLARO, alinha: 'right', num: '0' }, totalg: { negrito: 1, fundo: CLARO, alinha: 'right', num: '0.00' } };
  const nova = (nome, cols) => ({ nome, cols, cel: new Map(), alt: {}, une: [], links: [], valida: [], cinza: [], extra: {} });
  const poe = (f, onde, v, s = 'txt') => f.cel.set(onde, { v, s });
  const linha = (f, l, i0, vs, s) => vs.forEach((v, i) => v !== undefined && poe(f, LETRA(i0 + i) + l, v, Array.isArray(s) ? s[i] : s));
  const F = (f, v) => ({ f, v });

  const N = { res: t('Resumo', 'Summary'), com: t('Compras', 'Shopping'), man: t('Mangueira', 'Tube'), fil: t('Filamento', 'Filament') };
  const nome = { F: t('Andares', 'Floors'), P: t('Bombas', 'Pumps'), T: t('Etiquetas', 'BottleTags'), Z: t('TampaDeLuzes', 'LightLid'), M: t('Metros', 'TubeMetres'), C: t('CoresFilamento', 'FilamentColors'), KT: t('KgTotal', 'KgTotal'), KB: t('KgBranco', 'KgWhite'), KA: t('KgAzul', 'KgBlue'), KC: t('KgTransparente', 'KgClear'), KV: t('KgVerde', 'KgGreen') };
  const SIM = t('Sim', 'Yes'), NAO = t('Não', 'No'), form = s => s.replace(/\{(\w+)\}/g, (_, k) => k === 'E' ? `${nome.T}="${SIM}"` : k === 'L' ? `AND(${nome.Z}="${SIM}",${nome.F}<3)` : nome[k]);

  // ---------------- mangueira
  const fm = nova(N.man, [11, 13, ...Array(10).fill(6), 10, 10]);
  poe(fm, 'A1', t('Mangueira e bombas', 'Tube and pumps'), 'titulo');
  poe(fm, 'A2', t('Escreva 1 onde vai ter bomba e 0 onde não vai. Os andares que você não usa ficam cinza e não entram na conta.', 'Type 1 where there will be a pump and 0 where there will not. Floors you do not use turn gray and are left out.'), 'nota');
  poe(fm, 'A3', t('Cada corte é um pedaço só, do fundo do frasco até o bico, já com cerca de 20% de sobra.', 'Each cut is a single piece, from the bottom of the bottle to the spout, with about 20% to spare.'), 'nota');
  linha(fm, 5, 0, [t('Andar', 'Floor'), '', ...Array.from({ length: 10 }, (_, i) => i + 1), t('Bombas', 'Pumps'), t('Metros', 'Metres')], ['cab', 'cab', ...Array(10).fill('cabc'), 'cabd', 'cabd']);
  for (let a = 0; a < 3; a++) {
    const u = 6 + 2 * a, k = u + 1, vale = a ? `(${nome.F}>${a})*` : '', tem = a < c.F;
    linha(fm, u, 0, [a + 1, t('Tem bomba?', 'Pump?'), ...est.b[a].map(v => v ? 1 : 0)], ['forte', 'txt', ...Array(10).fill('entrac')]); linha(fm, k, 0, ['', t('Corte, em cm', 'Cut, in cm'), ...C.CORTE[a]], ['txt', 'txt', ...Array(10).fill('dado')]);
    poe(fm, 'M' + u, F(`${vale}SUM(C${u}:L${u})`, tem ? est.b[a].filter(Boolean).length : 0), 'nn'); poe(fm, 'N' + u, '', 'txt'); poe(fm, 'M' + k, '', 'txt'); poe(fm, 'N' + k, F(`${vale}SUMPRODUCT(C${u}:L${u},C${k}:L${k})/100`, tem ? c.cm[a] / 100 : 0), 'n2');
    fm.valida.push([`C${u}:L${u}`, 'list', '"1,0"', t('Só 1 ou 0', 'Only 1 or 0')]); if (a) fm.cinza.push([`A${u}:N${k}`, `${nome.F}<${a + 1}`]);
  }
  linha(fm, 12, 0, ['Total', ...Array(11).fill(''), F('SUM(M6:M11)', c.P), F('SUM(N6:N11)', c.m)], ['total', ...Array(11).fill('total'), 'totaln', 'totalg']);
  fm.extra = { congela: [0, 5] };

  // ---------------- filamento: cada cor é uma soma de peças vezes quantas a máquina leva
  const ff = nova(N.fil, [18, 9, 9, 10, 9, 9, 9, 9, 9, 10, 10, 10, 13]), QUE = ['1', 'F', 'cima', 'P', 'folhas', 'longos', 'medios', 'gomos', 'E', 'L'], coef = {};
  for (const [cor, g, k] of C.PECAS) { const [q, m = 1] = typeof k === 'number' ? ['1', k] : k.split('*'); (coef[cor] ??= Array(QUE.length).fill(0))[QUE.indexOf(q)] += g * m; }
  poe(ff, 'A1', t('Filamento PETG', 'PETG filament'), 'titulo');
  poe(ff, 'A2', t('Gramas das peças já impressas, tiradas do modelo 3D. Aqui não precisa mudar nada.', 'Grams of the printed parts, taken from the 3D model. Nothing to change here.'), 'nota');
  poe(ff, 'A3', t('A tampa amarela da rede usa qualquer resto de filamento.', 'The yellow mains cover can use any scrap of filament.'), 'nota');
  linha(ff, 5, 0, [t('Cor', 'Color'), ...(L ? ['Fixed', 'Per floor', 'Per extra floor', 'Per pump', 'Per leaf', 'Per long leaf', 'Per mid leaf', 'Per bamboo segment', 'Per tagged bottle', 'With the light lid', 'Grams', 'Kg with 10% waste'] : ['Fixo', 'Por andar', 'Por andar a mais', 'Por bomba', 'Por folha', 'Por folha longa', 'Por folha média', 'Por gomo de bambu', 'Por frasco com etiqueta', 'Com a tampa de luzes', 'Gramas', 'Kg com 10% de perdas'])], ['cab', ...Array(12).fill('cabd')]);
  const pares = a => `(${[0, 2, 4, 6, 8].map(i => `(${N.man}!${LETRA(2 + i)}${6 + 2 * a}+${N.man}!${LETRA(3 + i)}${6 + 2 * a}>0)`).join('+')})`;
  linha(ff, 6, 0, [t('Quantos', 'How many'), 1, F(nome.F, c.F), F(`${nome.F}-1`, c.cima), F(nome.P, c.P), F(`${pares(0)}+G6+H6`, c.folhas), F(`IF(${nome.F}>1,${pares(1)},0)`, c.longos), F(`IF(${nome.F}>2,${pares(2)},0)`, c.medios), F(`MAX(0,${nome.F}-2)`, c.gomos), F(`IF(${form('{E}')},${nome.P},0)`, c.E), F(`IF(${form('{L}')},1,0)`, c.L), '', ''], ['forte', ...Array(10).fill('nn'), 'txt', 'txt']);
  const CORES = { branco: ['Branco', 'White'], agua: ['Azul', 'Blue'], translucido: ['Transparente', 'Clear'], verde: ['Verde', 'Green'], amarelo: ['Amarelo', 'Yellow'] };
  Object.keys(coef).forEach((k, i) => { const l = 7 + i; linha(ff, l, 0, [x(CORES[k]), ...coef[k].map(v => +v.toFixed(3)), F(`SUMPRODUCT(B${l}:K${l},B$6:K$6)`, c.g[k]), F(`L${l}*1.1/1000`, c.g[k] * 1.1 / 1000)], ['forte', ...Array(10).fill('dado'), 'n', 'n2']); });
  linha(ff, 12, 0, ['Total', ...Array(10).fill(''), F('SUM(L7:L11)', c.kg * 1000), F('SUM(M7:M11)', c.kg * 1.1)], ['total', ...Array(10).fill('total'), 'totaln', 'totalg']);
  ff.extra = { congela: [1, 5] };

  // ---------------- compras
  const fc = nova(N.com, [16, 35, 36, 9, 9, 7, 9, 10, 11, 11, 13, 9, 13, 60]), n0 = 5; let l = n0; const compra = [0, 0, 0]; let soma = 0;
  poe(fc, 'A1', t('Lista de compras', 'Shopping list'), 'titulo');
  poe(fc, 'A2', t('Escreva em “Já tenho” o que você já tem. Para ver o pedido de uma loja só, use o filtro da coluna Loja.', 'Type what you already own under “Have”. To see the order for a single shop, use the filter on the Shop column.'), 'nota');
  linha(fc, 4, 0, L ? ['Group', 'Part', 'What it is for', 'Need', 'Have', 'Unit', 'Sold in', 'Packs to buy', 'Price per pack', 'Total', 'Shop', 'Link', 'Price', 'Watch out'] : ['Grupo', 'Peça', 'Para que serve', 'Precisa', 'Já tenho', 'Un.', 'Vem em', 'Pacotes a comprar', 'Preço do pacote', 'Total', 'Loja', 'Link', 'Preço', 'Cuidado'],
    ['cab', 'cab', 'cab', 'cabd', 'cabd', 'cab', 'cabd', 'cabd', 'cabd', 'cabd', 'cab', 'cab', 'cab', 'cab']);
  for (const i of C.ITENS) {
    const q = +i.q(c).toFixed(6), quer = i.id === 'petg-b' && c.uma ? ['PETG de uma cor só', 'PETG in a single color'] : i.n, tem = est.tem?.[i.pai ?? i.id] ? (i.u === 'kg' ? Math.ceil(q) : q) : 0, pac = i.pacotes(c, tem), v = pac * i.e;
    soma += v; compra[i.l] += v;
    linha(fc, l, 0, [x(C.GRUPOS[i.g]), x(quer), x(i.o), /^\d+$/.test(i.f) ? q : F(form(i.f), q), tem, x(i.u), i.k, F(`IF(D${l}>E${l},ROUNDUP((D${l}-E${l})/G${l},0),0)`, pac), i.e, F(`H${l}*I${l}`, v), x(C.LOJAS[i.l][0]), i.link ? t('abrir', 'open') : '', i.link ? t('visto', 'checked') : t('estimativa', 'estimate'), x(i.c ?? '')],
      ['txt', 'forte', 'txt', i.u === 'kg' ? 'n2' : 'nn', 'entra', 'txt', 'nn', 'nn', 'preco', 'eur', 'txt', i.link ? 'link' : 'txt', i.link ? 'txt' : 'avisa', 'txt']);
    if (i.link) fc.links.push(['L' + l, i.link]); l++;
  }
  const n1 = l - 1;
  linha(fc, l, 0, ['Total', ...Array(8).fill(''), F(`SUM(J${n0}:J${n1})`, soma), '', '', '', ''], ['total', ...Array(8).fill('total'), 'totale', 'total', 'total', 'total', 'total']);
  fc.cinza.push([`A${n0}:N${n1}`, `$H${n0}=0`]); fc.valida.push([`E${n0}:E${n1}`, 'decimal', '0', t('Um número, de 0 para cima', 'A number, 0 or more')]);
  fc.extra = { congela: [2, 4], filtro: `A4:N${n1}`, deitada: 1 };

  // ---------------- resumo
  const fr = nova(N.res, [30, 15, 19, 19, 13, 14]), [d0, d1] = C.VISTO.map(d => d.split('-')), data = L ? `${d0[2]} to ${d1[2]} December ${d1[0]}` : `${d0[2]} a ${d1[2]}/${d1[1]}/${d1[0]}`;
  poe(fr, 'A1', t('DrinkAi: o que comprar', 'DrinkAi: what to buy'), 'titulo');
  poe(fr, 'A2', t('Mude só as células amarelas, em qualquer aba. O resto se calcula sozinho.', 'Change only the yellow cells, on any sheet. The rest works itself out.'), 'nota');
  poe(fr, 'A3', t(`Preços vistos de ${data}, com IVA. Onde diz “estimativa”, ninguém conferiu na loja.`, `Prices seen from ${data}, VAT included. Where it says “estimate”, nobody has checked a shop.`), 'nota');
  linha(fr, 5, 0, [t('Sua máquina', 'Your machine'), '', '', '', '', ''], 'cab');
  const par = (li, a, v, s, o) => { poe(fr, 'A' + li, a, 'forte'); poe(fr, 'B' + li, v, s); poe(fr, 'C' + li, o, 'txt'); for (const k of 'DEF') poe(fr, k + li, '', 'txt'); fr.une.push(`C${li}:F${li}`); };
  par(6, t('Andares', 'Floors'), c.F, 'entra', t('1, 2 ou 3. Cada um leva até 10 sabores', '1, 2 or 3. Each one holds up to 10 flavors'));
  par(7, t('Etiquetas nos frascos', 'Bottle tags'), c.tag ? SIM : NAO, 'entra', t(`${SIM} ou ${NAO}. São opcionais: a máquina reconhece cada frasco`, `${SIM} or ${NAO}. Optional: the machine recognizes each bottle`));
  par(8, t('Tampa de luzes', 'Light lid'), est.l ? SIM : NAO, 'entra', t(`${SIM} ou ${NAO}. É opcional, e só serve com um ou dois andares`, `${SIM} or ${NAO}. Optional, and only for one or two floors`));
  par(9, t('Cores de filamento', 'Filament colors'), c.uma ? 1 : 4, 'entra', t('4 ou 1. Com uma cor só, sobra menos e sai mais barato', '4 or 1. A single color wastes less and costs less'));
  par(10, t('Sabores', 'Flavors'), F(nome.P, c.P), 'nn', t('Escolha as bombas na aba Mangueira', 'Pick the pumps on the Tube sheet'));
  par(11, t('Mangueira, em metros', 'Tube, in metres'), F(nome.M, c.m), 'n1', t('Soma dos cortes. A lista compra um pouco mais', 'Sum of the cuts. The list buys a little more'));
  par(12, t('Filamento, em kg', 'Filament, in kg'), F(nome.KT, c.kg * 1.1), 'n1', t('Com 10% de perdas', 'With 10% waste'));
  linha(fr, 14, 0, L ? ['Shop', 'Parts', 'Shipping, if you pay it', 'Free shipping from', 'Shipping', 'Total'] : ['Loja', 'Peças', 'Frete, se pagar', 'Frete grátis a partir de', 'Frete', 'Total'], ['cab', ...Array(5).fill('cabd')]);
  let geral = 0, fretes = 0;
  C.LOJAS.forEach(([n, fre, gra], k) => {
    const li = 15 + k, v = compra[k], paga = v === 0 || (gra > 0 && v >= gra) ? 0 : fre; geral += v + paga; fretes += paga;
    poe(fr, 'A' + li, k === 2 ? t('Outras lojas', 'Other shops') : x(n), 'forte');
    poe(fr, 'B' + li, k === 2 ? F(`${N.com}!J${l}-SUM(B15:B16)`, v) : F(`SUMIFS(${N.com}!J${n0}:J${n1},${N.com}!K${n0}:K${n1},A${li})`, v), 'eur'); poe(fr, 'C' + li, fre, 'entrae'); poe(fr, 'D' + li, gra || '', 'entrae');
    poe(fr, 'E' + li, F(`IF(B${li}<0.005,0,IF(AND(D${li}>0,B${li}>=D${li}),0,C${li}))`, paga), 'eur'); poe(fr, 'F' + li, F(`B${li}+E${li}`, v + paga), 'eur');
  });
  linha(fr, 18, 0, ['Total', F('SUM(B15:B17)', soma), '', '', F('SUM(E15:E17)', fretes), F('SUM(F15:F17)', geral)], ['total', 'totale', 'total', 'total', 'totale', 'totale']);
  linha(fr, 20, 0, [t('Antes de comprar', 'Before you buy'), '', '', '', '', ''], 'cab');
  (L ? ['Start with two or three pumps if you like: type 0 for the others on the Tube sheet.', 'Shipping for the other shops is left at zero. Type it in once you know which ones you will use.', 'Prices and stock change. Check the cart before you pay.', 'The electronics count assumes whole packs, so some parts are left over as spares.', 'Have an electrician check the mains wiring before you plug it in for the first time.', 'This machine has not been built or tested yet. Measure one of each part before you order many.']
    : ['Dá para começar com duas ou três bombas: escreva 0 nas outras, na aba Mangueira.', 'O frete das outras lojas está em zero. Escreva o valor quando souber em quais vai comprar.', 'Preço e estoque mudam. Confira no carrinho antes de pagar.', 'A conta usa pacotes inteiros, então algumas peças sobram como reserva.', 'Peça a um eletricista para conferir a ligação da rede antes de pôr na tomada pela primeira vez.', 'A máquina ainda não foi montada nem testada. Meça uma peça de cada antes de comprar muitas.'])
    .forEach((s, k) => { poe(fr, 'A' + (21 + k), s, 'txt'); for (const q of 'BCDEF') poe(fr, q + (21 + k), '', 'txt'); fr.une.push(`A${21 + k}:F${21 + k}`); });
  fr.valida.push(['B6', 'list', '"1,2,3"', '1, 2, 3'], ['B7:B8', 'list', `"${SIM},${NAO}"`, `${SIM}, ${NAO}`], ['B9', 'list', '"4,1"', '4, 1']);

  // ---------------- arquivo
  const folhas = [fr, fc, fm, ff], nomes = [[nome.F, `${N.res}!$B$6`], [nome.T, `${N.res}!$B$7`], [nome.Z, `${N.res}!$B$8`], [nome.C, `${N.res}!$B$9`], [nome.P, `${N.man}!$M$12`], [nome.M, `${N.man}!$N$12`], [nome.KT, `${N.fil}!$M$12`], [nome.KB, `${N.fil}!$M$7`], [nome.KA, `${N.fil}!$M$8`], [nome.KC, `${N.fil}!$M$9`], [nome.KV, `${N.fil}!$M$10`]];
  const NS = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"', X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', PR = 'http://schemas.openxmlformats.org/package/2006', OR = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const xmlFolha = (f, i) => {
    const porLinha = new Map(); let maior = 0;
    for (const [onde, d] of f.cel) { const [, co, li] = onde.match(/^([A-Z]+)(\d+)$/), n = [...co].reduce((s, q) => s * 26 + q.charCodeAt(0) - 64, 0); maior = Math.max(maior, n); if (!porLinha.has(+li)) porLinha.set(+li, []); porLinha.get(+li).push([n, onde, d]); }
    const cel = (onde, { v, s }) => { const e = E.de(S[s]); if (v === '') return `<c r="${onde}" s="${e}"/>`; if (typeof v === 'object') return `<c r="${onde}" s="${e}"><f>${esc(v.f)}</f><v>${+v.v.toFixed(9)}</v></c>`; return typeof v === 'number' ? `<c r="${onde}" s="${e}"><v>${v}</v></c>` : `<c r="${onde}" s="${e}" t="s"><v>${solta(v)}</v></c>`; };
    // altura: linhas de texto que cabem na largura de cada coluna
    const alto = cs => { const n = Math.max(...cs.map(([k, onde, { v, s }]) => typeof v !== 'string' || S[s].quebra === 0 ? 1 : v.split(' ').reduce(([ls, w], p) => w + p.length + 1 > larg(onde, k) ? [ls + 1, p.length] : [ls, w + p.length + 1], [1, -1])[0])); return cs.some(([, , d]) => d.s === 'titulo') ? 24 : 4 + 13 * n; };
    const larg = (onde, k) => { const u = f.une.find(z => z.startsWith(onde + ':')); return 0.98 * (u ? f.cols.slice(k - 1).reduce((a, b) => a + b, 0) : f.cols[k - 1]); };
    const lis = [...porLinha].sort((a, b) => a[0] - b[0]).map(([li, cs]) => `<row r="${li}" ht="${alto(cs)}" customHeight="1">${cs.sort((a, b) => a[0] - b[0]).map(([, o, d]) => cel(o, d)).join('')}</row>`).join(''), { congela, filtro, deitada } = f.extra;
    const canto = congela && LETRA(congela[0]) + (congela[1] + 1), lado = congela && (congela[0] ? 'bottomRight' : 'bottomLeft');
    return X + `<worksheet ${NS}><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="A1:${LETRA(maior - 1)}${Math.max(...porLinha.keys())}"/><sheetViews><sheetView showGridLines="0"${i ? '' : ' tabSelected="1"'} workbookViewId="0">${congela ? `<pane${congela[0] ? ` xSplit="${congela[0]}"` : ''} ySplit="${congela[1]}" topLeftCell="${canto}" activePane="${lado}" state="frozen"/><selection pane="${lado}" activeCell="${canto}" sqref="${canto}"/>` : '<selection activeCell="B6" sqref="B6"/>'}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/>`
      + `<cols>${f.cols.map((w, k) => `<col min="${k + 1}" max="${k + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${lis}</sheetData>${filtro ? `<autoFilter ref="${filtro}"/>` : ''}`
      + (f.une.length ? `<mergeCells count="${f.une.length}">${f.une.map(u => `<mergeCell ref="${u}"/>`).join('')}</mergeCells>` : '')
      + f.cinza.map(([onde, q], k) => `<conditionalFormatting sqref="${onde}"><cfRule type="expression" dxfId="0" priority="${k + 1}"><formula>${esc(q)}</formula></cfRule></conditionalFormatting>`).join('')
      + (f.valida.length ? `<dataValidations count="${f.valida.length}">${f.valida.map(([onde, tipo, q, m]) => `<dataValidation type="${tipo}"${tipo === 'decimal' ? ' operator="greaterThanOrEqual"' : ''} allowBlank="1" showErrorMessage="1" errorTitle="DrinkAi" error="${esc(m)}" sqref="${onde}"><formula1>${esc(q)}</formula1></dataValidation>`).join('')}</dataValidations>` : '')
      + (f.links.length ? `<hyperlinks>${f.links.map(([onde], k) => `<hyperlink ref="${onde}" r:id="rId${k + 1}"/>`).join('')}</hyperlinks>` : '')
      + `<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="${deitada || f.cols.length > 6 ? 'landscape' : 'portrait'}" fitToWidth="1" fitToHeight="0"/></worksheet>`;
  };
  const corpo = folhas.map(xmlFolha), arq = [
    ['[Content_Types].xml', X + `<Types xmlns="${PR}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${folhas.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`],
    ['_rels/.rels', X + `<Relationships xmlns="${PR}/relationships"><Relationship Id="rId1" Type="${OR}/officeDocument" Target="xl/workbook.xml"/><Relationship Id="rId2" Type="${PR}/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`],
    ['docProps/core.xml', X + `<cp:coreProperties xmlns:cp="${PR}/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${esc(t('DrinkAi: o que comprar', 'DrinkAi: what to buy'))}</dc:title><dc:creator>DrinkAi</dc:creator></cp:coreProperties>`],
    ['xl/workbook.xml', X + `<workbook ${NS}><bookViews><workbookView xWindow="0" yWindow="0" windowWidth="24000" windowHeight="12000"/></bookViews><sheets>${folhas.map((f, i) => `<sheet name="${esc(f.nome)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets><definedNames>${[[`_xlnm._FilterDatabase`, `${N.com}!$A$4:$N$${n1}`, ' localSheetId="1" hidden="1"'], [`_xlnm.Print_Titles`, `${N.com}!$4:$4`, ' localSheetId="1"'], ...nomes].map(([n, r, a = '']) => `<definedName name="${n}"${a}>${r}</definedName>`).join('')}</definedNames><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`],
    ['xl/_rels/workbook.xml.rels', X + `<Relationships xmlns="${PR}/relationships">${folhas.map((_, i) => `<Relationship Id="rId${i + 1}" Type="${OR}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId8" Type="${OR}/styles" Target="styles.xml"/><Relationship Id="rId9" Type="${OR}/sharedStrings" Target="sharedStrings.xml"/></Relationships>`],
    ['xl/styles.xml', E.xml()],
    ['xl/sharedStrings.xml', X + `<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" uniqueCount="${soltas.length}">${soltas.map(s => `<si><t xml:space="preserve">${esc(s)}</t></si>`).join('')}</sst>`]];
  folhas.forEach((f, i) => { arq.push([`xl/worksheets/sheet${i + 1}.xml`, corpo[i]]); if (f.links.length) arq.push([`xl/worksheets/_rels/sheet${i + 1}.xml.rels`, X + `<Relationships xmlns="${PR}/relationships">${f.links.map(([, u], k) => `<Relationship Id="rId${k + 1}" Type="${OR}/hyperlink" Target="${esc(u)}" TargetMode="External"/>`).join('')}</Relationships>`]); });
  return zip(arq);
}
planilha.nome = en => en ? 'drinkai-shopping-list.xlsx' : 'drinkai-compras.xlsx';
if (typeof module === 'object') module.exports = planilha; else raiz.planilha = planilha;
})(globalThis);
