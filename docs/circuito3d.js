/* Palco 3D do guia do circuito, com three.js. As peças e os fios ficam em modelos/circuito.js.
   Cada fio é um caminho: ele cresce de uma ponta à outra e mostra para que lado a corrente ou o sinal anda. */
(() => {
const T = window.THREE, base = document.currentScript.src.replace(/[^/]*$/, ''), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
let modelo = null, vindo = null; window.drinkaiCircuito = m => { modelo = m; };
const carrega = () => vindo ??= new Promise((ok, erro) => {
  const s = document.createElement('script'); s.src = base + 'modelos/circuito.js';
  s.onload = () => modelo ? ok(modelo) : erro(new Error('modelo vazio')); s.onerror = () => { vindo = null; s.remove(); erro(new Error('modelo não encontrado')); };
  document.head.append(s);
});
const comum = { tempo: { value: 0 }, giro: { value: 0 } }, suave = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

/* Tubo em volta de um caminho. s vai de 0 a 1; mm é a distância desde o começo. */
function tubo(f, k) {
  const n = f.p.length / 3, P = [], a = [0, 0, 0];
  for (let i = 0; i < n; i++) P.push(new T.Vector3(...[0, 1, 2].map(j => (a[j] += f.p[i * 3 + j]) * k * 2)));
  const R = f.d > 3 ? 12 : f.d > 1.6 ? 9 : 7, pos = [], nor = [], S = [], MM = [], ix = []; let L = 0; const comp = [0];
  for (let i = 1; i < n; i++) comp.push(L += P[i].distanceTo(P[i - 1]));
  const t = P.map((p, i) => P[Math.min(n - 1, i + 1)].clone().sub(P[Math.max(0, i - 1)]).normalize()), N = new T.Vector3(0, 0, 1);
  if (Math.abs(t[0].z) > .9) N.set(1, 0, 0);
  for (let i = 0; i < n; i++) {
    N.addScaledVector(t[i], -N.dot(t[i])).normalize(); const B = t[i].clone().cross(N);
    for (let j = 0; j <= R; j++) {
      const w = j / R * Math.PI * 2, c = Math.cos(w), s = Math.sin(w), x = N.x * c + B.x * s, y = N.y * c + B.y * s, z = N.z * c + B.z * s;
      pos.push(P[i].x + x * f.d / 2, P[i].y + y * f.d / 2, P[i].z + z * f.d / 2); nor.push(x, y, z); S.push(comp[i] / L); MM.push(comp[i]);
      if (i && j) { const q = i * (R + 1) + j; ix.push(q - R - 2, q - R - 1, q, q - R - 2, q, q - 1); }
    }
  }
  const g = new T.BufferGeometry(), at = (nome, v, q) => g.setAttribute(nome, new T.BufferAttribute(new Float32Array(v), q));
  at('position', pos, 3); at('normal', nor, 3); at('s', S, 1); at('mm', MM, 1); g.setIndex(new T.BufferAttribute(new Uint32Array(ix), 1));
  return { g, P, comp: comp.map(x => x / L), L };
}
/* Só o que é da torre torce junto com ela: o tronco vai de z = 32 (parado) a z = 62 (gira inteiro). */
function materialFio(cor, torre) {
  const u = { ini: { value: 0 }, fim: { value: 1 }, fluxo: { value: 0 }, sent: { value: 1 }, gordo: { value: 0 }, torre: { value: torre ? 1 : 0 } };
  const m = new T.MeshStandardMaterial({ color: cor, roughness: .42, metalness: 0, side: T.DoubleSide, transparent: true });
  m.onBeforeCompile = p => {
    Object.assign(p.uniforms, u, { tempo: comum.tempo, giro: comum.giro });
    p.vertexShader = p.vertexShader.replace('#include <common>', `#include <common>
attribute float s; attribute float mm; varying float vS; varying float vMm; uniform float giro, torre, gordo;
mat2 torce(float z){ float a = giro * torre * smoothstep(32.0, 62.0, z), c = cos(a), q = sin(a); return mat2(c, q, -q, c); }`)
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal.xy = torce(position.z) * objectNormal.xy;')
      .replace('#include <begin_vertex>', 'vec3 transformed = position + normal * gordo; transformed.xy = torce(position.z) * transformed.xy; vS = s; vMm = mm;');
    p.fragmentShader = p.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vS; varying float vMm; uniform float tempo, ini, fim, fluxo, sent;')
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vS < ini || vS > fim) discard;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float onda = fract(vMm / 26.0 - tempo * sent * 1.25); onda = smoothstep(.0, .12, onda) * smoothstep(.46, .2, onda);
totalEmissiveRadiance += mix(diffuse, vec3(1.0, 1.0, .82), mix(.1, .62, smoothstep(.02, .3, dot(diffuse, vec3(.3, .6, .1))))) * onda * fluxo;`);
  };
  m.customProgramCacheKey = () => 'fio'; m.userData.u = u; return m;
}

/* Placa perfurada: os furos e as ilhas de cobre são pintados pela conta da grade de 2,54 mm.
   q = [0 plano xy ou 1 plano xz, desvio x, desvio y, primeira coluna, última, primeira linha, última] */
function furos(mat, [xz, ox, oy, a, b, c, d]) {
  const n = x => x.toFixed(3);
  mat.onBeforeCompile = p => {
    p.vertexShader = p.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO; varying vec3 vNo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO = position; vNo = normal;');
    p.fragmentShader = p.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO; varying vec3 vNo;').replace('#include <color_fragment>', `#include <color_fragment>
{ vec2 q = (${xz ? 'vO.xz' : 'vO.xy'} + vec2(${n(ox)}, ${n(oy)})) / 2.54, k = floor(q + .5); float r = length(q - k) * 2.54, w = length(fwidth(q)) * 1.3;
float dentro = step(.6, abs(${xz ? 'vNo.y' : 'vNo.z'})) * step(${n(a - .1)}, k.x) * step(k.x, ${n(b + .1)}) * step(${n(c - .1)}, k.y) * step(k.y, ${n(d + .1)});
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .46, .2), dentro * (1. - smoothstep(.95 - w, .95 + w, r))); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012, .02, .016), dentro * (1. - smoothstep(.5 - w, .5 + w, r))); }`);
  };
  mat.customProgramCacheKey = () => 'furos' + [xz, ox, oy, a, b, c, d];
}

window.palco3d = async function (el, op = {}) {
  const m = await carrega(), r = new T.WebGLRenderer({ antialias: true, alpha: true }), fino = matchMedia('(pointer: coarse)').matches;
  r.setPixelRatio(Math.min(devicePixelRatio, fino ? 1.75 : 2)); r.toneMapping = T.NeutralToneMapping;
  const tela = r.domElement; tela.tabIndex = 0; tela.setAttribute('role', 'img'); el.prepend(tela);
  const cena = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, 4, 6000); cam.up.set(0, 0, 1);
  cena.environment = new T.PMREMGenerator(r).fromScene(new T.RoomEnvironment(), .04).texture; cena.environmentIntensity = .85;
  const sol = new T.DirectionalLight(0xffffff, 1.7); cena.add(sol, sol.target);
  const mov = new T.OrbitControls(cam, tela); mov.enableDamping = !calmo; mov.dampingFactor = .12; mov.minDistance = 25; mov.maxDistance = 2400;

  /* ---- monta tudo uma vez só */
  const torre = new T.Group(), gira = new T.Group(), bomba = new T.Group(); cena.add(torre, bomba); torre.add(gira);
  const ms = m.malhas.map(x => window.ver3dMalha(x, m.k)), P = new Map(), F = new Map();
  for (const b of m.pecas) {
    const g = new T.Group(), M = new T.Matrix4().fromArray(b.m), cx = new T.Box3(), dela = new T.Box3(), c = { id: b.id, g, op: 0, alvo: 0, brilho: 0, mira: 0, mats: [], linhas: [], torre: b.g === 'torre' };
    for (const [i, cor] of b.f) {
      const a = new T.Mesh(ms[i].cheia, new T.MeshStandardMaterial({ color: cor, roughness: .5, metalness: 0, side: T.DoubleSide, transparent: true })), l = new T.LineSegments(ms[i].riscos, new T.LineBasicMaterial({ color: 0x0b2a33, transparent: true }));
      a.userData.c = c; for (const o of [a, l]) { o.matrixAutoUpdate = false; o.matrix.copy(M); g.add(o); }
      if (b.furos) furos(a.material, b.furos);
      c.mats.push(a.material); c.linhas.push(l.material); ms[i].cheia.computeBoundingBox(); dela.union(ms[i].cheia.boundingBox);
    }
    /* os oito cantos seguem o giro da peça, para a câmera chegar mais perto */
    c.cantos = Array.from({ length: 8 }, (_, i) => new T.Vector3(i & 1 ? dela.max.x : dela.min.x, i & 2 ? dela.max.y : dela.min.y, i & 4 ? dela.max.z : dela.min.z).applyMatrix4(M)); c.cantos.forEach(p => cx.expandByPoint(p));
    c.cx = cx; g.visible = false; P.set(b.id, c);
    (/^(eixo_b|lamina|imas)\[[01]\]$/.test(b.id) && b.g ? gira : /^rotor\./.test(b.id) ? bomba : b.g === 'torre' ? torre : cena).add(g);
  }
  for (const f of m.fios) {
    const t = tubo(f, m.k), mat = materialFio(f.c, f.g === 'torre'), a = new T.Mesh(t.g, mat); a.visible = false; a.frustumCulled = false; cena.add(a);
    F.set(f.id, { id: f.id, a, mat, u: mat.userData.u, P: t.P, comp: t.comp, L: t.L, cor: f.c, op: 0, alvo: 0, r: f.r, fl: 0, torre: f.g === 'torre' });
  }
  /* giro da lâmina em volta do eixo do motor, e do rotor em volta do eixo da bomba */
  const eixo = P.get('eixo_b[0]').cx.getCenter(new T.Vector3()); let giroL = 0, vaga = 2;
  const emVolta = (g, x, y, a) => { g.rotation.z = a; const c = Math.cos(a), s = Math.sin(a); g.position.set(x - (c * x - s * y), y - (s * x + c * y), 0); };
  const eixoB = P.get('rotor.rotor')?.cx.getCenter(new T.Vector3()) ?? eixo;
  function poeGiro() {
    torre.rotation.z = comum.giro.value; emVolta(gira, eixo.x, eixo.y, giroL);
    const a = (vaga - 2) * Math.PI / 6, c = Math.cos(a), s = Math.sin(a), x = eixoB.x * c - eixoB.y * s, y = eixoB.x * s + eixoB.y * c; emVolta(bomba, x, y, 0);
    bomba.rotation.z = a + giroL; const w = a + giroL, C = Math.cos(w), S = Math.sin(w); bomba.position.set(x - (C * eixoB.x - S * eixoB.y), y - (S * eixoB.x + C * eixoB.y), 0);
  }

  /* junta: um nome só para as peças que formam uma placa, como 'placa' ou 'driver[0]' */
  const J = m.junta ?? {}, escolhe = (pad, mapa) => { const o = []; for (const q of [pad].flat()) { if (mapa.has(q)) { o.push(q); continue; } if (mapa === P && J[q]) { o.push(...J[q]); continue; } const re = new RegExp('^' + q.replace(/[.[\]()+?^$|\\]/g, '\\$&').replace(/\*/g, '.*') + '$'); for (const k of mapa.keys()) if (re.test(k)) o.push(k); if (mapa === P) for (const k in J) if (re.test(k)) o.push(...J[k]); } return [...new Set(o)]; };
  const pecas = q => escolhe(q ?? [], P), fios = q => escolhe(q ?? [], F);

  /* ---- animações: cada uma começa em t0 e dura d segundos */
  let agora = 0, trilhas = [], atual = null, so = null, voo = null, rot = [], visivel = true;
  const anima = (ini, d, f) => { if (calmo) return f(1); f(0); trilhas.push({ ini: agora + ini, d, f }); };

  function caixa(lista, janela = {}) {
    const cx = new T.Box3(); cx.pontos = [];
    for (const id of pecas(lista)) { const p = P.get(id); for (const q of p.cantos) { const z = p.fora ? q.clone().add(p.fora) : q; cx.expandByPoint(z); cx.pontos.push(z); } }
    for (const id of [lista].flat()) if (m.pts[id]) for (const s of [-4, 4]) { const q = new T.Vector3(...m.pts[id]).addScalar(s); cx.expandByPoint(q); cx.pontos.push(q); }
    for (const id of fios(lista)) { const f = F.get(id), [a, b] = janela[id] ?? [f.u.ini.value, f.u.fim.value]; f.P.forEach((p, i) => { if (f.comp[i] >= a && f.comp[i] <= b) { cx.expandByPoint(p); cx.pontos.push(p); } }); }
    return cx;
  }
  let vista = null, baixo = false;
  function enquadra(cx, d, folga = 1.16, rapido = false) {
    if (cx.isEmpty()) return; vista = [cx, d, folga]; folga *= 1.05;
    const meio = cx.getCenter(new T.Vector3()), v = new T.Vector3(d[0], d[1], baixo ? -Math.max(.9, Math.abs(d[2])) : d[2]).normalize(), aux = cam.clone();
    aux.position.copy(meio).add(v); aux.lookAt(meio); aux.updateMatrixWorld();
    const inv = aux.matrixWorld.clone().invert(), W = el.clientWidth || 1, H = el.clientHeight || 1, topo = op.livre ? 50 : 0, lado = Math.max(0, ...rot.filter(q => q.lado).map(q => q.w + 9)),
      inteiro = Math.tan(cam.fov * Math.PI / 360), ty = inteiro * (H - topo) / H, tx = inteiro * cam.aspect * Math.max(.35, (W - 2 * lado) / W), Q = cx.pontos.map(p => p.clone().applyMatrix4(inv)); let longe = 0;
    /* duas voltas: acha o meio da silhueta na tela e depois a distância que faz tudo caber */
    for (let k = 0; k < 3; k++) {
      longe = 0; for (const q of Q) longe = Math.max(longe, Math.abs(q.x) / tx + q.z, Math.abs(q.y) / ty + q.z);
      let a = 9, b = -9, c = 9, e = -9; for (const q of Q) { const w = 1 + longe - q.z - 1; a = Math.min(a, q.x / w); b = Math.max(b, q.x / w); c = Math.min(c, q.y / w); e = Math.max(e, q.y / w); }
      const dx = (a + b) / 2 * longe, dy = (c + e) / 2 * longe; for (const q of Q) { q.x -= dx; q.y -= dy; }
      meio.add(new T.Vector3(dx, dy, 0).transformDirection(aux.matrixWorld).multiplyScalar(Math.hypot(dx, dy)));
    }
    longe = 0; for (const q of Q) longe = Math.max(longe, Math.abs(q.x) / tx + q.z, Math.abs(q.y) / ty + q.z);
    const dist = 1 + longe * folga; meio.add(new T.Vector3(0, 1, 0).transformDirection(aux.matrixWorld).multiplyScalar(topo / H * inteiro * dist));   // deixa livre a faixa dos botões
    if (rapido || calmo || !atual) { voo = null; mov.target.copy(meio); cam.position.copy(meio).addScaledVector(v, dist); mov.update(); return; }
    /* voa por um arco: gira a direção e muda alvo e distância juntos */
    const v0 = cam.position.clone().sub(mov.target), d0 = v0.length(), a0 = Math.atan2(v0.y, v0.x), e0 = Math.asin(v0.z / d0), a1 = Math.atan2(v.y, v.x), e1 = Math.asin(v.z); let da = a1 - a0; da -= Math.round(da / (2 * Math.PI)) * 2 * Math.PI;
    voo = { t: 0, d: 1.15, m0: mov.target.clone(), m1: meio, f(x) { const e = e0 + (e1 - e0) * x, a = a0 + da * x, q = d0 * Math.pow(dist / d0, x); mov.target.lerpVectors(this.m0, this.m1, x); cam.position.set(Math.cos(a) * Math.cos(e), Math.sin(a) * Math.cos(e), Math.sin(e)).multiplyScalar(q).add(mov.target); } };
  }

  /* Uma cena:
     s peças inteiras, v peças de vidro, n {peça: [dx,dy,dz]} chegam voando, uma a cada `ritmo` segundos (e só aparecem na vez delas), pl plugues que descem depois dos fios,
     f {fio: [de,até]} ou lista: fios novos, a {fio: [de,até]} ou lista: fios já postos, vem 'fim' cresce ao contrário,
     volta: fios em que o sinal vai para o ESP32, foco, d direção da câmera, folga, r rótulos */
  const janelas = q => Array.isArray(q) || typeof q === 'string' ? Object.fromEntries(fios(q).map(i => [i, [0, 1]])) : Object.fromEntries(Object.entries(q ?? {}).flatMap(([k, w]) => fios(k).map(i => [i, w])));
  function mostra(c, { rapido = false, camera = true } = {}) {
    trilhas = []; so = null; atual = atual ? c : (rapido = true, c);
    const S = new Set(pecas(c.s)), V = new Set(pecas(c.v)), ordem = Object.entries(c.n ?? {}).map(([k, d]) => [pecas(k), d]), N = new Set(ordem.flatMap(o => o[0])), AB = Object.fromEntries(Object.entries(c.abre ?? {}).flatMap(([k, d]) => pecas(k).map(i => [i, d]))), PL = pecas(c.pl), fn = janelas(c.f), fa = janelas(c.a), volta = new Set(fios(c.volta));
    for (const p of P.values()) {
      const ab = AB[p.id]; p.fora = ab ? new T.Vector3(...ab) : null;
      p.alvo = S.has(p.id) || PL.includes(p.id) ? 1 : V.has(p.id) ? c.vidro ?? .15 : N.has(p.id) ? 1 : 0; p.brilho = 0; p.g.position.set(...(ab ?? [0, 0, 0]));
      if (rapido) p.op = p.alvo;
    }
    const vez = i => .35 + (c.ritmo ? i * c.ritmo : Math.min(i, 8) * .1);
    ordem.forEach(([ids, de], i) => { const d = new T.Vector3(...de); for (const id of ids) { const p = P.get(id); anima(vez(i), .85, x => { if (c.ritmo) p.alvo = x ? 1 : 0; const e = 1 - suave(x); p.g.position.copy(d).multiplyScalar(e); if (p.fora) p.g.position.addScaledVector(p.fora, 1 - e); p.brilho = Math.sin(Math.PI * x) * .8; }); if (rapido) p.op = p.alvo; } });
    const t0 = ordem.length ? Math.max(1.05, c.ritmo ? vez(ordem.length - 1) + .8 : 0) : .55, novos = Object.keys(fn), junto = Math.min(.09, .7 / (novos.length || 1));
    for (const f of F.values()) {
      const j = fn[f.id] ?? fa[f.id]; f.alvo = f.id in fn ? 1 : f.id in fa ? c.velhos ?? .5 : 0; f.fl = f.id in fn || c.vivo && f.id in fa ? 1 : 0; f.u.sent.value = volta.has(f.id) ? -1 : 1; f.u.gordo.value = 0;
      if (rapido || f.id in fn) f.op = f.alvo;
      if (!j) continue;
      if (f.id in fn && !(rapido && calmo)) {
        const i = novos.indexOf(f.id), antes = fa[f.id], fim = c.vem === 'fim'; f.u.fluxo.value = 0;
        anima(t0 + i * junto, Math.min(1.7, .6 + f.L / 260), x => { const e = suave(x); if (antes) { f.u.ini.value = antes[0] + (j[0] - antes[0]) * e; f.u.fim.value = antes[1] + (j[1] - antes[1]) * e; } else { f.u.ini.value = fim ? j[1] + (j[0] - j[1]) * e : j[0]; f.u.fim.value = fim ? j[1] : j[0] + (j[1] - j[0]) * e; } });
      } else { f.u.ini.value = j[0]; f.u.fim.value = j[1]; }
    }
    PL.forEach((id, i) => { const p = P.get(id), h = c.alto ?? 13; anima((novos.length ? t0 + 1.15 : .5) + i * .25, .55, x => { p.g.position.z = h * (1 - suave(x)); p.brilho = Math.sin(Math.PI * x); }); });
    rotulos(c.r ?? []);
    if (camera) enquadra(caixa(c.foco ?? [...(c.s ?? []), ...N], { ...fa, ...fn }), c.d ?? [-.5, -.9, .8], c.folga, rapido);
    acorda();
  }
  /* destaca um fio só, ou volta ao normal */
  function destaca(q) { so = q ? new Set(fios(q)) : null; acorda(); }

  /* ---- rótulos em HTML, com um risco até a peça */
  const cxR = document.createElement('div'); cxR.className = 'rotulos'; const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); cxR.append(svg); el.append(cxR);
  function ponto(q) {
    if (Array.isArray(q)) return new T.Vector3(...q);
    if (m.pts[q]) return new T.Vector3(...m.pts[q]);
    if (F.has(q)) { const f = F.get(q); return f.P[f.P.length >> 1].clone(); }
    const [id, onde] = q.split('@'), f = F.get(id); if (f) return f.P[Math.round((f.P.length - 1) * +onde)].clone();
    const cx = new T.Box3(); for (const i of pecas(id)) cx.union(P.get(i).cx); if (cx.isEmpty()) return null; const c = cx.getCenter(new T.Vector3()); if (onde !== 'meio') c.z = cx.max.z; return c;
  }
  function rotulos(L) {
    cxR.querySelectorAll('div').forEach(e => e.remove()); svg.replaceChildren();
    rot = L.map(o => {
      const p = ponto(o.p); if (!p) return null; p.z += o.z ?? 0; const e = document.createElement('div'); e.textContent = o.t; e.className = o.lado ? `mini ${o.lado}` : o.forte ? 'forte' : ''; if (o.cor) e.style.setProperty('--c', o.cor); if (o.apaga) e.classList.add('apaga'); cxR.append(e);
      let l = null, b = null; if (!o.lado) { l = document.createElementNS(svg.namespaceURI, 'line'); b = document.createElementNS(svg.namespaceURI, 'circle'); b.setAttribute('r', 4); svg.append(l, b); if (o.cor) b.style.fill = o.cor; }
      return { p, e, l, b, lado: o.lado, dx: o.dx ?? 0, dy: o.dy ?? -38, torre: o.torre, w: e.offsetWidth, h: e.offsetHeight };
    }).filter(Boolean);
  }
  const V3 = new T.Vector3();
  function poeRotulos() {
    const W = el.clientWidth, H = el.clientHeight, livres = [], bl = op.livre ? W - op.livre.offsetWidth - 18 : W;
    for (const q of rot) {
      V3.copy(q.p); if (q.torre) V3.applyAxisAngle(new T.Vector3(0, 0, 1), comum.giro.value); V3.project(cam); const x = (V3.x + 1) / 2 * W, y = (1 - V3.y) / 2 * H, some = V3.z > 1 || x < -20 || x > W + 20 || y < -20 || y > H + 20;
      q.e.style.visibility = some ? 'hidden' : ''; if (q.l) q.l.style.visibility = q.b.style.visibility = some ? 'hidden' : ''; if (some) continue;
      q.x = x; q.y = y;
      if (q.lado) { q.e.style.transform = `translate(${q.lado === 'e' ? x - q.w - 9 : x + 9}px,${y - q.h / 2}px)`; continue; }
      q.cx = Math.min(W - q.w / 2 - 6, Math.max(q.w / 2 + 6, x + q.dx)); q.cy = y + q.dy; livres.push(q);
    }
    const dentro = q => { q.cy = Math.min(H - q.h / 2 - 6, Math.max(q.h / 2 + (q.cx + q.w / 2 > bl ? 56 : 6), q.cy)); }; livres.forEach(dentro);
    for (let k = 0; k < 10; k++) for (let i = 0; i < livres.length; i++) for (let j = i + 1; j < livres.length; j++) {
      const a = livres[i], b = livres[j], ox = (a.w + b.w) / 2 + 6 - Math.abs(a.cx - b.cx), oy = (a.h + b.h) / 2 + 4 - Math.abs(a.cy - b.cy); if (ox <= 0 || oy <= 0) continue;
      const s = (a.cy <= b.cy ? 1 : -1) * oy / 2; a.cy -= s; b.cy += s; dentro(a); dentro(b);
    }
    for (const q of livres) {
      q.e.style.transform = `translate(${q.cx - q.w / 2}px,${q.cy - q.h / 2}px)`;
      q.l.setAttribute('x1', q.x); q.l.setAttribute('y1', q.y); q.l.setAttribute('x2', Math.min(q.cx + q.w / 2 - 8, Math.max(q.cx - q.w / 2 + 8, q.x))); q.l.setAttribute('y2', q.cy + (q.y > q.cy ? q.h / 2 : -q.h / 2)); q.b.setAttribute('cx', q.x); q.b.setAttribute('cy', q.y);
    }
  }

  /* ---- quadro a quadro */
  let antes = 0, rodando = false, aoQuadro = null, largo = 0, rodopio = 0;
  function quadro(t) {
    if (!visivel || document.hidden) { rodando = false; return; }
    const dt = Math.min(.05, (t - antes) / 1000 || 0); antes = t; passa(dt); requestAnimationFrame(quadro);
  }
  function passa(dt) {
    agora += dt; if (!calmo) comum.tempo.value = agora;
    if (voo) { voo.t += dt; const x = voo.t / voo.d; voo.f(suave(x)); if (x >= 1) voo = null; }
    else if (rodopio) { const v = cam.position.clone().sub(mov.target).applyAxisAngle(cam.up, rodopio * dt); cam.position.copy(mov.target).add(v); }
    trilhas = trilhas.filter(a => { const x = (agora - a.ini) / a.d; if (x > 0) a.f(Math.min(1, x)); return x < 1; });
    aoQuadro?.(dt); const q = calmo ? 1 : 1 - Math.exp(-dt * 9);
    for (const p of P.values()) {
      const quer = p.alvo * (so && p.alvo < 1 ? .7 : 1); p.op += (quer - p.op) * q; if (Math.abs(quer - p.op) < .004) p.op = quer; p.g.visible = p.op > .004; if (!p.g.visible) continue;
      const cheio = p.op > .985; for (const a of p.mats) { a.opacity = cheio ? 1 : p.op; a.depthWrite = p.op > .6; if (a.transparent === cheio) { a.transparent = !cheio; a.needsUpdate = true; } a.emissive.setRGB(.2, .6, .1); a.emissiveIntensity = Math.max(p.brilho * .5, p.mira * .34); }
      for (const a of p.linhas) a.opacity = cheio ? .3 : Math.min(.3, .1 + p.op * .6) * Math.min(1, p.op * 9);
    }
    for (const f of F.values()) {
      const eu = !so || so.has(f.id), quer = eu ? (so ? 1 : f.alvo) : f.alvo * .12; f.op += (quer - f.op) * q; if (Math.abs(quer - f.op) < .004) f.op = quer; f.a.visible = f.op > .004; if (!f.a.visible) continue;
      f.mat.opacity = f.op; f.mat.depthWrite = f.op > .4; f.u.fluxo.value += ((eu && (f.fl || so) ? 1 : 0) - f.u.fluxo.value) * q * .6; f.u.gordo.value += ((so && eu ? .35 : 0) - f.u.gordo.value) * q;
    }
    poeGiro(); mov.update(); sol.position.copy(cam.position).add(V3.set(-60, 0, 160)); sol.target.position.copy(mov.target); r.render(cena, cam); poeRotulos();
  }
  function acorda() { if (!rodando && visivel && !document.hidden) { rodando = true; antes = performance.now(); requestAnimationFrame(quadro); } }
  document.addEventListener('visibilitychange', acorda);
  new IntersectionObserver(e => { visivel = e[0].isIntersecting; acorda(); }).observe(el);
  new ResizeObserver(() => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); if (vista && Math.abs(w - largo) > 30) enquadra(...vista, true); largo = w; }).observe(el);
  { const w = el.clientWidth || 300, h = el.clientHeight || 300; r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); largo = w; }

  /* ---- toque: arrastar gira, tocar escolhe a peça ou o fio */
  const raio = new T.Raycaster(); let ini = null;
  function embaixo(e) {
    const b = tela.getBoundingClientRect(); raio.setFromCamera(new T.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), cam);
    const fa = raio.intersectObjects([...F.values()].filter(f => f.op > .3 && !f.torre || f.op > .3 && !comum.giro.value).map(f => f.a), false).find(h => { const f = [...F.values()].find(x => x.a === h.object), i = Math.floor(h.face.a / (h.object.geometry.attributes.s.count / f.P.length)); h.f = f; return f.comp[i] >= f.u.ini.value && f.comp[i] <= f.u.fim.value; });
    const acha = f => raio.intersectObjects([...P.values()].filter(f).flatMap(p => p.g.children.filter(o => o.isMesh)), false)[0], alvo = acha(p => p.op > .6);
    if (fa && (!alvo || fa.distance < alvo.distance + 1.5)) return { fio: fa.f.id };
    const a = alvo ?? acha(p => p.op > .05); return { peca: a ? a.object.userData.c.id : null, vidro: !alvo };   // sem peça inteira ali, vale a de vidro
  }
  tela.addEventListener('pointerdown', e => { ini = [e.clientX, e.clientY]; voo = null; rodopio = 0; op.aoPassar?.(null); });
  tela.addEventListener('wheel', () => { voo = null; op.aoPassar?.(null); }, { passive: true });
  tela.addEventListener('pointerup', e => {
    const parado = ini && Math.hypot(e.clientX - ini[0], e.clientY - ini[1]) <= 6; ini = null; if (!parado) return;
    const a = embaixo(e); if (a.fio) op.aoFio?.(a.fio); else op.aoPeca?.(a.peca);
  });
  /* mouse parado sobre uma peça: avisa a página, que mostra o nome e a foto */
  let onde = null, marcado = 0;
  const olha = () => { marcado = 0; if (!onde || ini || voo) return; const a = embaixo(onde); tela.style.cursor = a.peca || a.fio ? 'pointer' : ''; op.aoPassar?.(a.fio ? null : a.peca, onde, a.vidro); };
  tela.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || e.buttons) return; onde = { clientX: e.clientX, clientY: e.clientY }; marcado ||= setTimeout(olha, 70); });
  tela.addEventListener('pointerleave', () => { onde = null; op.aoPassar?.(null); });
  tela.addEventListener('keydown', e => {
    const s = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (e.key === '+' || e.key === '-') { cam.position.sub(mov.target).multiplyScalar(e.key === '+' ? .9 : 1.1).add(mov.target); return; }
    if (!s) return; e.preventDefault(); e.stopPropagation(); voo = null;
    const q = cam.position.clone().sub(mov.target), L = q.length(), az = Math.atan2(q.y, q.x) + s[0] * .14, al = Math.max(-1.5, Math.min(1.5, Math.asin(q.z / L) - s[1] * .14));
    cam.position.set(Math.cos(az) * Math.cos(al), Math.sin(az) * Math.cos(al), Math.sin(al)).multiplyScalar(L).add(mov.target);
  });

  return {
    mostra, destaca, rotulos, acorda, fios, pecas, corDe: id => F.get(id)?.cor, resistorDe: id => F.get(id)?.r,
    foca(q, d, folga) { enquadra(caixa(q), d, folga); acorda(); },
    centra(rapido) { if (vista) enquadra(...vista, rapido); acorda(); },
    porBaixo(b) { baixo = b; if (vista) enquadra(...vista); acorda(); }, estaBaixo: () => baixo,
    rodopia(v) { rodopio = calmo ? 0 : v; acorda(); }, legenda(t) { tela.setAttribute('aria-label', t); },
    avanca(s) { for (; s > 0; s -= .05) passa(.05); return tela; },   // usado para tirar fotos das cenas
    /* para a simulação */
    giro(g) { if (g !== undefined) comum.giro.value = g; return comum.giro.value; }, lamina(g) { if (g !== undefined) giroL = g; return giroL; }, vaga(v) { vaga = v; },
    acende(q, volta = []) { const A = new Set(fios(q)), B = new Set(fios(volta)); for (const f of F.values()) { const on = A.has(f.id) || B.has(f.id); f.fl = on ? 1 : 0; f.alvo = f.alvo ? (on ? 1 : .22) : 0; f.u.sent.value = B.has(f.id) ? -1 : 1; } },
    mira(q) { const S = new Set(q ? pecas(q) : []); for (const p of P.values()) p.mira = S.has(p.id) ? 1 : 0; acorda(); },
    brilha(q, v = 1) { for (const p of P.values()) p.brilho = 0; for (const i of pecas(q)) P.get(i).brilho = v; }, cadaQuadro(f) { aoQuadro = f; acorda(); }, calmo
  };
};
})();
