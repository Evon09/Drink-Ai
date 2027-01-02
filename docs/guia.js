/* Guia 3D do circuito: passo a passo, peças e máquina funcionando.
   Os textos estão em circuito-passos.js e circuito-pecas.js; o desenho, em circuito3d.js; as fotos, em fotos.js; os arquivos de impressão, em imprimir.js. */
(() => {
const DENTRO = !!window.fonte?.dentro, stl = id => imprime(id, DENTRO ? 7 : 9);   // DENTRO: a fonte vai no rodapé, e não numa caixa
const l = window.lingua === 'en' ? 1 : 0, L = a => Array.isArray(a) ? a[l] : a, $ = i => document.getElementById(i), T = (pt, en) => l ? en : pt;
const h = (tag, at, ...f) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(at ?? {})) if (k.startsWith('on')) e[k] = v; else if (v === true) e.setAttribute(k, ''); else if (v !== false && v != null) e.setAttribute(k, v); e.append(...f.flat(9).filter(x => x != null && x !== false)); return e; };
const estado = { dois: false, tag: false, luz: false, passo: PASSOS[0].id, feitos: [], ok: {} };
try { Object.assign(estado, JSON.parse(localStorage.getItem('drinkai.circuito') ?? '{}')); } catch { /* sem armazenamento */ }
/* quem troca de versão no meio do caminho cai no passo parecido da outra */
if (!PASSOS.some(p => p.id === estado.passo)) estado.passo = { saida: 'doze', testa: 'mede', fecha: 'jresto' }[estado.passo] ?? PASSOS[0].id;
const guarda = () => { try { localStorage.setItem('drinkai.circuito', JSON.stringify(estado)); } catch { /* sem armazenamento */ } };
const TESTES = { encaixa: '01-esp', jtorre: '02-motor', jandares: '04-lamina', jresto: '06-torre', topo: '05-chaves', cima: '08-dois-andares', confere: '09-maquina-completa', pfrascos: '11-etiquetas', ligaluz: '12-luzes' };
const painel = $('painel'), pe = $('pe'), trilho = $('trilho'), ficha = $('ficha'), botoes = $('botoes'), tocador = $('tocador');
let palco = null, aba = 'passos', peca = null, vez = null, baixo = false, solda = true, comPecas = false, tudo = false, lista = false;   // solda: a pessoa quer ver o lado da solda

const abertos = () => PASSOS.filter(p => !p.op || p.op.split(' ').every(k => estado[k]));
/* ligações soldadas: quem são os dois pinos e em que furo da placa cada um está. Tudo vem do modelo. */
const dados = () => palco ?? window.drinkaiLigacoes;
const LUGAR = { 'p.borne': ['Borne', 'Terminal'], 'p.fus': ['Fusível', 'Fuse'], 'p.buck': ['Conversor', 'Converter'], 'p.jump': ['Jumper dos 5 V', '5 V jumper'], 'p.esp': ['ESP32', 'ESP32'], 'p.drv': ['Driver', 'Driver'], 'p.cap': ['Capacitor', 'Capacitor'], 'd.drv': ['Driver', 'Driver'], 'd.cap': ['Capacitor', 'Capacitor'], 'd.motor': ['MOTOR', 'MOTOR'], 'd.hall': ['SENSOR', 'SENSOR'], 'l.m': ['Módulo', 'Module'], 'l.e': ['Entrada', 'Input'], 'l.s': ['Saída', 'Output'], 'l.p': ['Pente', 'Comb'], fonte: ['Fonte', 'Supply'] };
const PINO = { 'p.fus.a': ['entra', 'in'], 'p.fus.b': ['sai', 'out'], 'p.buck.in': 'IN+', 'p.buck.ing': 'IN−', 'p.buck.out': 'OUT+', 'p.buck.outg': 'OUT−', 'p.jump.a': ['pino 1', 'pin 1'], 'p.jump.b': ['pino 2', 'pin 2'], 'p.cap.+': ['perna +', '+ leg'], 'p.cap.-': ['perna − (listra)', '− leg (stripe)'], 'p.borne.-': '−', 'fonte.-': '−V', 'fonte.+': '+V', 'fonte.T': ['terra', 'earth'], 'p.esp.36': 'VP', 'p.esp.39': 'VN', 'p.esp.16': 'RX2', 'p.esp.17': 'TX2', 'p.esp.GNDd': 'GND' };
const lugar = k => { const g = k.replace(/\.[^.]+$/, ''); return L(LUGAR[g] ?? g.split('.')[1].toUpperCase()); };
function pino(k) {
  const n = k.split('.').pop(), q = PINO[k] ?? PINO[k.replace(/^d\.cap/, 'p.cap')]; if (q) return L(q);
  if (/^(p|d)\.drv\.GND2?$/.test(k)) return n === 'GND2' ? T('GND do lado do FLT', 'GND next to FLT') : T('GND do lado do VMOT', 'GND next to VMOT');
  if (/^p\.esp\.\d+$/.test(k)) return 'D' + n; if (/^l\.p\./.test(k)) return `${T('pino', 'pin')} ${dados().furo[k][0]} (${n[0] === 'G' ? 'GND' : n})`;
  return /^\d+$/.test(n) ? `${T('pino', 'pin')} ${n}` : n;
}
const nomePino = k => k[2] === '@' ? T(`trilha de ${dados().furo[k][3]}`, `${REDE[dados().furo[k][3]] ?? dados().furo[k][3]} track`) : `${lugar(k)}, ${pino(k)}`, furoDe = k => { const f = dados()?.furo[k]?.[0]; return /^[A-Z]\d+$/.test(f) ? f : ''; };
const REDE = { 'LAÇO': 'LOOP', 'Bobina A': 'Coil A', 'Bobina B': 'Coil B', Zero: 'Home switch' };
/* como se faz cada ligação. Nas placas com trilhas, cada uma vem em partes: ['t', furos…], ['j', de, até, corte em mm] ou ['r', de, até] */
const resistor = x => T('resistor de ', '') + (l ? x.replace(',', '.') + ' resistor' : x), GROSSO = T(' grossa', 'thick ');
function tipoDe([, , , x, partes]) {
  if (!partes) return x === 'g' ? T('fio grosso', 'thick wire') : x === 'p' ? T('ponte de solda, são vizinhos', 'solder bridge, side by side') : x === 'c' ? T('a própria perna do capacitor', 'the capacitor leg itself') : x ? resistor(x) : T('fio com capa', 'insulated wire');
  const g = x === 'g', tem = t => partes.some(q => q[0] === t), passos = partes.length === 1 && tem('t') && partes[0].length === 3 ? distancia(partes[0][1], partes[0][2]) : 0;
  if (tem('r')) return resistor(x); if (passos === 1) return T('ponte de solda, são vizinhos', 'solder bridge, side by side');
  return tem('j') ? (tem('t') ? T('trilha e jumper', 'track and jumper') : 'jumper') + (g ? T(', fio grosso', ', thick wire') : '') : l ? (g ? GROSSO : '') + 'track' : 'trilha' + (g ? GROSSO : '');
}
const distancia = (a, b) => Math.abs(a.charCodeAt(0) - b.charCodeAt(0)) + Math.abs(a.slice(1) - b.slice(1));
/* o caminho escrito: por que furos a trilha passa e onde entra o jumper */
const receita = id => (dados()?.lig[id]?.[4] ?? []).map(([t, ...f]) => t === 't' ? [T('Trilha ', 'Track '), f] : t === 'j' ? ['Jumper ', f.slice(0, 2), T(`, corte ${f[2]} mm`, `, cut ${f[2]} mm`)] : [T('Resistor por cima, ', 'Resistor on top, '), f]);
const escreve = id => { const q = receita(id); return q.length ? h('span', { class: 'rota' }, q.map(([t, f, fim]) => h('span', {}, t, h('b', {}, f.join(' → ')), fim ?? ''))) : ''; };
const soldadas = p => (p.liga ?? []).map(x => [x].flat()).filter(([, op]) => !op || estado[op]).map(([id]) => { const a = dados()?.lig[id]; return a && Object.assign([id, '', [a[2], REDE[a[2]] ?? a[2]], [nomePino(a[0]), nomePino(a[0])], [nomePino(a[1]), nomePino(a[1])]], { pinos: a.slice(0, 2), tipo: tipoDe(a) }); }).filter(Boolean);
const linhas = p => p.liga ? soldadas(p) : (typeof p.fio === 'function' ? p.fio(estado) : p.fio ?? []).filter(f => !f[5] || estado[f[5]]);
const rot = r => (r ?? []).map(o => ({ ...o, t: L(o.t) }));
const casa = (padrao, id) => palco?.fios(padrao).includes(id);

