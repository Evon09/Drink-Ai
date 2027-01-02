/* Página Materiais. As quantidades, lojas e preços estão em compras.js, e o arquivo de planilha sai de planilha.js. */
(() => {
const L = window.lingua === 'en' ? 1 : 0, t = (pt, en) => L ? en : pt, x = v => Array.isArray(v) ? v[L] : v, el = i => document.getElementById(i);
const { CORTE, LOJAS, GRUPOS, PAIS, itens, pecas, conta } = COMPRAS;
const num = (n, c = 0) => n.toLocaleString(L ? 'en' : 'pt-BR', { minimumFractionDigits: c, maximumFractionDigits: c });
const COR = ['#c98a00', '#3aa655', '#f08a24', '#7b4fc4', '#e3476b', '#2f9fd0', '#d9c21c', '#8a4b2a', '#5cc9a7', '#b0002c'];
const TINTA = { branco: ['#f6f9fa', 'Branco', 'White'], agua: ['#2fb4cc', 'Azul-água', 'Aqua'], translucido: ['#a5e6f2', 'Azul translúcido', 'Clear blue'], verde: ['#8cc56a', 'Verde', 'Green'] };

let est = { a: 1, b: [0, 1, 2].map(() => Array(10).fill(true)), e: false, l: false, u: false, tem: {} };
try { const g = JSON.parse(localStorage.getItem('drinkai.materiais')); if (g?.b?.length === 3 && g.a >= 1 && g.a <= 3) est = { ...est, ...g }; } catch { /* começa do zero */ }
est.d = !!window.fonte?.dentro;                              // fonte dentro do rodapé, na versão 7
const guarda = () => { try { localStorage.setItem('drinkai.materiais', JSON.stringify(est)); } catch { /* sem armazenamento */ } };

// Linhas da tabela. Itens com pai (cores do filamento, plugues brancos, colas) viram uma linha só
function lista(c) {
  const r = [];
  for (const i of itens(est)) {
    const q = i.q(c); if (!q) continue;
    const pac = i.pacotes(c), f = { i, q, pac, e: pac * i.e }, ja = i.pai && r.find(l => l.id === i.pai);
    if (ja) { ja.f.push(f); ja.e += f.e; } else r.push({ id: i.pai ?? i.id, g: x(GRUPOS[i.g]), n: x(i.pai ? PAIS[i.pai][0] : i.n), o: x(i.pai ? PAIS[i.pai][1] : i.o), pai: i.pai, f: [f], e: f.e });
  }
  for (const l of r) l.q = l.id === 'petg' ? num(l.f.reduce((s, f) => s + f.pac, 0)) + ' kg' : l.pai ? t('kit', 'set') : num(l.f[0].q) + ' ' + x(l.f[0].i.u);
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
const euro = v => '€ ' + num(v, v < 10 ? 2 : 0);
// Onde comprar: loja com link, tamanho do pacote, ou o aviso de que o preço é estimativa
const vem = f => f.i.k > 1 ? t(`, pacote de ${f.i.k}`, `, pack of ${f.i.k}`) : '';
function onde(l) {
  const s = cria('span', { class: 'lj' });
  if (!l.pai) { const f = l.f[0]; s.append(...(f.i.link ? [cria('a', { href: f.i.link, target: '_blank', rel: 'noopener', 'aria-label': `${l.n}: ${x(LOJAS[f.i.l][0])}`, texto: x(LOJAS[f.i.l][0]) }), vem(f)] : [cria('em', { texto: t('Preço estimado', 'Estimated price') }), vem(f)])); return s; }
  l.f.forEach((f, k) => s.append(k ? ' · ' : x(LOJAS[f.i.l][0]) + ': ', cria('a', { href: f.i.link, target: '_blank', rel: 'noopener', texto: x(f.i.n).replace(/ ?JST-XH ?/, ' ').replace(/^PETG | PETG$/, '') }), l.id === 'xh' ? ` (${num(f.q)})` : ''));
  return s;
}

function mostra() {
  guarda();
  const c = conta(est), l = lista(c), falta = l.reduce((s, i) => s + (est.tem[i.id] ? 0 : i.e), 0);
  el('andares').replaceChildren(...[1, 2, 3].map(n => { const b = cria('button', { 'aria-pressed': n === est.a, id: 'a' + n, texto: n === 1 ? t('1 andar', '1 floor') : t(`${n} andares`, `${n} floors`) }); b.onclick = () => { est.a = n; mostra(); el('a' + n).focus(); }; return b; }));
  el('res').replaceChildren(
    dado(t('Sabores', 'Flavors'), num(c.P), t('de 250 ml cada', '250 ml each')),
    dado(t('Mangueira', 'Tube'), num(c.m, 1) + ' m', t(`compre ${c.compra} m`, `buy ${c.compra} m`)),
    dado(t('Filamento', 'Filament'), num(c.kg, 1) + ' kg', 'PETG'),
    dado(t('Custo total', 'Total cost'), euro(l.reduce((s, i) => s + i.e, 0)), t('sem o frete', 'before shipping')));
  el('aneis').replaceChildren(...Array.from({ length: est.a }, (_, a) => anel(a, c)));
  el('dentro').setAttribute('aria-pressed', est.d); el('comdentro').hidden = !est.d; document.querySelectorAll('.comfora,.comdentro').forEach(e => { e.hidden = e.className === 'comfora' ? est.d : !est.d; }); el('etq').setAttribute('aria-pressed', !!est.e); el('luz').setAttribute('aria-pressed', c.luz); el('luz').disabled = est.a > 2; el('semluz').hidden = est.a < 3; el('uma').setAttribute('aria-pressed', !!est.u);
  const linhas = []; let g = '';
  for (const i of l) {
    if (i.g !== g) linhas.push(cria('tr', {}, cria('th', { class: 'g', colspan: 4, scope: 'rowgroup', texto: g = i.g })));
    const k = cria('input', { type: 'checkbox', id: 't-' + i.id, 'aria-label': t('Já tenho: ', 'I have: ') + i.n }); k.checked = !!est.tem[i.id];
    k.onchange = () => { est.tem[i.id] = k.checked; mostra(); el('t-' + i.id).focus(); };
    linhas.push(cria('tr', { class: k.checked ? 'tem' : '' }, cria('td', {}, cria('label', {}, k)), cria('td', {}, cria('b', { texto: i.n }), cria('span', { texto: i.o }), ...(i.f[0].i.a ? [cria('span', { class: 'av', texto: x(i.f[0].i.c) })] : []), onde(i)), cria('td', { class: 'q', texto: i.q }), cria('td', { class: 'e', texto: num(i.e, 2) })));
  }
  el('lista').replaceChildren(...linhas); el('total').textContent = euro(falta);
  const maior = Math.max(...Object.values(c.g));
  el('fil').replaceChildren(...Object.entries(c.g).flatMap(([k, v]) => [cria('span', { texto: TINTA[k][1 + L] }), cria('i', { style: `width:${100 * v / maior}%;background:${TINTA[k][0]}` }), cria('b', { texto: num(v) + ' g' })]));
  const rolos = Object.entries(c.g).reduce((x, [, v]) => x + Math.ceil(v * 1.1 / 1000), 0), um = Math.ceil(c.kg * 1.1);
  el('rolos').textContent = t(`Nas quatro cores são ${rolos} rolos de 1 kg, e sobra bastante. Numa cor só, ${um === 1 ? 'basta 1 rolo' : `bastam ${um}`}: use o botão da lista de compras para ver a diferença.`, `In the four colors that is ${rolos} spools of 1 kg, with plenty left over. In a single color, ${um === 1 ? '1 spool is' : `${um} are`} enough: use the button on the shopping list to see the difference.`);
  const gb = pecas(est).filter(p => String(p[2]).startsWith('P')).reduce((x, p) => x + p[1] * (+String(p[2]).split('*')[1] || 1), 0);
  el('mais').replaceChildren(...[t(`Uma bomba impressa, com ${num(gb)} g de PETG`, `One printed pump, ${num(gb)} g of PETG`), t('Um rolamento 608', 'One 608 bearing'), t('De 65 a 100 cm de mangueira', '65 to 100 cm of tube'), t('Um frasco de 250 ml', 'One 250 ml bottle'), t('Meia folha: cada folha impressa segura dois frascos', 'Half a leaf: each printed leaf holds two bottles')].map(x => cria('li', { texto: x })));
  copia.texto = `DrinkAi, ${c.P} ${t('sabores', 'flavors')}\n` + l.filter(i => !est.tem[i.id]).flatMap(i => i.f).map(f => `- ${f.i.u === 'kg' ? f.pac : num(f.q)} ${x(f.i.u)} ${x(f.i.n)}${f.i.link ? ': ' + f.i.link : ''}`).join('\n')
    + '\n' + t('Cortes da mangueira, em cm', 'Tube cuts, in cm') + ':\n' + c.cm.map((_, a) => `${t('Andar', 'Floor')} ${a + 1}: ` + est.b[a].map((x, i) => x ? `${i + 1}=${CORTE[a][i]}` : '').filter(Boolean).join(', ')).join('\n');
}
function copia() {}
el('dentro').onclick = () => window.fonte.troca();
el('etq').onclick = () => { est.e = !est.e; mostra(); };
el('luz').onclick = () => { est.l = !est.l; mostra(); };
el('uma').onclick = () => { est.u = !est.u; mostra(); };
const diz = s => { el('ok').textContent = s; setTimeout(() => { el('ok').textContent = ''; }, 4000); };
el('baixa').onclick = () => {
  const a = cria('a', { download: planilha.nome(L), href: URL.createObjectURL(new Blob([planilha(est, L)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })) });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); diz(t('Planilha pronta.', 'Spreadsheet ready.'));
};
el('copia').onclick = async () => { let certo = true; try { await navigator.clipboard.writeText(copia.texto); } catch { certo = false; } diz(certo ? t('Copiada.', 'Copied.') : t('O navegador não deixou copiar.', 'The browser did not allow copying.')); };
mostra();
})();
