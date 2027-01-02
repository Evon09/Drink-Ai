/* Palco 3D do guia do circuito, com three.js. As peças e os fios ficam em modelos/circuito.js, ou em circuito7.js quando a fonte vai dentro do rodapé.
   Cada fio é um caminho: ele cresce de uma ponta à outra e mostra para que lado a corrente ou o sinal anda. */
(() => {
const T = window.THREE, base = document.currentScript.src.replace(/[^/]*$/, ''), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
let modelo = null, vindo = null; window.drinkaiCircuito = m => { modelo = m; window.drinkaiLigacoes = { lig: m.lig, furo: m.furo }; };
const carrega = () => vindo ??= new Promise((ok, erro) => {
  const s = document.createElement('script'); s.src = base + 'modelos/circuito' + (window.fonte?.dentro ? '7' : '') + '.js';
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
  at('position', pos, 3); at('normal', nor, 3); at('s', S, 1); at('mm', MM, 1); at('prata', S.map(() => 0), 1); g.setIndex(new T.BufferAttribute(new Uint32Array(ix), 1));
  return { g, P, comp: comp.map(x => x / L), L };
}
/* Ligação soldada na placa, feita de partes: t trilha (fio sem capa, deitado de furo em furo), j jumper (fio com capa, por cima das trilhas) e r resistor.
   Trilhas e jumpers ficam na face da solda, embaixo da placa; o corpo do resistor fica na face das peças. Os pontos vêm em mm, no plano da placa M. */
const GROSSA = 1.6;
function ligacao(f, M) {
  const pos = [], nor = [], mm = [], prata = [], ix = [], P = [], comp = []; let andou = 0, corpo = null;
  const anel = (q, a, b, R, m, pr) => { for (let j = 0; j <= R; j++) { const w = j / R * Math.PI * 2, c = Math.cos(w), s = Math.sin(w), n = a[0].clone().multiplyScalar(c / a[1]).addScaledVector(b[0], s / b[1]).normalize(); pos.push(...q.clone().addScaledVector(a[0], a[1] * c).addScaledVector(b[0], b[1] * s)); nor.push(...n); mm.push(m); prata.push(pr); } };
  const costura = (ini, aneis, R) => { for (let i = 1; i < aneis; i++) for (let j = 1; j <= R; j++) { const q = ini + i * (R + 1) + j; ix.push(q - R - 2, q - R - 1, q, q - R - 2, q, q - 1); } };
  const V = (u, v, z) => new T.Vector3(u, v, z), Z = V(0, 0, 1);
  /* pingo de solda: meia bola achatada, com o topo para baixo */
  const pingo = (u, v, m, r, h) => { const ini = nor.length / 3; for (let i = 0; i <= 4; i++) { const a = i / 4 * Math.PI / 2, rr = Math.max(.01, r * Math.cos(a)), z = -GROSSA - h * Math.sin(a); for (let j = 0; j <= 12; j++) { const w = j / 12 * Math.PI * 2; pos.push(u + rr * Math.cos(w), v + rr * Math.sin(w), z); nor.push(...V(Math.cos(a) * Math.cos(w) / r, Math.cos(a) * Math.sin(w) / r, -Math.sin(a) / h).normalize()); mm.push(m); prata.push(1); } } costura(ini, 5, 12); };
  const tubo = (Q, r, nu) => {   // Q = pontos; nu = quantos mm de cada ponta estão sem capa
    const T0 = Q.reduce((a, q, i) => a + (i ? q.distanceTo(Q[i - 1]) : 0), 0), pr = d => d < nu || d > T0 - nu, R = [Q[0]]; let d = 0;   // pontos a mais onde a capa começa e acaba
    for (let i = 1; i < Q.length; i++) { const l = Q[i].distanceTo(Q[i - 1]); for (const x of [nu - .02, nu + .02, T0 - nu - .02, T0 - nu + .02]) if (x > d + .005 && x < d + l - .005) R.push(Q[i - 1].clone().lerp(Q[i], (x - d) / l)); R.push(Q[i]); d += l; } Q = R;
    const c = [0]; for (let i = 1; i < Q.length; i++) c.push(c[i - 1] + Q[i].distanceTo(Q[i - 1])); const L = c.at(-1), ini = nor.length / 3, N = V(0, 0, 1);
    Q.forEach((q, i) => { const t = Q[Math.min(Q.length - 1, i + 1)].clone().sub(Q[Math.max(0, i - 1)]).normalize(); if (Math.abs(N.dot(t)) > .95) N.set(Math.abs(t.x) > .5 ? 0 : 1, Math.abs(t.x) > .5 ? 1 : 0, 0); N.addScaledVector(t, -N.dot(t)).normalize(); const k = pr(c[i]); anel(q, [N.clone(), k ? r * .55 : r], [t.clone().cross(N), k ? r * .55 : r], 8, andou + c[i], +k); P.push(q.clone()); comp.push(andou + c[i]); });
    costura(ini, Q.length, 8); return L;
  };
  const redondo = (Q, R) => { const o = [Q[0]]; for (let i = 1; i < Q.length - 1; i++) { const a = Q[i - 1].clone().sub(Q[i]), b = Q[i + 1].clone().sub(Q[i]), q = Math.min(R, a.length() * .45, b.length() * .45), A = Q[i].clone().addScaledVector(a.normalize(), q), B = Q[i].clone().addScaledVector(b.normalize(), q); for (let t = 0; t <= 4; t++) o.push(A.clone().lerp(Q[i], t / 4).lerp(Q[i].clone().lerp(B, t / 4), t / 4)); } return [...o, Q.at(-1)]; };
  const larga = f.w ? 1.16 : .92, pr = f.w ? 1.1 : .95, fio = f.w ? .85 : .56;
  for (const [tipo, q] of f.t) {
    const n = q.length / 2, U = Array.from({ length: n }, (_, i) => [q[i * 2], q[i * 2 + 1]]);
    if (tipo === 't') {
      const ini = nor.length / 3, c0 = andou; let c = andou;
      U.forEach(([u, v], i) => {
        if (i) c += Math.hypot(u - U[i - 1][0], v - U[i - 1][1]); const d = [U[i - 1], U[i + 1]].map((w, k) => w && V(...(k ? [w[0] - u, w[1] - v] : [u - w[0], v - w[1]]), 0).normalize()), t = (d[0] ?? d[1]).clone().add(d[1] ?? d[0]).normalize(), lado = V(-t.y, t.x, 0), abre = 1 / Math.max(.5, t.dot(d[0] ?? d[1]));
        anel(V(u, v, -GROSSA), [lado, larga * abre], [V(0, 0, -1), .55], 12, c, 0); P.push(V(u, v, -GROSSA - .5)); comp.push(c);
      });
      costura(ini, n, 12); let m = c0; U.forEach(([u, v], i) => { if (i) m += Math.hypot(u - U[i - 1][0], v - U[i - 1][1]); pingo(u, v, m, pr * .6, .78); }); andou = c;
    } else if (tipo === 'j') {
      /* deitado numa altura, em pé na outra: onde dois jumpers se cruzam, um passa por cima do outro */
      const alto = i => -GROSSA - (Math.abs(U[i][1] - U[i - 1][1]) < .01 ? 1.5 : 2.55), Q = [V(...U[0], -GROSSA - .3)]; for (let i = 1; i < n; i++) Q.push(V(...U[i - 1], alto(i)), V(...U[i], alto(i))); Q.push(V(...U[n - 1], -GROSSA - .3));
      const m = andou; pingo(...U[0], m, pr * 1.08, 1); const L = tubo(redondo(Q, .7), fio, 2.2); andou += L; pingo(...U[n - 1], andou, pr * 1.08, 1);
    } else {
      const [a, b] = U, m = andou; pingo(...a, m, 1, .85); const L = tubo(redondo([V(...a, -GROSSA - .4), V(...a, 1.25), V(...b, 1.25), V(...b, -GROSSA - .4)], .7), .55, 99); andou += L; pingo(...b, andou, 1, .85);
      const A = V(...a, 1.25), B = V(...b, 1.25), meio = A.clone().lerp(B, .5); corpo = [meio.clone().applyMatrix4(M).toArray(), meio.clone().add(B.sub(A).normalize()).applyMatrix4(M).toArray(), 6.3];
    }
  }
  const g = new T.BufferGeometry(), at = (nome, v, q) => g.setAttribute(nome, new T.BufferAttribute(new Float32Array(v), q)), L = andou || 1;
  at('position', pos, 3); at('normal', nor, 3); at('s', mm.map(x => x / L), 1); at('mm', mm, 1); at('prata', prata, 1); g.setIndex(new T.BufferAttribute(new Uint32Array(ix), 1)); g.applyMatrix4(M);
  P.forEach(p => p.applyMatrix4(M)); return { g, P, comp: comp.map(x => x / L), L, corpo };
}
/* Só o que é da torre torce junto com ela: o tronco vai de z = 32 (parado) a z = 62 (gira inteiro). */
function materialFio(cor, torre, igual) {
  const u = igual ?? { ini: { value: 0 }, fim: { value: 1 }, fluxo: { value: 0 }, sent: { value: 1 }, gordo: { value: 0 }, torre: { value: torre ? 1 : 0 } };
  const m = new T.MeshStandardMaterial({ color: cor, roughness: .42, metalness: 0, side: T.DoubleSide, transparent: true });
  m.onBeforeCompile = p => {
    Object.assign(p.uniforms, u, { tempo: comum.tempo, giro: comum.giro });
    p.vertexShader = p.vertexShader.replace('#include <common>', `#include <common>
attribute float s; attribute float mm; attribute float prata; varying float vS; varying float vMm; varying float vPr; uniform float giro, torre, gordo;
mat2 torce(float z){ float a = giro * torre * smoothstep(32.0, 62.0, z), c = cos(a), q = sin(a); return mat2(c, q, -q, c); }`)
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal.xy = torce(position.z) * objectNormal.xy;')
      .replace('#include <begin_vertex>', 'vec3 transformed = position + normal * gordo; transformed.xy = torce(position.z) * transformed.xy; vS = s; vMm = mm; vPr = prata;');
    p.fragmentShader = p.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vS; varying float vMm; varying float vPr; uniform float tempo, ini, fim, fluxo, sent;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5, .54, .55), step(.5, vPr));')
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vS < ini || vS > fim) discard;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float onda = fract(vMm / 26.0 - tempo * sent * 1.25); onda = smoothstep(.0, .12, onda) * smoothstep(.46, .2, onda);
totalEmissiveRadiance += mix(diffuse, vec3(1.0, 1.0, .82), mix(.1, .62, smoothstep(.02, .3, dot(diffuse, vec3(.3, .6, .1))))) * onda * fluxo;`);
    if (igual) p.fragmentShader = p.fragmentShader.replace('step(.5, vPr)', '0.0').replace('#include <opaque_fragment>', 'outgoingLight = diffuseColor.rgb;\n#include <opaque_fragment>');   // sombra: cor lisa, sem luz
  };
  m.customProgramCacheKey = () => 'fio' + !!igual; m.userData.u = u; return m;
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

/* Mapa da placa: régua com letras e números em volta, o contorno de cada peça e o nome de cada pino.
   lado 1 é a face das peças; lado -1 é a face da solda, com tudo no lugar certo para quem virou a placa. */
const PASSO = 2.54, REGUA = 5, EN = window.lingua === 'en' ? { ENTRADA: 'INPUT', 'SAÍDA': 'OUTPUT', 'FUSÍVEL': 'FUSE', CONVERSOR: 'CONVERTER', entra: 'in', sai: 'out' } : {};
function pintaMapa(q, furo, pre, lado) {
  const E = 22, [x0, y0, x1, y1] = q.b, W = x1 - x0 + 2 * REGUA, H = y1 - y0 + 2 * REGUA, tela = document.createElement('canvas'); tela.width = Math.round(W * E); tela.height = Math.round(H * E);
  const c = tela.getContext('2d'), X = u => (u - x0 + REGUA) * E, Y = v => (lado > 0 ? y1 + REGUA - v : v - y0 + REGUA) * E, mm = (i, j) => [i * PASSO + q.o[0], j * PASSO + q.o[1]];
  const texto = (t, u, v, tam, cor, al = 'c', g = 0, peso = 700) => { c.save(); c.translate(X(u), Y(v)); c.rotate(-g * lado * Math.PI / 180); c.font = `${peso} ${tam * E}px "M PLUS Rounded 1c","Segoe UI",sans-serif`; c.textAlign = { c: 'center', l: 'left', r: 'right' }[al]; c.textBaseline = 'middle'; c.fillStyle = cor; c.fillText(t, 0, tam * E * .04); c.restore(); };
  /* régua */
  c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(0, 0, tela.width, tela.height, 2.4 * E); c.rect(X(x0), REGUA * E, (x1 - x0) * E, (y1 - y0) * E); c.fill('evenodd');
  for (let i = q.i[0]; i <= q.i[1]; i++) for (const v of [y0 - REGUA / 2, y1 + REGUA / 2]) texto(String.fromCharCode(65 + i - q.i[0]), mm(i, 0)[0], v, 2.3, '#173540');
  for (let j = q.j[0]; j <= q.j[1]; j++) for (const u of [x0 - REGUA / 2, x1 + REGUA / 2]) texto(String(q.j[1] - j + 1), u, mm(0, j)[1], 2.05, '#173540');
  /* a placa em cor clara, para os fios aparecerem: verde na face das peças, cobre na face da solda */
  const [fundo, bola, risco] = lado > 0 ? ['#e2f1e5', '#c0dac7', '#6f9d87'] : ['#f5e8d6', '#e2c8a4', '#ab8656']; c.fillStyle = '#ffffff'; c.fillRect(X(x0), REGUA * E, (x1 - x0) * E, (y1 - y0) * E); const yb = q.borda ?? y1; c.fillStyle = fundo; c.fillRect(X(x0), Math.min(Y(y0), Y(yb)), (x1 - x0) * E, (yb - y0) * E); c.fillStyle = bola;
  for (let i = q.i[0]; i <= q.i[1]; i++) for (let j = q.j[0]; j <= q.j[1]; j++) { const [u, v] = mm(i, j); c.beginPath(); c.arc(X(u), Y(v), .5 * E, 0, 7); c.fill(); }
  /* contornos e pinos */
  c.lineJoin = 'round';
  for (const [n, a, b, d, e, tx, ty, g, al] of q.cx) {
    const [ax, ay] = mm(a, b), [bx, by] = mm(d, e); c.beginPath(); c.roundRect(X(ax), Math.min(Y(ay), Y(by)), (bx - ax) * E, (by - ay) * E, 1.1 * E); c.fillStyle = '#ffffff8c'; c.fill(); c.lineWidth = .28 * E; c.strokeStyle = risco; c.stroke();
    texto(EN[n] ?? n, ...mm(tx, ty), 2, '#173540', al, g, 800);
  }
  for (const [k, [, u, v]] of Object.entries(furo)) if (k.startsWith(pre + '.') && k[2] !== '@') { c.beginPath(); c.arc(X(u), Y(v), .82 * E, 0, 7); c.fillStyle = '#f2c230'; c.fill(); c.lineWidth = .2 * E; c.strokeStyle = '#7a5a08'; c.stroke(); }
  for (const [n, a, b, g, al] of q.tx) texto(EN[n] ?? n, ...mm(a, b), 1.5, '#24474f', al, g);
  return tela;
}

window.palco3d = async function (el, op = {}) {
  const m = await carrega(), r = new T.WebGLRenderer({ antialias: true, alpha: true }), fino = matchMedia('(pointer: coarse)').matches;
  r.setPixelRatio(Math.min(devicePixelRatio, fino ? 1.75 : 2)); r.toneMapping = T.NeutralToneMapping;
  const tela = r.domElement; tela.tabIndex = 0; tela.setAttribute('role', 'img'); el.prepend(tela);
  const cena = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, 4, 6000); cam.up.set(0, 0, 1);
  const ilumina = window.ver3dLuz(r, cena, cam, 0);
  const mov = new T.OrbitControls(cam, tela); mov.enableDamping = !calmo; mov.dampingFactor = .12; mov.minDistance = 25; mov.maxDistance = 2400;

  /* ---- monta tudo uma vez só */
  const torre = new T.Group(), gira = new T.Group(), bomba = new T.Group(); cena.add(torre, bomba); torre.add(gira);
  let baixo = false; const ms = m.malhas.map(x => window.ver3dMalha(x, m.k)), P = new Map(), F = new Map();
  for (const b of m.pecas) {
    const g = new T.Group(), M = new T.Matrix4().fromArray(b.m), cx = new T.Box3(), dela = new T.Box3(), c = { id: b.id, g, op: 0, alvo: 0, brilho: 0, mira: 0, mats: [], linhas: [], torre: b.g === 'torre' };
    for (const [i, cor] of b.f) {
      const a = new T.Mesh(ms[i].cheia, new T.MeshStandardMaterial({ color: cor, roughness: .5, metalness: 0, side: T.DoubleSide, transparent: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })), l = new T.LineSegments(ms[i].riscos, new T.LineBasicMaterial({ color: 0x0b2a33, transparent: true }));
      a.userData.c = c; for (const o of [a, l]) { o.matrixAutoUpdate = false; o.matrix.copy(M); g.add(o); }
      if (b.furos) furos(a.material, b.furos);
      c.mats.push(a.material); c.linhas.push(l.material); ms[i].cheia.computeBoundingBox(); dela.union(ms[i].cheia.boundingBox);
    }
    /* os oito cantos seguem o giro da peça, para a câmera chegar mais perto */
    c.cantos = Array.from({ length: 8 }, (_, i) => new T.Vector3(i & 1 ? dela.max.x : dela.min.x, i & 2 ? dela.max.y : dela.min.y, i & 4 ? dela.max.z : dela.min.z).applyMatrix4(M)); c.cantos.forEach(p => cx.expandByPoint(p));
    c.cx = cx; g.visible = false; P.set(b.id, c);
    (/^(eixo_b|lamina|imas)\[[01]\]$/.test(b.id) && b.g ? gira : /^rotor\./.test(b.id) ? bomba : b.g === 'torre' ? torre : cena).add(g);
  }
  /* corpo do resistor: rc = [meio, outro ponto na mesma direção, comprimento] */
  function corpo([meio, outro, L], pai, valor) {
    const g = new T.Group(), mats = [], cil = (d, l, y, cor) => { const o = new T.Mesh(new T.CylinderGeometry(d / 2, d / 2, l, 16), new T.MeshStandardMaterial({ color: cor, roughness: .55, transparent: true })); o.position.y = y; mats.push(o.material); g.add(o); };
    cil(2.3, L, 0, '#e2c58f'); (/^4/.test(valor) ? ['#e8c21f', '#7a4fb5', '#c0302b', '#b98a1e'] : /^330/.test(valor) ? ['#e8851f', '#e8851f', '#6b3e1e', '#b98a1e'] : ['#6b3e1e', '#1d1d1d', '#e07b1f', '#b98a1e']).map((cor, i) => [cor, [-.3, -.12, .06, .3][i]]).forEach(([cor, y]) => cil(2.42, L * .08, y * L, cor));
    const p = new T.Vector3(...meio); g.position.copy(p); g.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(...outro).sub(p).normalize()); pai.add(g); return mats;
  }
  /* o que está atrás da placa aparece fraquinho, como se ela fosse de vidro: a mesma forma, desenhada só onde algo a esconde (6 = GreaterDepth) */
  function sombra(f, torre) {
    const mat = materialFio(f.cor, torre, f.u), o = new T.Mesh(f.a.geometry, mat); f.sombra = [mat]; f.a.add(o);
    if (f.corpo) { const g = f.a.children[0].clone(); g.children.forEach(x => { x.material = x.material.clone(); f.sombra.push(x.material); }); g.children.forEach(x => { x.renderOrder = 1.5; }); f.a.add(g); }
    o.renderOrder = 1.5; o.frustumCulled = false; f.sombra.forEach(x => { x.depthFunc = 6; x.depthWrite = false; x.transparent = true; x.side = T.FrontSide; });
  }
  for (const f of m.fios) {
    const t = f.t ? ligacao(f, new T.Matrix4().fromArray(m.quadros[f.q].m)) : tubo(f, m.k), mat = materialFio(f.c, f.g === 'torre'), a = new T.Mesh(t.g, mat); a.visible = false; a.frustumCulled = false; cena.add(a); if (t.corpo) f.rc = t.corpo;
    F.set(f.id, { id: f.id, a, mat, u: mat.userData.u, P: t.P, comp: t.comp, L: t.L, cor: f.c, propria: new T.Color(f.c), chata: /^(andares|sai\d|andar2|frascos)\./.test(f.id) ? new T.Color(/\.1$/.test(f.id) ? '#c9302c' : '#8f9ba0') : null, cinza: false, op: 0, alvo: 0, r: f.r, fl: 0, torre: f.g === 'torre', corpo: f.rc && corpo(f.rc, a, f.r), placa: f.q });
    if (f.t) sombra(F.get(f.id), f.g === 'torre');
  }
  /* ---- mapas das placas, pintados só quando aparecem. Cada face tem o seu, e só se vê do lado dela. */
  const mapas = {}; let mapa = null; const alvos = new T.Group(); cena.add(alvos);
  const noMapa = (k, u, v, z = -GROSSA / 2) => new T.Vector3(u, v, z).applyMatrix4(mapas[k].M);
  /* quatro cantos (u, v) numa das faces: lado 1 é a das peças, lado -1 a da solda */
  const folha = (k, lado, cantos, z, mat) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(cantos.flatMap(([u, v]) => noMapa(k, u, v, lado > 0 ? z : -GROSSA - z).toArray())), 3)); g.setIndex(lado > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]); return new T.Mesh(g, mat); };
  function poeMapa(k) {
    mapa = k ?? null;
    if (k && !mapas[k]) {
      const q = m.quadros[k], [x0, y0, x1, y1] = q.b; mapas[k] = { M: new T.Matrix4().fromArray(q.m), faces: [] };
      for (const lado of k === 'l' ? [1] : [1, -1]) {
        const tx = new T.CanvasTexture(pintaMapa(q, m.furo, k, lado)), a = lado > 0 ? 0 : 1; tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
        const o = folha(k, lado, [[x0 - REGUA, y0 - REGUA], [x1 + REGUA, y0 - REGUA], [x1 + REGUA, y1 + REGUA], [x0 - REGUA, y1 + REGUA]], .06, new T.MeshBasicMaterial({ map: tx, transparent: true, side: k === 'l' ? T.DoubleSide : T.FrontSide, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
        o.geometry.setAttribute('uv', new T.BufferAttribute(new Float32Array([0, a, 1, a, 1, 1 - a, 0, 1 - a]), 2)); o.renderOrder = 1; mapas[k].faces.push(o); cena.add(o);
      }
    }
    for (const [n, x] of Object.entries(mapas)) for (const o of x.faces) o.visible = n === k;
    poeAlvos([]);
  }
  /* de que lado da placa a câmera está: quem gira o desenho com a mão também troca de lado */
  const deBaixo = () => cam.position.clone().applyMatrix4(mapas[mapa].M.clone().invert()).z < -GROSSA / 2;
  /* mira: marca a letra e o número do furo na régua, e liga os dois ao pino */
  function poeAlvos(L) {
    alvos.children.forEach(o => { o.geometry.dispose(); o.material.dispose(); }); alvos.clear(); if (!mapa) return;
    const q = m.quadros[mapa], [x0, y0, x1, y1] = q.b;
    const faixa = (a, b, c, d, cor, op, z) => { for (const lado of mapa === 'l' ? [1] : [1, -1]) { const o = folha(mapa, lado, [[a, b], [c, b], [c, d], [a, d]], z, new T.MeshBasicMaterial({ color: cor, transparent: true, opacity: op, side: T.FrontSide, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); o.renderOrder = 2; alvos.add(o); } };
    for (const k of L) {
      const f = m.furo[k]; if (!f || !/^[A-Z]\d+$/.test(f[0])) continue; const [, u, v] = f, alto = v > (y0 + y1) / 2, dir = u > (x0 + x1) / 2, h = 1.27, l = .14;
      faixa(u - h, alto ? y1 : y0 - REGUA, u + h, alto ? y1 + REGUA : y0, 0xa6d61f, .6, .1); faixa(dir ? x1 : x0 - REGUA, v - h, dir ? x1 + REGUA : x0, v + h, 0xa6d61f, .6, .1);
      faixa(u - l, Math.min(v, alto ? y1 : y0), u + l, Math.max(v, alto ? y1 : y0), 0x7fae14, .8, .1); faixa(Math.min(u, dir ? x1 : x0), v - l, Math.max(u, dir ? x1 : x0), v + l, 0x7fae14, .8, .1);
    }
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
  let vista = null;
  function caixaMapa() { const [x0, y0, x1, y1] = m.quadros[mapa].b, cx = new T.Box3(); cx.pontos = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([u, v]) => noMapa(mapa, u + Math.sign(u - (x0 + x1) / 2) * REGUA, v + Math.sign(v - (y0 + y1) / 2) * REGUA)); cx.pontos.forEach(p => cx.expandByPoint(p)); return cx; }
  function enquadra(cx, d, folga = 1.16, rapido = false) {
    if (cx.isEmpty()) return; vista = [cx, d, folga]; folga *= 1.05;
    const v = new T.Vector3(d[0], d[1], d[2]); if (mapa) { v.set(0, -.07, baixo ? -1 : 1).transformDirection(mapas[mapa].M); if (mapa === 'l') v.z = Math.max(v.z, .06); }
    const meio = cx.getCenter(new T.Vector3()); v.normalize(), aux = cam.clone();
    aux.position.copy(meio).add(v); aux.lookAt(meio); aux.updateMatrixWorld();
    const inv = aux.matrixWorld.clone().invert(), W = el.clientWidth || 1, H = el.clientHeight || 1, topo = op.livre ? 50 : 0, chao = op.pe ? op.pe() : 0, lado = Math.max(0, ...rot.filter(q => q.lado).map(q => q.w + 9)),
      inteiro = Math.tan(cam.fov * Math.PI / 360), ty = inteiro * (H - topo - chao) / H, tx = inteiro * cam.aspect * Math.max(.35, (W - 2 * lado) / W), Q = cx.pontos.map(p => p.clone().applyMatrix4(inv)); let longe = 0;
    /* duas voltas: acha o meio da silhueta na tela e depois a distância que faz tudo caber */
    for (let k = 0; k < 3; k++) {
      longe = 0; for (const q of Q) longe = Math.max(longe, Math.abs(q.x) / tx + q.z, Math.abs(q.y) / ty + q.z);
      let a = 9, b = -9, c = 9, e = -9; for (const q of Q) { const w = 1 + longe - q.z - 1; a = Math.min(a, q.x / w); b = Math.max(b, q.x / w); c = Math.min(c, q.y / w); e = Math.max(e, q.y / w); }
      const dx = (a + b) / 2 * longe, dy = (c + e) / 2 * longe; for (const q of Q) { q.x -= dx; q.y -= dy; }
      meio.add(new T.Vector3(dx, dy, 0).transformDirection(aux.matrixWorld).multiplyScalar(Math.hypot(dx, dy)));
    }
    longe = 0; for (const q of Q) longe = Math.max(longe, Math.abs(q.x) / tx + q.z, Math.abs(q.y) / ty + q.z);
    const dist = 1 + longe * folga; meio.add(new T.Vector3(0, 1, 0).transformDirection(aux.matrixWorld).multiplyScalar((topo - chao) / H * inteiro * dist));   // deixa livres as faixas dos botões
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
    poeMapa(c.mapa);
    trilhas = []; so = null; atual = atual ? c : (rapido = true, c);
    const S = new Set(pecas(c.s)), V = new Set(pecas(c.v)), ordem = Object.entries(c.n ?? {}).map(([k, d]) => [pecas(k), d]), N = new Set(ordem.flatMap(o => o[0])), AB = Object.fromEntries(Object.entries(c.abre ?? {}).flatMap(([k, d]) => pecas(k).map(i => [i, d]))), PL = pecas(c.pl), fn = janelas(c.f), fa = janelas(c.a), volta = new Set(fios(c.volta));
    for (const p of P.values()) {
      const ab = AB[p.id]; p.fora = ab ? new T.Vector3(...ab) : null;
      p.alvo = S.has(p.id) || PL.includes(p.id) ? 1 : V.has(p.id) ? c.vidro ?? .15 : N.has(p.id) ? 1 : 0; p.brilho = p.luz = 0; p.g.position.set(...(ab ?? [0, 0, 0]));
      if (rapido) p.op = p.alvo;
    }
    const vez = i => .35 + (c.ritmo ? i * c.ritmo : Math.min(i, 8) * .1);
    ordem.forEach(([ids, de], i) => { const d = new T.Vector3(...de); for (const id of ids) { const p = P.get(id); anima(vez(i), .85, x => { if (c.ritmo) p.alvo = x ? 1 : 0; const e = 1 - suave(x); p.g.position.copy(d).multiplyScalar(e); if (p.fora) p.g.position.addScaledVector(p.fora, 1 - e); p.brilho = Math.sin(Math.PI * x) * .8; }); if (rapido) p.op = p.alvo; } });
    const t0 = ordem.length ? Math.max(1.05, c.ritmo ? vez(ordem.length - 1) + .8 : 0) : .55, novos = Object.keys(fn), junto = Math.min(.09, .7 / (novos.length || 1));
    const inteiro = {}; for (const id in fn) { const g = id.split('.')[0]; inteiro[g] = (inteiro[g] ?? 0) + 1; }
    for (const f of F.values()) {
      f.cinza = !!f.chata && (!(f.id in fn) || inteiro[f.id.split('.')[0]] > 9);
      const j = fn[f.id] ?? fa[f.id]; f.alvo = f.id in fn ? 1 : f.id in fa ? c.velhos ?? .5 : 0; f.fl = f.id in fn || c.vivo && f.id in fa ? 1 : 0; f.u.sent.value = volta.has(f.id) ? -1 : 1; f.u.gordo.value = 0;
      if (rapido || f.id in fn) f.op = f.alvo;
      f.janela = j; if (!j) continue;
      if (f.id in fn && !(rapido && calmo)) {
        const i = novos.indexOf(f.id), antes = fa[f.id], fim = c.vem === 'fim'; f.u.fluxo.value = 0;
        anima(t0 + i * junto, Math.min(1.7, .6 + f.L / 260), x => { const e = suave(x); if (antes) { f.u.ini.value = antes[0] + (j[0] - antes[0]) * e; f.u.fim.value = antes[1] + (j[1] - antes[1]) * e; } else { f.u.ini.value = fim ? j[1] + (j[0] - j[1]) * e : j[0]; f.u.fim.value = fim ? j[1] : j[0] + (j[1] - j[0]) * e; } });
      } else { f.u.ini.value = j[0]; f.u.fim.value = j[1]; }
    }
    PL.forEach((id, i) => { const p = P.get(id), h = c.alto ?? 13; anima((novos.length ? t0 + 1.15 : .5) + i * .25, .55, x => { p.g.position.z = h * (1 - suave(x)); p.brilho = Math.sin(Math.PI * x); }); });
    rotulos(c.r ?? []);
    if (camera && mapa) enquadra(caixaMapa(), [0, 0, 1], 1, rapido);
    else if (camera) enquadra(caixa(c.foco ?? [...(c.s ?? []), ...N], { ...fa, ...fn }), c.d ?? [-.5, -.9, .8], c.folga, rapido);
    acorda();
  }
  /* em que pinos um fio encosta: [ponta do começo, ponta do fim], ou null onde não há pino */
  const PONTAS = { andares: ['p.andares', 'd.entra'], sai0: ['d.sai', 0], andar2: ['d.sai', 0], torre: [0, 'p.torre'], sensor: [0, 'p.sensor'], zero: [0, 'p.zero'], casca: [0, 'p.casca'], frascos: ['l.e', 'p.frascos'], motor0: [0, 'd.motor'], hall0: [0, 'd.hall'] };
  const SOLTOS = { 'rede.fase': [0, 'fonte.L'], 'rede.neutro': [0, 'fonte.N'], 'rede.terra': [0, 'fonte.T'], 'doze.mais': ['fonte.+', 'p.borne.+'], 'doze.menos': ['fonte.-', 'p.borne.-'] };
  function pinosDe(id) {
    if (m.lig[id]) return m.lig[id].slice(0, 2); if (SOLTOS[id]) return SOLTOS[id].map(k => k || null);
    const [g, n] = id.split('.'); return (PONTAS[g] ?? [0, 0]).map(k => k ? `${k}.${n}` : null);
  }
  /* destaca um fio só, ou volta ao normal */
  function destaca(q) { so = q ? new Set(fios(q)) : null; acorda(); }

  /* ---- rótulos em HTML, com um risco até a peça */
  const cxR = document.createElement('div'); cxR.className = 'rotulos'; const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); cxR.append(svg); el.append(cxR);
  function ponto(q) {
    if (Array.isArray(q)) return new T.Vector3(...q);
    if (mapa && m.furo[q] && q.startsWith(mapa + '.')) return noMapa(mapa, m.furo[q][1], m.furo[q][2]);
    if (m.pts[q]) return new T.Vector3(...m.pts[q]);
    if (F.has(q)) { const f = F.get(q); return f.P[f.P.length >> 1].clone(); }
    const [id, onde] = q.split('@'), f = F.get(id); if (f) return f.P[Math.round((f.P.length - 1) * +onde)].clone();
    const cx = new T.Box3(); for (const i of pecas(id)) cx.union(P.get(i).cx); if (cx.isEmpty()) return null; const c = cx.getCenter(new T.Vector3()); if (onde !== 'meio') c.z = cx.max.z; return c;
  }
  function rotulos(L) {
    cxR.querySelectorAll('div').forEach(e => e.remove()); svg.replaceChildren();
    rot = L.map(o => {
      const p = ponto(o.p); if (!p) return null; p.z += o.z ?? 0; const e = document.createElement('div'); e.textContent = o.t; if (o.t2) { const b = document.createElement('b'); b.textContent = o.t2; e.append(b); } e.className = o.lado ? `mini ${o.lado}` : o.t2 ? 'ponta' : o.forte ? 'forte' : ''; if (o.cor) e.style.setProperty('--c', o.cor); if (o.apaga) e.classList.add('apaga'); cxR.append(e);
      let l = null, b = null; if (!o.lado) { l = document.createElementNS(svg.namespaceURI, 'line'); b = document.createElementNS(svg.namespaceURI, 'circle'); b.setAttribute('r', 4); svg.append(l, b); if (o.cor) b.style.fill = o.cor; }
      return { p, e, l, b, lado: o.lado, dx: o.dx ?? 0, dy: o.dy ?? -38, torre: o.torre, w: e.offsetWidth, h: e.offsetHeight };
    }).filter(Boolean);
  }
  const V3 = new T.Vector3();
  function poeRotulos() {
    const W = el.clientWidth, H = el.clientHeight, chao = op.pe ? op.pe() : 0, livres = [], bl = op.livre ? W - op.livre.offsetWidth - 18 : W;
    for (const q of rot) {
      V3.copy(q.p); if (q.torre) V3.applyAxisAngle(new T.Vector3(0, 0, 1), comum.giro.value); V3.project(cam); const x = (V3.x + 1) / 2 * W, y = (1 - V3.y) / 2 * H, some = V3.z > 1 || x < -20 || x > W + 20 || y < -20 || y > H + 20;
      q.e.style.visibility = some ? 'hidden' : ''; if (q.l) q.l.style.visibility = q.b.style.visibility = some ? 'hidden' : ''; if (some) continue;
      q.x = x; q.y = y;
      if (q.lado) { q.e.style.transform = `translate(${q.lado === 'e' ? x - q.w - 9 : x + 9}px,${y - q.h / 2}px)`; continue; }
      q.cx = Math.min(W - q.w / 2 - 6, Math.max(q.w / 2 + 6, x + q.dx)); q.cy = y + q.dy; livres.push(q);
    }
    const dentro = q => { q.cy = Math.min(H - chao - q.h / 2 - 6, Math.max(q.h / 2 + (q.cx + q.w / 2 > bl ? 56 : 6), q.cy)); }; livres.forEach(dentro);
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
      const cheio = p.op > .985; for (const a of p.mats) { a.opacity = cheio ? 1 : p.op; a.depthWrite = p.op > .6; if (a.transparent === cheio) { a.transparent = !cheio; a.needsUpdate = true; } if (p.luz) { a.color.copy(p.tinta); a.emissive.copy(p.tinta); a.emissiveIntensity = .75 * p.luz; } else { a.emissive.setRGB(.2, .6, .1); a.emissiveIntensity = Math.max(p.brilho * .5, p.mira * .34); } }
      for (const a of p.linhas) a.opacity = cheio ? .3 : Math.min(.3, .1 + p.op * .6) * Math.min(1, p.op * 9);
    }
    for (const f of F.values()) {
      const eu = !so || so.has(f.id), quer = eu ? (so ? 1 : f.alvo) : f.alvo * (mapa ? .3 : .12); f.op += (quer - f.op) * q; if (Math.abs(quer - f.op) < .004) f.op = quer; f.a.visible = f.op > .004; if (!f.a.visible) continue;
      f.mat.opacity = f.op; f.mat.depthWrite = f.op > .4; f.sombra?.forEach((a, i) => { a.opacity = f.op * (so && eu ? .5 : .3) * (i ? suave((f.u.fim.value - .5) * 4) : 1); a.color.copy(i ? a.color : f.mat.color); }); f.corpo?.forEach(a => { a.opacity = f.op * suave((f.u.fim.value - .5) * 4); a.depthWrite = f.op > .4; }); f.u.fluxo.value += ((eu && (f.fl || so) ? 1 : 0) - f.u.fluxo.value) * q * .6; f.u.gordo.value += ((so && eu ? .35 : f.cinza ? .1 : 0) - f.u.gordo.value) * q;
      f.mat.color.lerp(f.cinza && !(so && eu) ? f.chata : f.propria, q);
      const raioX = !!so && eu && !mapa; if (f.mat.depthTest === raioX) { f.mat.depthTest = !raioX; f.mat.side = raioX ? 0 : T.DoubleSide; f.mat.needsUpdate = true; } f.a.renderOrder = raioX ? 5 : mapa ? 3 : 0; if (f.corpo) f.a.children[0].children.forEach(a => { a.renderOrder = mapa ? 3 : 0; });
    }
    poeGiro(); mov.update(); if (mapa && mapa !== 'l' && !voo) { const b = deBaixo(); if (b !== baixo) { baixo = b; op.aoVirar?.(b); } } ilumina(mov.target); r.render(cena, cam); poeRotulos();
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
    const fa = raio.intersectObjects([...F.values()].filter(f => f.op > .3 && !f.torre || f.op > .3 && !comum.giro.value).map(f => f.a), false).find(h => { const f = [...F.values()].find(x => x.a === h.object), s = h.object.geometry.attributes.s.getX(h.face.a); h.f = f; return s >= f.u.ini.value && s <= f.u.fim.value; });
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
    foca(q, d, folga, minimo) {
      const cx = caixa(q); if (minimo) { const c = cx.getCenter(new T.Vector3()); for (const s of [-1, 1]) for (const z of [-1, 1]) { const p = c.clone().add(new T.Vector3(s * minimo, z * minimo, 0)); cx.expandByPoint(p); cx.pontos.push(p); } }
      enquadra(cx, d ?? [0, 0, 1], folga); acorda();
    },
    todaPlaca() { enquadra(caixaMapa(), [0, 0, 1], 1); acorda(); },
    centra(rapido) { if (vista) enquadra(...vista, rapido); acorda(); },
    porBaixo(b) { baixo = b; }, estaBaixo: () => baixo, mirar: poeAlvos, lig: m.lig, furo: m.furo, pinosDe, janela: id => F.get(id)?.janela ?? [0, 1], alturaMapa: () => mapa ? m.quadros[mapa].b[3] - m.quadros[mapa].b[1] + 2 * REGUA : 0,
    rodopia(v) { rodopio = calmo ? 0 : v; acorda(); }, legenda(t) { tela.setAttribute('aria-label', t); },
    avanca(s) { for (; s > 0; s -= .05) passa(.05); return tela; },   // usado para tirar fotos das cenas
    /* para a simulação */
    giro(g) { if (g !== undefined) comum.giro.value = g; return comum.giro.value; }, lamina(g) { if (g !== undefined) giroL = g; return giroL; }, vaga(v) { vaga = v; },
    acende(q, volta = []) { const A = new Set(fios(q)), B = new Set(fios(volta)); for (const f of F.values()) { const on = A.has(f.id) || B.has(f.id); f.fl = on ? 1 : 0; f.cinza = !!f.chata && !on; f.alvo = f.alvo ? (on ? 1 : .22) : 0; f.u.sent.value = B.has(f.id) ? -1 : 1; } },
    mira(q) { const S = new Set(q ? pecas(q) : []); for (const p of P.values()) p.mira = S.has(p.id) ? 1 : 0; acorda(); },
    brilha(q, v = 1) { for (const p of P.values()) p.brilho = 0; for (const i of pecas(q)) P.get(i).brilho = v; }, luz(k, cor, f) { const p = P.get(`vaga0.seixo[${k}]`); if (!p) return; (p.tinta ??= new T.Color()).set(cor); p.luz = f; p.alvo = p.op = f < .03 ? 0 : Math.min(.96, .25 + f); }, cadaQuadro(f) { aoQuadro = f; acorda(); }, calmo
  };
};
})();