/* ---- fotos reais: na tira do passo, nas palavras do texto e ao passar o mouse no desenho */
const FOTO_DE = Object.entries(FOTOS).flatMap(([k, f]) => (f.m ?? []).map(q => [new RegExp('^' + q.replace(/[.[\]]/g, '\\$&').replace(/\*/g, '[^.]*') + '$'), k])), fotoDe = id => FOTO_DE.find(([re]) => re.test(id))?.[1];
const TERMOS = Object.entries(FOTOS).filter(([, f]) => f.t).map(([k, f]) => [k, new RegExp(`(?<![\\p{L}])(?:${f.t[l]})(?![\\p{L}])`, 'iu')]);
const espia = h('div', { id: 'espia', 'aria-hidden': 'true', hidden: true }); document.body.append(espia);
const imagem = (k, classe) => h('img', { src: `img/pecas/${k}.webp`, alt: L(FOTOS[k].n), class: classe, loading: 'lazy', decoding: 'async' });
/* janelinha ao lado do mouse; some sozinha quando o mouse sai */
function mostraEspia(x, y, ...f) {
  espia.replaceChildren(...f.filter(Boolean)); espia.hidden = false; const w = espia.offsetWidth, a = espia.offsetHeight;
  espia.style.transform = `translate(${x + 22 + w > innerWidth ? Math.max(8, x - w - 18) : x + 22}px,${Math.max(8, Math.min(innerHeight - a - 8, y - a / 2))}px)`;
}
const somEspia = () => { espia.hidden = true; };
const espiaFoto = (k, x, y) => mostraEspia(x, y, imagem(k), h('b', {}, L(FOTOS[k].n)), h('span', {}, L(FOTOS[k].e)));
const credito = k => { const f = FOTOS[k], fora = { target: '_blank', rel: 'noopener' }, lic = f.u ? f.l : T('domínio público', 'public domain'); return h('small', { class: 'cred' }, T('Foto: ', 'Photo: '), h('a', { href: f.f, ...fora }, f.a), ', ', f.u ? h('a', { href: f.u, ...fora }, lic) : lic, f.corte ? T(', recortada', ', cropped') : ''); };
const figura = k => h('figure', {}, imagem(k), h('figcaption', {}, h('b', {}, L(FOTOS[k].n)), h('span', {}, L(FOTOS[k].e)), FOTOS[k].dif && h('span', { class: 'dif' }, L(FOTOS[k].dif)), credito(k)));
function abreFoto(k) { somEspia(); solta(); abreFicha(figura(k)); palco?.mira(FOTOS[k].m); }
const comMouse = k => ({ onclick: () => abreFoto(k), onpointerenter: e => { if (e.pointerType === 'mouse') { espiaFoto(k, e.clientX, e.clientY); palco?.mira(FOTOS[k].m); } }, onpointerleave: () => { somEspia(); if (ficha.hidden) palco?.mira(null); } });
const tira = ks => ks?.length ? h('div', { class: 'fotos' }, ks.map(k => h('button', { type: 'button', ...comMouse(k) }, imagem(k), L(FOTOS[k].n)))) : '';
/* a primeira vez que o nome de uma peça aparece no passo, ele abre a foto */
function comFotos(texto, usadas) {
  const achados = []; for (const [k, re] of TERMOS) { if (usadas.has(k)) continue; const m = re.exec(texto); if (m && !achados.some(a => m.index < a.i + a.w.length && a.i < m.index + m[0].length)) { achados.push({ i: m.index, w: m[0], k }); usadas.add(k); } }
  const o = []; let i = 0; for (const a of achados.sort((a, b) => a.i - b.i)) { const fim = a.i + a.w.length, ponto = /^[.,:;)]/.exec(texto.slice(fim))?.[0] ?? ''; o.push(texto.slice(i, a.i), h('span', { class: 'junto' }, h('button', { type: 'button', class: 'ft', ...comMouse(a.k) }, a.w), ponto)); i = fim + ponto.length; } return [...o, texto.slice(i)];
}
/* arquivos para imprimir de novo uma peça que quebrou */
const baixar = id => { const fs = stl(id); return fs.length ? h('div', { class: 'baixa' }, fs.map(f => h('a', { href: f.url, download: f.arq + '.stl' }, h('b', {}, T('Baixar STL: ', 'Download STL: ') + f.nome), h('small', {}, f.como)))) : ''; };
/* mouse sobre o desenho */
function passouPeca(id, e, vidro) {
  if (!id || aba === 'sim') { somEspia(); if (ficha.hidden) palco?.mira(null); return; }
  const k = fotoDe(id), arq = stl(id); if (vidro && !arq.length) return somEspia();
  if (ficha.hidden) palco.mira([id]);
  if (k) return espiaFoto(k, e.clientX, e.clientY);
  const c = PECAS.find(x => x.id === PECA_DE.find(([re]) => re.test(id))?.[1]), o = OUTRAS.find(([re]) => re.test(id)), nome = arq.length === 1 ? arq[0].nome : L(o?.[1] ?? c?.n ?? ''); if (!nome) return somEspia();
  mostraEspia(e.clientX, e.clientY, h('b', {}, nome), h('span', {}, arq.length ? T('Peça impressa. Clique para baixar.', 'Printed part. Click to download.') : T('Clique para saber mais.', 'Click to learn more.')));
}

