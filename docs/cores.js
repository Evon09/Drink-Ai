/* Paletas da máquina. Cada peça é impressa numa cor só, então toda paleta dá para imprimir numa impressora comum:
   um rolo por cor. A escolha fica no endereço (?cores=) e no navegador, e vale para o modelo 3D, o VR e a página inicial. */
(() => {
const PAPEIS = [['casca', 'Casca e base'], ['gira', 'Peças que giram'], ['agua', 'Água e laguinhos'], ['planta', 'Bambu e folhas'], ['detalhe', 'Detalhes']];
/* id, nome, [casca, gira, água, planta, detalhe]; a original usa as cores do próprio modelo */
const PALETAS = [
  ['original', 'Original', null],
  ['pb', 'Preto e branco', ['#f5f5f3', '#2e3033', '#2e3033', '#2e3033', '#f5f5f3']],
  ['noite', 'Noite', ['#26292e', '#f0f1ee', '#5cc3d6', '#5d8f5c', '#e3b23c']],
  ['sakura', 'Sakura', ['#fdf3f4', '#cf5f80', '#f4b6c6', '#93ab72', '#8a5a44']],
  ['matcha', 'Matcha', ['#f4f0e2', '#58753f', '#c3d89f', '#7d9f56', '#b0824a']],
  ['madeira', 'Madeira', ['#d8b88a', '#6f4a2d', '#8ccac4', '#77924a', '#2d2926']],
  ['mar', 'Mar profundo', ['#e4eef4', '#1c4b82', '#3f8fcb', '#2a9d8f', '#f2a35e']],
  ['por-do-sol', 'Pôr do sol', ['#fff2e2', '#d9592f', '#f7b05b', '#8c3f5e', '#4a2c4f']],
];
/* cor do modelo -> papel, só para o que é impresso */
const PAPEL = { f6f9fa: 'casca', '2fb4cc': 'gira', '7fd6e8': 'agua', '8fdcea': 'agua', '8cc56a': 'planta', e8b84a: 'detalhe', e4f4f7: 'transparente' };   // transparente não muda com a paleta: deixa passar a luz
const V1 = { '8fb9d2': 'casca', '5b6166': 'agua', e07b1a: 'gira', '22407a': 'gira', e0b020: 'detalhe' };
/* a de baixo custo é desenhada em uma cor; aqui cada peça ganha o seu papel */
const V8 = { base: 'casca', coluna: 'casca', tampa: 'casca', rolete: 'casca', prato: 'gira', braco: 'gira', rotor: 'gira', cobertura: 'agua', lua: 'agua', aro: 'planta', sol: 'detalhe' };
const HEX = /^#[0-9a-f]{6}$/i, hex = n => n.toString(16).padStart(6, '0');
function papel(v, b, cor) {
  const h = hex(cor);
  if (b.g === 'frascos') return null;
  if (v === 1) return /^(Motor|Fuso|Rolamento)/.test(b.n) ? null : V1[h] ?? null;
  if (v === 8) return h === 'bfe9ec' ? V8[b.id.replace(/\[.*/, '').replace(/^rotores$/, 'rotor').replace(/^roletes$/, 'rolete').replace(/^aros$/, 'aro')] ?? null : null;
  if (h === '2fb4cc' && b.id.startsWith('tampa.')) return 'agua';   // tampas de ondas e de nuvens
  return PAPEL[h] ?? null;
}

let id = 'original', tons = null;
function le(s) {
  const p = PALETAS.find(x => x[0] === s);
  if (p) { id = p[0]; tons = p[2]; return true; }
  const c = String(s ?? '').split('-').map(x => '#' + x.toLowerCase());
  if (c.length === PAPEIS.length && c.every(x => HEX.test(x))) { id = 'minha'; tons = c; return true; }
  return false;
}
const texto = () => id === 'minha' ? tons.map(c => c.slice(1)).join('-') : id;
function guarda() {
  try { localStorage.setItem('drinkai-cores', texto()); } catch { /* sem armazenamento, vale só nesta página */ }
}
if (!le(new URLSearchParams(location.search).get('cores'))) { try { le(localStorage.getItem('drinkai-cores')); } catch { /* idem */ } }

window.cores = {
  PALETAS, PAPEIS, papel, texto, qual: () => id, tons: () => tons,
  escolhe(x) { if (le(Array.isArray(x) ? x.map(c => c.slice(1)).join('-') : x)) guarda(); },
  /* cor de um papel na paleta de agora, ou null para ficar com a do modelo */
  tinta: p => p && tons ? tons[PAPEIS.findIndex(x => x[0] === p)] : null
};
})();