/* ---- palco */
function cenaDe(p) {
  const c = { ...p.cena(estado) }; c.r = rot(c.r);
  if (p.mapa) { if (!comPecas) c.s = [{ p: 'placa', d: 'driver[0]', l: 'bl' }[p.mapa] + '.pcb']; c.mapa = p.mapa; c.f = linhas(p).map(f => f[0]);
    if (p.mapa !== 'l') {   /* o que já foi soldado nesta placa fica ao fundo; "Placa inteira" mostra também o que falta */
      const v = abertos().filter(x => x.mapa === p.mapa), antes = p.inteira || tudo ? v : v.slice(0, v.indexOf(p)); c.a = antes.filter(x => x !== p).flatMap(x => linhas(x).map(f => f[0])); c.velhos = p.inteira || tudo ? 1 : .32;
    } }
  return c;
}
function desenha(op) {
  if (!palco) return;
  fechaFicha(); vez = null; poeTocador();
  if (aba !== 'passos' && baixo) { baixo = false; palco.porBaixo(false); }
  if (aba === 'passos') { const p = passo(); baixo = !!p.solda && p.mapa !== 'l' && solda; palco.porBaixo(baixo); palco.mostra(cenaDe(p), op); palco.legenda(L(p.t)); }
  else if (aba === 'pecas') { const q = PECAS.find(x => x.id === peca); if (q) palco.mostra({ ...q, n: null, vidro: .13, velhos: .9, r: rot(q.r) }, op); else palco.mostra(cenaDe(PASSOS[0]), op); palco.legenda(q ? L(q.n) : T('O circuito inteiro', 'The whole circuit')); }
  poeBotoes();
}
function poeBotoes() {
  const p = aba === 'passos' && passo();
  botoes.replaceChildren(...[
    p && !p.solda && h('button', { type: 'button', onclick: () => desenha({ camera: false }) }, T('Repetir', 'Replay')),
    p?.solda && p.mapa !== 'l' && h('button', { type: 'button', 'aria-pressed': String(baixo), onclick: () => { baixo = solda = !baixo; palco.porBaixo(baixo); refaz(p, true); } }, T('Lado da solda', 'Solder side')),
    p?.solda && p.mapa !== 'l' && !p.inteira && h('button', { type: 'button', 'aria-pressed': String(tudo), onclick: () => { tudo = !tudo; refaz(p, false); } }, T('Placa inteira', 'Whole board')),
    p?.solda && h('button', { type: 'button', 'aria-pressed': String(comPecas), onclick: () => { comPecas = !comPecas; refaz(p, false); } }, T('Peças', 'Parts')),
    h('button', { type: 'button', onclick: () => { if (palco.alturaMapa()) palco.todaPlaca(); else palco.centra(); } }, T('Centralizar', 'Recenter'))].filter(Boolean));
}
const refaz = (p, camera) => { const i = vez; palco.mostra(cenaDe(p), { camera }); poeBotoes(); if (i != null) mostraFio(i); };
function fechaFicha() { ficha.hidden = true; ficha.replaceChildren(); palco?.mira(null); }
function abreFicha(...f) { ficha.replaceChildren(h('button', { type: 'button', class: 'x', 'aria-label': T('Fechar', 'Close'), onclick: () => { fechaFicha(); solta(); } }, '×'), ...f.filter(Boolean)); ficha.hidden = false; }
function tocouPeca(id) {
  if (aba === 'sim') return; solta(); if (!id) return fechaFicha();
  const k = PECA_DE.find(([re]) => re.test(id))?.[1], q = PECAS.find(x => x.id === k), foto = fotoDe(id), arq = baixar(id), o = OUTRAS.find(([re]) => re.test(id));
  if (q && aba === 'pecas' && q.id !== peca && !arq) return abre('pecas', q.id);
  const nome = arq && stl(id).length === 1 ? stl(id)[0].nome : q ? L(q.n) : o ? L(o[1]) : ''; if (!nome) return fechaFicha();
  abreFicha(foto ? figura(foto) : h('h3', {}, nome), !foto && (o || q) && h('p', {}, L(o?.[2] ?? q.p)), arq, q && q.id !== peca && h('button', { type: 'button', class: 'txt', onclick: () => abre('pecas', q.id) }, T('Para que serve: ', 'What it is for: ') + L(q.n))); palco.mira([id]);
}
function tocouFio(id) {
  if (aba === 'sim') return;
  const aqui = aba === 'passos' ? linhas(passo()).findIndex(f => casa(f[0], id)) : -1; if (aqui >= 0) { fechaFicha(); return mostraFio(aqui); }
  const f = PASSOS.flatMap(p => p.id === 'inteiro' ? [] : linhas(p)).find(f => casa(f[0], id)); solta(); palco.destaca([id]);
  if (f) abreFicha(h('h3', {}, h('i', { style: `background:${palco.corDe(id)}` }), L(f[2])), h('p', {}, ...caminho(f)), escreve(id), palco.resistorDe(id) && !f.pinos && h('p', {}, T('Aqui vai um resistor de ', 'This one is a resistor: ') + palco.resistorDe(id)));
}

/* ---- um fio por vez: de que pino sai, em que pino chega e em que furo da placa */
const aoContrario = id => CONTRA.some(q => casa(q, id));
/* pinos onde os fios de uma linha encostam, juntos por plugue: [{ k: pino, t: texto }] para cada ponta */
function pontas(f) {
  if (f.pinos) return f.pinos.map(k => ({ k, t: nomePino(k), furo: furoDe(k) }));
  const ids = palco?.fios(f[0]) ?? [], lados = [[], []]; for (const id of ids) { const v = aoContrario(id); palco.pinosDe(id).forEach((k, i) => { if (k) lados[+(i ? !v : v)].push(k); }); }
  return lados.map(ks => { const gs = [...new Set(ks.map(k => k.replace(/\.[^.]+$/, '')))]; if (gs.length !== 1 || !/^(p|d|l)$/.test(gs[0].split('.')[0]) || gs[0] === 'p.borne') return ks.length === 1 ? { k: ks[0], t: nomePino(ks[0]) } : null;
    const ns = [...new Set(ks.map(k => k.split('.').pop()))].sort((a, b) => a - b), seguidos = ns.length > 2 && ns.every((n, i) => !i || n - ns[i - 1] === 1); return { k: ks[0], t: ns.length === 1 ? nomePino(ks[0]) : `${lugar(ks[0])}, ${T('pinos', 'pins')} ${seguidos ? `${ns[0]} ${T('a', 'to')} ${ns.at(-1)}` : ns.join(', ')}` }; });
}
const furado = (t, f) => h('span', { class: 'pt' }, t, f && h('kbd', {}, f)), caminho = f => [furado(L(f[3]), f.pinos && furoDe(f.pinos[0])), ' → ', furado(L(f[4]), f.pinos && furoDe(f.pinos[1]))];
function mostraFio(i) {
  const p = passo(), fs = linhas(p), f = fs[i]; if (!f || !palco) return; const ids = palco.fios(f[0]), ps = pontas(f); vez = i; palco.destaca(ids);
  const cor = palco.corDe(ids[0]), lado = palco.estaBaixo() ? -1 : 1, onde = f.pinos?.map(k => palco.furo[k]); let de = [0, 1];
  if (onde) { const dx = onde[0][1] - onde[1][1], dy = onde[0][2] - onde[1][2], n = Math.hypot(dx, dy) || 1; de = [dx / n, dy / n]; }
  const aparece = k => { if (f.pinos) return true; const j = palco.janela(ids[0]), c = +(aoContrario(ids[0]) ? !k : k); return c ? j[1] > .98 : j[0] < .02; };
  palco.rotulos(ps.map((q, k) => q && aparece(k) && ({ p: q.k, t: q.t, t2: q.furo ? `${T('furo', 'hole')} ${q.furo}` : '', cor, dx: onde ? (k ? -1 : 1) * de[0] * 96 : k ? 50 : -50, dy: onde ? (k ? 1 : -1) * de[1] * 52 * lado || -44 : -44 })).filter(Boolean));
  const alto = tocador.offsetHeight; palco.mirar(f.pinos ?? []); poeTocador(); marca();
  if (p.mapa && $('palco').clientHeight / palco.alturaMapa() < 6) palco.foca(ids, null, 1.5, 11); else if (p.mapa && Math.abs(tocador.offsetHeight - alto) > 8) palco.todaPlaca();   // a faixa de baixo mudou de altura
}
function todosFios() { solta(); const p = passo(); palco.rotulos(rot(p.cena(estado).r)); if (p.mapa) palco.todaPlaca(); }
function poeTocador() {
  const fs = aba === 'passos' && palco ? linhas(passo()) : []; tocador.hidden = fs.length < 2; if (tocador.hidden) return;
  if (vez == null) return tocador.replaceChildren(h('button', { type: 'button', class: 'v', onclick: () => mostraFio(0) }, T('Ver fio por fio', 'Go wire by wire')));
  const f = fs[vez], seta = (n, nome, d) => h('button', { type: 'button', class: 'seta', 'aria-label': nome, disabled: !fs[vez + n], onclick: () => { mostraFio(vez + n); tocador.querySelectorAll('.seta')[d].focus(); } }, h('i', { class: n > 0 ? 'd' : '' }));
  tocador.replaceChildren(seta(-1, T('Fio anterior', 'Previous wire'), 0),
    h('div', { 'aria-live': 'polite' }, h('b', {}, h('i', { style: `background:${palco.corDe(palco.fios(f[0])[0])}` }), `${vez + 1} ${T('de', 'of')} ${fs.length}: ${L(f[2])}`, f.tipo && h('span', {}, `, ${f.tipo}`)), h('p', {}, ...caminho(f)), f.pinos && escreve(f[0])),
    seta(1, T('Próximo fio', 'Next wire'), 1), h('button', { type: 'button', class: 'todos', onclick: todosFios }, T('Todos', 'All')));
}
function solta() { const tinha = vez != null; vez = null; palco?.destaca(null); palco?.mira(null); palco?.mirar([]); marca(); if (tinha) { palco?.rotulos(rot(passo().cena(estado).r)); poeTocador(); } }
const marca = () => painel.querySelectorAll('.fios button').forEach((b, i) => { b.setAttribute('aria-pressed', String(i === vez)); if (i === vez && matchMedia('(min-width:901px)').matches) b.scrollIntoView({ block: 'nearest' }); });
const tabela = fs => fs.length && h('div', { class: 'fios' }, fs.map((f, i) => {
  const cores = [...new Set([f[0]].flat().map(q => palco?.corDe(palco.fios(q)[0])).filter(Boolean))];
  return h('button', { type: 'button', 'aria-pressed': 'false', onclick: () => { fechaFicha(); if (vez === i) todosFios(); else mostraFio(i); },
    onpointerenter: e => { if (e.pointerType === 'mouse') palco?.destaca(f[0]); }, onpointerleave: e => { if (e.pointerType === 'mouse') palco?.destaca(vez == null ? null : linhas(passo())[vez][0]); } },
    h('i', { style: `background:${cores[0] ?? 'var(--line)'}` }), h('span', {}, h('b', {}, L(f[2])), f.tipo ? h('em', {}, f.tipo) : /^\d/.test(f[1]) && h('em', {}, T('via ', 'wire ') + f[1].replace(' a ', T(' a ', ' to ')).replace(' e ', T(' e ', ' and '))), h('small', {}, ...caminho(f)), f.pinos && escreve(f[0])));
}));

/* o que é cada desenho na placa */
const legenda = () => h('ul', { class: 'leg' }, [['tr', T('Trilha', 'Track'), T('fio sem capa, deitado e soldado em cada furo', 'bare wire, laid flat and soldered at every hole')], ['ju', 'Jumper', T('fio com capa, soldado só nas duas pontas; passa por cima das trilhas', 'insulated wire, soldered only at its two ends; it goes over the tracks')], ['re', 'Resistor', T('fica do lado das peças', 'sits on the parts side')]].map(([c, n, t]) => h('li', {}, h('i', { class: c }), h('span', {}, h('b', {}, n), ': ' + t))));

/* ---- passo a passo */
const passo = () => abertos().find(p => p.id === estado.passo) ?? PASSOS[0];
function vai(id, foco) { estado.passo = id; guarda(); lista = false; abre('passos', null, foco); }
function anda(n) {
  const v = abertos(), i = v.indexOf(passo()), p = v[i + n]; if (n > 0 && !estado.feitos.includes(passo().id)) estado.feitos.push(passo().id);
  guarda(); if (p) vai(p.id, true); else if (n > 0) abre('sim', null, true);
}
function telaPasso() {
  const v = abertos(), p = passo(), i = v.indexOf(p), cap = CAPITULOS.find(c => c.id === p.cap), oks = estado.ok[p.id] ??= [], usadas = new Set(); somEspia();
  painel.replaceChildren(
    h('p', { class: 'onde' }, `${T('Passo', 'Step')} ${i + 1} ${T('de', 'of')} ${v.length}, ${L(cap.t).toLowerCase().replace('esp', 'ESP')}`, p.op && h('span', { class: 'selo' }, T('Opcional', 'Optional')), p.perigo && h('span', { class: 'selo r' }, '230 V')),
    h('h2', { tabindex: -1 }, L(p.t)), h('p', { class: 'por' }, L(p.por)),
    ...(p.cuidado ? [h('p', { class: 'cuidado' }, h('b', {}, T('Cuidado. ', 'Careful. ')), L(p.cuidado))] : []),
    p.faz ? h('ol', {}, p.faz.map(x => h('li', {}, comFotos(L(x), usadas)))) : '',
    tira(p.ver),
    tabela(linhas(p)) || '',
    p.solda ? h('p', { class: 'dica' }, T('A letra é a coluna e o número é a linha, na régua em volta da placa.', 'The letter is the column and the number is the row, on the ruler around the board.') + (p.mapa === 'l' ? T(' Aqui você olha a placa pelo lado dos soquetes pretos.', ' Here you look at the board from the side with the black sockets.') : T(' No lado da solda a placa está virada de baixo para cima: as letras ficam na mesma ordem e a linha 1 fica embaixo.', ' On the solder side the board is flipped bottom to top: the letters keep their order and row 1 is at the bottom.')) + (p.mapa === 'p' ? T(' No ESP32, D19 é o mesmo que GPIO 19.', ' On the ESP32, D19 is the same as GPIO 19.') : '')) : '',
    p.solda && p.mapa !== 'l' ? legenda() : '',
    p.dica ? h('p', { class: 'dica' }, L(p.dica)) : '',
    p.ok ? h('fieldset', {}, h('legend', {}, T('Confira antes de seguir', 'Check before moving on')), p.ok.map((x, k) => h('label', {}, h('input', { type: 'checkbox', checked: !!oks[k], onchange: e => { oks[k] = e.target.checked; guarda(); } }), h('span', {}, L(x))))) : '',
    TESTES[p.id] ? h('p', { class: 'dica' }, T('Código para testar esta parte: ', 'Code to test this part: '), h('a', { href: `https://github.com/Evon09/Drink-Ai/tree/main/codigo/${TESTES[p.id]}` }, TESTES[p.id])) : '');
  pe.replaceChildren(h('button', { type: 'button', disabled: !i, onclick: () => anda(-1) }, T('Voltar', 'Back')), h('button', { type: 'button', class: 'v', onclick: () => anda(1) }, i === v.length - 1 ? T('Ver funcionando', 'See it work') : T('Próximo', 'Next')));
}
function telaLista() {
  const v = abertos(); painel.replaceChildren(h('h2', { tabindex: -1 }, T('Todos os passos', 'All steps')), ...CAPITULOS.filter(c => v.some(p => p.cap === c.id)).map(c => h('section', { class: 'cap' }, h('h3', {}, L(c.t)), h('ol', { start: v.findIndex(p => p.cap === c.id) + 1 }, v.filter(p => p.cap === c.id).map(p => h('li', {}, h('button', { type: 'button', class: 'txt', onclick: () => vai(p.id, true) }, L(p.t)), estado.feitos.includes(p.id) && h('span', { class: 'fez' }, T('feito', 'done'))))))),
    estado.feitos.length ? h('button', { type: 'button', onclick: () => { estado.feitos = []; estado.ok = {}; vai(PASSOS[0].id, true); } }, T('Começar do zero', 'Start over')) : '');
  pe.replaceChildren(h('button', { type: 'button', class: 'v', onclick: () => { lista = false; tela(); } }, T('Voltar ao passo', 'Back to the step')));
}
function poeTrilho() {
  const v = abertos(), agora = passo();
  trilho.replaceChildren(h('div', { class: 'caps' }, CAPITULOS.filter(c => v.some(p => p.cap === c.id)).map(c => { const ps = v.filter(p => p.cap === c.id); return h('div', { style: `flex-grow:${ps.length}`, class: agora.cap === c.id ? 'on' : '' }, h('span', {}, L(c.t)), h('div', {}, ps.map(p => h('button', { type: 'button', title: L(p.t), 'aria-label': `${T('Passo', 'Step')} ${v.indexOf(p) + 1}: ${L(p.t)}`, 'aria-current': p === agora ? 'step' : null, class: estado.feitos.includes(p.id) ? 'fez' : '', onclick: () => vai(p.id) })))); })),
    h('div', { class: 'op' }, h('button', { type: 'button', 'aria-pressed': String(lista), onclick: () => { lista = !lista; tela(true); } }, T('Todos os passos', 'All steps')),
      h('button', { type: 'button', 'aria-pressed': String(DENTRO), title: T('Versão 7: a fonte vai no rodapé, embaixo da máquina', 'Version 7: the supply sits in the plinth, under the machine'), onclick: () => { history.replaceState(null, '', '#passo-' + passo().id); window.fonte.troca(); } }, h('i', { class: 'cx' }), T('Fonte dentro da máquina', 'Supply inside the machine')),
      ...[['dois', T('Segundo andar', 'Second floor')], ['tag', T('Etiquetas nos frascos', 'Bottle tags')], ['luz', T('Tampa com luzes', 'Lid with lights')]].map(([k, t]) => h('button', { type: 'button', 'aria-pressed': String(estado[k]), onclick: () => { estado[k] = !estado[k]; const p = PASSOS.find(x => x.id === estado.passo); if (p.op && !p.op.split(' ').every(z => estado[z])) estado.passo = abertos()[Math.max(0, abertos().findIndex(x => PASSOS.indexOf(x) > PASSOS.indexOf(p)))].id; guarda(); tela(); desenha({ camera: false }); } }, h('i', { class: 'cx' }), t))));
}

/* ---- peças */
function telaPecas() {
  const q = PECAS.find(x => x.id === peca);
  if (!q) {
    painel.replaceChildren(h('h2', { tabindex: -1 }, T('Para que serve cada peça', 'What each part is for')), h('p', { class: 'por' }, T('Escolha na lista ou toque na peça no desenho.', 'Pick from the list or tap the part in the drawing.')), ...GRUPOS.map((g, i) => h('section', { class: 'cap' }, h('h3', {}, L(g)), h('div', { class: 'pecas' }, PECAS.filter(x => x.g === i).map(x => h('button', { type: 'button', onclick: () => abre('pecas', x.id, true) }, L(x.n)))))), h('p', { class: 'dica' }, T('Quebrou uma peça impressa? Toque nela no desenho, ou no ', 'Broke a printed part? Tap it in the drawing, or in the '), h('a', { href: 'modelo.html' + (l ? '?lang=en' : '') }, T('modelo 3D da máquina', '3D model of the machine')), T(', e baixe só o arquivo dela.', ', and download just that file.')));
    pe.replaceChildren(); return;
  }
  const p = PASSOS.find(x => x.id === q.passo), i = PECAS.indexOf(q);
  painel.replaceChildren(h('p', { class: 'onde' }, h('button', { type: 'button', class: 'txt', onclick: () => abre('pecas', null, true) }, T('Todas as peças', 'All parts')), q.op && h('span', { class: 'selo' }, T('Opcional', 'Optional'))),
    h('h2', { tabindex: -1 }, L(q.n)), h('p', { class: 'por' }, L(q.e)), ...(q.ver ?? []).map(figura), q.stl ? h('div', { class: 'baixa' }, q.stl.map(baixar)) : '',
    h('dl', {}, h('dt', {}, T('Para que serve', 'What it is for')), h('dd', {}, L(q.p)), h('dt', {}, T('Se der errado', 'If it goes wrong')), h('dd', {}, L(q.x)), h('dt', {}, T('Quantas', 'How many')), h('dd', {}, L(q.q))),
    q.nota ? h('p', { class: 'dica' }, L(q.nota)) : '',
    h('button', { type: 'button', onclick: () => { if (p.op) for (const k of p.op.split(' ')) estado[k] = true; vai(p.id, true); } }, T('Ver o passo: ', 'See the step: ') + L(p.t)));
  pe.replaceChildren(h('button', { type: 'button', disabled: !i, onclick: () => abre('pecas', PECAS[i - 1].id, true) }, T('Voltar', 'Back')), h('button', { type: 'button', class: 'v', disabled: i === PECAS.length - 1, onclick: () => abre('pecas', PECAS[i + 1].id, true) }, T('Próxima', 'Next')));
}

/* ---- funcionando: a mesma sequência do código da máquina */
const CORES = ['#e35d6a', '#f08a3c', '#e8c33a', '#9ccc3c', '#3fb36b', '#2fb4cc', '#3a7fd5', '#7a5fd0', '#c05fc0', '#b07a4a'], LACO = ['casca.2', 'andares.8', 'sai0.8', 'topo0.en'], VOLTA = ['casca.1', 'andares.9', 'sai0.9', 'topo0.laco'];
const sim = { n: 4, ml: 2, vez: 0, zerada: false, tarefa: null, graus: 38 };
const ETAPAS = [
  { id: 'laco', t: ['Confere as tampas', 'Checks the covers'], x: ['O GPIO 27 escuta o laço. Se a casca e o lago estão no lugar, o sinal chega.', 'GPIO 27 listens to the loop. If the shell and the pond are on, the signal arrives.'] },
  { id: 'liga', t: ['Liga os motores', 'Turns the motors on'], x: ['O mesmo fio leva o EN para baixo, e os drivers acordam.', 'The same wire pulls EN down, and the drivers wake up.'] },
  { id: 'lamina', t: ['Alinha a lâmina', 'Lines up the blade'], x: ['O motor do andar gira até o sensor hall ver o ímã.', 'The floor motor turns until the hall sensor sees the magnet.'] },
  { id: 'zero', t: ['Acha o começo', 'Finds the start'], x: ['A torre volta até encostar na chave de zero.', 'The tower goes back until it touches the home switch.'] },
  { id: 'vai', t: ['Vai até a bomba', 'Goes to the pump'], x: ['Conta os passos, e o sensor confere cada dente que passa.', 'It counts the steps, and the sensor checks each tooth that goes by.'] },
  { id: 'fino', t: ['Chega devagar', 'Arrives slowly'], x: ['Depois da última troca do sensor, faltam 8 graus, em marcha lenta.', 'After the last sensor change there are 8 degrees left, at low speed.'] },
  { id: 'dose', t: ['Serve a dose', 'Pours the dose'], x: ['Cada volta da bomba empurra perto de 0,25 ml.', 'Each pump turn pushes about 0.25 ml.'] },
  { id: 'fim', t: ['Confere e descansa', 'Checks and rests'], x: ['O sensor hall confirma a lâmina reta, e os motores desligam.', 'The hall sensor confirms the blade is straight, and the motors turn off.'] }];
const ate = (d, f) => new Promise(ok => { sim.tarefa = { t: 0, d, f, ok }; });
function passaTempo(dt) { luzes(dt); const k = sim.tarefa; if (!k) return; k.t += dt; const x = palco.calmo && k.t < k.d ? 0 : Math.min(1, k.t / k.d); if (x) k.f(x); if (x >= 1) { sim.tarefa = null; k.ok(); } }
const poeTorre = g => { sim.graus = g; palco.giro(g * Math.PI / 180); }, macio = x => x * x * (3 - 2 * x);
function leitura(o) { for (const [k, v] of Object.entries(o)) { const e = $('l-' + k); if (e && e.textContent !== v) e.textContent = v; } }
const trocas = () => Math.max(0, Math.floor((sim.graus + 68) / 30)), num = x => x.toFixed(2).replace('.', l ? '.' : ',');
function etapa(id) { document.querySelectorAll('#etapas li').forEach(e => { const i = ETAPAS.findIndex(x => x.id === e.dataset.e), j = ETAPAS.findIndex(x => x.id === id); e.className = i === j ? 'on' : i < j ? 'fez' : ''; }); }
async function serve() {
  const minha = ++sim.vez, n = sim.n, alvo = (n - 3) * 30, viva = () => minha === sim.vez && aba === 'sim', b = $('servir'); if (!palco) return; b.textContent = T('Parar', 'Stop');
  const fase = async (id, d, f = () => {}) => { etapa(id); await ate(d, f); return viva(); };
  const longe = () => palco.foca(['base[0]', 'casca[0]', 'espera_0'], [-.5, -1, .75], .98);
  palco.lamina(0); palco.brilha([]); leitura({ dose: '0 ml', mot: T('desligados', 'off') }); longe();
  palco.acende(LACO, VOLTA); if (!await fase('laco', 2.4)) return;
  palco.acende(['andares.1', 'andares.8', 'doze.*'], ['andares.9', 'sai0.9']); leitura({ mot: T('ligados', 'on') }); if (!await fase('liga', 2)) return;
  if (!sim.zerada) {
    palco.vaga(sim.graus / 30 + 2); palco.acende(['andares.11', 'hall0.3'], ['motor0.*', 'andares.14']); palco.foca(['motor_b[0]', 'driver[0]', 'torre[0]'], [.5, -1, .8], 1.2);
    if (!await fase('lamina', 2.2, x => palco.lamina(-2.1 * (1 - macio(x))))) return; longe();
    const g0 = sim.graus; palco.acende(['zero.1'], ['torre.*']); if (!await fase('zero', Math.abs(g0 + 61.2) / 60 + .4, x => { poeTorre(g0 + (-61.2 - g0) * macio(x)); leitura({ torre: Math.round(Math.max(0, sim.graus + 61.2)) + '°', ir: String(trocas()) }); })) return;
    palco.brilha(['chave_z']); if (!await fase('zero', .7)) return; palco.brilha([]); sim.zerada = true;
  }
  modoLuz('segue'); palco.vaga(n - 1); palco.acende(['sensor.3'], ['torre.*']);
  const mostraT = () => leitura({ torre: Math.round(Math.max(0, sim.graus + 60)) + '°', ir: `${trocas()} ${T('de', 'of')} ${n - 1}` }), g1 = sim.graus, antes = alvo - 8;
  if (g1 > antes) { const volta = antes - 6; if (!await fase('vai', Math.abs(g1 - volta) / 60 + .4, x => { poeTorre(Math.max(-61.2, g1 + (volta - g1) * macio(x))); mostraT(); })) return; }
  const g2 = sim.graus; if (g2 < antes && !await fase('vai', (antes - g2) / 60 + .4, x => { poeTorre(g2 + (antes - g2) * macio(x)); mostraT(); })) return;
  const g3 = sim.graus; if (!await fase('fino', 1.5, x => { poeTorre(g3 + (alvo - g3) * x); mostraT(); })) return;
  const a = (n * 30 - 75) * Math.PI / 180; palco.brilha(['rotor.*'], .5); palco.acende(['andares.11', `mang.${n}`], ['motor0.*']); palco.foca([`bomba[${n - 1}]`, 'motor_b[0]', `frascos[${n - 1}]`, ...(estado.luz ? [`vaga0.seixo[${n - 1}]`] : [])], [Math.cos(a - .75), Math.sin(a - .75), .7], 1.25);
  modoLuz('serve'); const voltas = sim.ml / .25; if (!await fase('dose', voltas, x => { palco.lamina(x * voltas * Math.PI * 2); leitura({ dose: `${num(x * sim.ml)} ml` }); })) return;
  modoLuz('pronto'); palco.brilha([]); palco.acende(['hall0.3'], ['andares.14']); leitura({ mot: T('desligados', 'off') }); if (!await fase('fim', 2.4)) return;
  document.querySelectorAll('#etapas li').forEach(e => { e.className = 'fez'; }); longe(); b.textContent = T('Servir de novo', 'Pour again'); palco.acende(['fios.nada']);
}
/* tampa com luzes: a mesma ideia do código. A luz anda com a torre na cor do sabor, para em cima da bomba dele, e no fim todas acendem em onda. */
const LUZ = { t: 0, modo: 'espera', onda: 0 };
function luzes(dt) {
  if (aba !== 'sim' || !estado.luz) return; LUZ.t += dt; const onde = sim.graus / 30 + 2, alvo = sim.n - 1, pulsa = palco.calmo ? 1 : .8 + .2 * Math.sin(LUZ.t * 5);
  for (let k = 0; k < 10; k++) {
    const cor = CORES[alvo]; let f = 0; const perto = Math.max(0, 1 - Math.abs(onde - k));
    if (LUZ.modo === 'segue') { f = k === alvo ? Math.max(.35, perto) : perto * .7; }
    else if (LUZ.modo === 'serve' && k === alvo) f = pulsa;
    else if (LUZ.modo === 'pronto') f = palco.calmo ? .8 : Math.max(0, Math.min(1, (LUZ.t - LUZ.onda) * 7 - Math.abs(k - alvo))) * Math.max(0, Math.min(1, 3 - (LUZ.t - LUZ.onda)));
    palco.luz(k, cor, f);
  }
}
const modoLuz = m => { LUZ.modo = m; LUZ.onda = LUZ.t; };
function para() { sim.vez++; sim.tarefa = null; modoLuz('espera'); const b = $('servir'); if (b) b.textContent = T('Servir', 'Pour'); }
function cenaSim(op) {
  if (!palco) return; fechaFicha(); vez = null; poeTocador(); baixo = false; palco.porBaixo(false);
  palco.mostra({ s: ['placa', 'conversor', 'cap[2]', 'esp', 'drv[2]', 'jumper', 'driver[0]', 'drv[0]', 'cap[0]', 'motor_b[0]', 'motor_t', 'eixo_b[0]', 'eixo_t', 'pinhao', 'lamina[0]', 'hall[0]', 'imas[0]', 'imas[1]', 'rotor.*', 'sensor_ir', 'chave_z', 'chave_c', 'plugue_entra[0]', 'plugue_sai[0]', 'plugue_motor[0]', 'plugue_hall[0]', 'espera_0', 'laco_0.*', 'fim_linha_1', 'chave_f_1', ...(estado.luz ? ['vaga0.fita', 'vaga0.led[*]', 'vaga0.cap', 'vaga0.plugue'] : []), 'p_andares', 'p_torre', 'p_sensor', 'p_zero', 'p_casca', 'bucha'], v: [...(estado.luz ? ['vaga0.tampa'] : []), DENTRO ? 'rodape' : 'gaveta', 'base[0]', 'mesa[0]', 'torre[0]', 'pescoco[0]', 'casca[0]', 'gomo', 'bico', `bomba[${sim.n - 1}]`, `frascos[${sim.n - 1}]`, `tampas_f[${sim.n - 1}]`, `folha[${sim.n - 1 >> 1}]`], vidro: .1,
    a: ['andares.*', 'torre.*', 'sensor.*', 'zero.*', 'casca.*', 'motor0.*', 'hall0.*', 'sai0.*', 'topo0.*', `mang.${sim.n}`, 'doze.*', ...(estado.luz ? ['tira0.*'] : [])], velhos: .3, foco: ['base[0]', 'casca[0]', 'espera_0'], d: [-.5, -1, .75], folga: .98, r: [] }, op);
  poeTorre(sim.graus); palco.vaga(sim.n - 1); palco.legenda(T('A máquina servindo uma bebida', 'The machine pouring a drink')); poeBotoes();
}
function telaSim() {
  painel.replaceChildren(h('h2', { tabindex: -1 }, T('Veja o circuito trabalhar', 'Watch the circuit work')), h('p', { class: 'por' }, T('Escolha a bomba e a dose. O desenho segue a mesma ordem do código, na velocidade prevista. É uma simulação.', 'Pick the pump and the dose. The drawing follows the same order as the code, at the planned speed. It is a simulation.')),
    h('div', { class: 'linha' }, h('span', { id: 't-b' }, T('Bomba', 'Pump')), h('div', { class: 'bombas', role: 'group', 'aria-labelledby': 't-b' }, CORES.map((c, i) => h('button', { type: 'button', 'aria-pressed': String(sim.n === i + 1), style: `--c:${c}`, onclick: () => { para(); sim.n = i + 1; telaSim(); cenaSim({ camera: false }); serve(); } }, String(i + 1))))),
    h('div', { class: 'linha' }, h('span', { id: 't-d' }, T('Dose', 'Dose')), h('div', { class: 'doses', role: 'group', 'aria-labelledby': 't-d' }, [1, 2, 3].map(x => h('button', { type: 'button', 'aria-pressed': String(sim.ml === x), onclick: () => { para(); sim.ml = x; telaSim(); } }, `${x} ml`)))),
    h('div', { class: 'linha' }, h('span', {}, T('Tampa', 'Lid')), h('div', { class: 'doses' }, h('button', { type: 'button', 'aria-pressed': String(estado.luz), onclick: () => { estado.luz = !estado.luz; guarda(); para(); telaSim(); cenaSim({ camera: false }); serve(); } }, T('Com luzes', 'With lights')))),
    h('dl', { class: 'leit' }, [['torre', T('Torre', 'Tower'), '0°'], ['ir', T('Trocas no sensor', 'Sensor changes'), '0'], ['mot', T('Motores', 'Motors'), T('desligados', 'off')], ['dose', T('Dose', 'Dose'), '0 ml']].map(([k, t, v]) => h('div', {}, h('dt', {}, t), h('dd', { id: 'l-' + k }, v)))),
    h('ol', { id: 'etapas' }, ETAPAS.map(e => h('li', { 'data-e': e.id }, h('b', {}, L(e.t)), h('span', {}, L(e.x))))));
  pe.replaceChildren(h('button', { type: 'button', id: 'servir', class: 'v', onclick: () => { if (sim.tarefa) para(); else serve(); } }, T('Servir', 'Pour')));
}

/* ---- abas e endereço */
const ABAS = [['passos', T('Passo a passo', 'Step by step')], ['pecas', T('Peças', 'Parts')], ['sim', T('Ver funcionando', 'See it work')], ['esquema', T('Esquema', 'Schematic')]];
$('abas').append(...ABAS.map(([k, t]) => h('button', { type: 'button', role: 'tab', id: 'aba-' + k, 'aria-controls': k === 'esquema' ? 'esquema' : 'guia', onclick: () => abre(k) }, t)));
$('abas').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); const i = (ABAS.findIndex(a => a[0] === aba) + d + ABAS.length) % ABAS.length; abre(ABAS[i][0]); $('aba-' + ABAS[i][0]).focus(); });
function tela(foco) {
  poeTrilho(); trilho.hidden = aba !== 'passos'; pe.hidden = false;
  if (aba === 'passos') lista ? telaLista() : telaPasso(); else if (aba === 'pecas') telaPecas(); else if (aba === 'sim') telaSim();
  pe.hidden = !pe.children.length; painel.scrollTop = 0;
  if (foco) { if (matchMedia('(max-width:900px)').matches) { const y = $('guia').getBoundingClientRect().top + scrollY; if (scrollY > y) scrollTo({ top: y }); } painel.querySelector('h2')?.focus({ preventScroll: true }); }
}
function abre(k, id = null, foco = false, historico = true) {
  if (aba === 'sim' && k !== 'sim') { para(); if (palco) { palco.giro(0); palco.lamina(0); palco.brilha([]); sim.zerada = false; sim.graus = 38; } }
  const troca = aba !== k; aba = k; if (k === 'pecas') peca = id;
  for (const [x] of ABAS) { const b = $('aba-' + x); b.setAttribute('aria-selected', String(x === k)); b.tabIndex = x === k ? 0 : -1; }
  $('guia').hidden = k === 'esquema'; $('esquema').hidden = k !== 'esquema'; document.body.classList.toggle('cheio', k !== 'esquema');
  if (historico) history.replaceState(null, '', '#' + (k === 'passos' ? 'passo-' + passo().id : k === 'pecas' && id ? 'peca-' + id : { pecas: 'pecas', sim: 'funcionando', esquema: 'esquema' }[k]));
  if (k === 'esquema') return;
  tela(foco); if (k === 'sim') { if (troca) cenaSim(); } else desenha();
}
function doEndereco() {
  const q = decodeURIComponent(location.hash.slice(1)), p = PASSOS.find(x => 'passo-' + x.id === q), c = PECAS.find(x => 'peca-' + x.id === q);
  if (p) { if (p.op) for (const k of p.op.split(' ')) estado[k] = true; estado.passo = p.id; abre('passos', null, false, false); }
  else if (c) abre('pecas', c.id, false, false); else abre({ pecas: 'pecas', funcionando: 'sim', esquema: 'esquema' }[q] ?? 'passos', null, false, false);
}
addEventListener('hashchange', doEndereco);
addEventListener('keydown', e => {
  if (e.key === 'Escape') { somEspia(); fechaFicha(); solta(); return; }
  if (e.ctrlKey || e.altKey || e.metaKey || aba !== 'passos' || /^(INPUT|SELECT|TEXTAREA|CANVAS)$/.test(e.target.tagName)) return;
  if (e.key === 'ArrowRight') anda(1); else if (e.key === 'ArrowLeft' && passo() !== PASSOS[0]) anda(-1);
});
window.guiaPasso = id => { const p = PASSOS.find(x => x.id === id); if (p.op) for (const k of p.op.split(' ')) estado[k] = true; vai(id, true); scrollTo({ top: 0 }); };

doEndereco();
const aviso = $('aviso'); aviso.textContent = T('Carregando o modelo 3D', 'Loading the 3D model');
if (!window.palco3d) aviso.textContent = T('O modelo 3D não carregou. Os passos continuam aqui ao lado.', 'The 3D model did not load. The steps are still here.');
else window.palco3d($('palco'), { aoPeca: tocouPeca, aoFio: tocouFio, aoPassar: passouPeca, aoVirar: b => { baixo = solda = b; poeBotoes(); }, livre: botoes, pe: () => tocador.hidden ? 0 : tocador.offsetHeight + 14 }).then(p => { palco = p; aviso.remove(); p.cadaQuadro(passaTempo); window.guia3d = p; if (aba !== 'esquema') { tela(); if (aba === 'sim') cenaSim(); else desenha({ rapido: true }); } })
  .catch(() => { aviso.textContent = T('Este navegador não conseguiu mostrar o 3D. Os passos e as listas de fios funcionam mesmo assim.', 'This browser could not show the 3D view. The steps and wire lists still work.'); botoes.replaceChildren(); tocador.hidden = true; if (aba === 'passos') tela(); });
})();
