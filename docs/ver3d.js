/* Visualizador 3D do DrinkAi, com three.js. Abre também sem internet e com dois cliques no arquivo.
   Os modelos ficam em modelos/vN.js: cada malha guarda pontos e triângulos como diferenças de um número para o outro. */
(() => {
const T = window.THREE, tr = window.tr ?? (s => s), base = document.currentScript.src.replace(/[^/]*$/, ''), prontos = {}, espera = {};
window.drinkaiModelo = m => { prontos[m.v] = m; };
const carrega = v => prontos[v] ? Promise.resolve(prontos[v]) : espera[v] ??= new Promise((ok, erro) => {
  const s = document.createElement('script');
  s.src = `${base}modelos/${typeof v === 'number' ? 'v' : ''}${v}.js`;
  s.onload = () => prontos[v] ? ok(prontos[v]) : erro(new Error('modelo vazio'));
  s.onerror = () => { delete espera[v]; s.remove(); erro(new Error('modelo não encontrado')); };
  document.head.append(s);
});
function malha(m, k) {
  const p = new Float32Array(m.p.length), t = new Uint32Array(m.t.length), a = [0, 0, 0];
  m.p.forEach((d, i) => { p[i] = (a[i % 3] += d) * k; });
  let n = 0; m.t.forEach((d, i) => { t[i] = n += d; });
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setIndex(new T.BufferAttribute(t, 1));
  return { cheia: T.toCreasedNormals(g, 0.6), riscos: riscos(p, t) };
}

/* Linhas só nas quinas de verdade. Triângulo finíssimo não tem direção confiável: a conta passa por cima dele
   e compara as faces que ficam dos dois lados, senão a linha sairia picotada */
function riscos(p, t) {
  const ids = new Map(), un = [], arestas = new Map(), pts = [], quinas = [], pai = new Map(), soma = new Map(), igual = new Map(), N = p.length, nome = (a, b) => a < b ? a * N + b : b * N + a, dona = k => { let r = k, x; while ((x = igual.get(r)) !== undefined) r = x; while ((x = igual.get(k)) !== undefined) { igual.set(k, r); k = x; if (k === r) break; } return r; }, faces = [];
  for (let i = 0; i < p.length / 3; i++) { const k = ((Math.round(p[i * 3] * 100) + 65536) * 131072 + Math.round(p[i * 3 + 1] * 100) + 65536) * 131072 + Math.round(p[i * 3 + 2] * 100) + 65536; if (!ids.has(k)) ids.set(k, i); un[i] = ids.get(k); }
  const A = new T.Vector3(), B = new T.Vector3(), C = new T.Vector3();
  for (let i = 0; i < t.length; i += 3) {
    const v = [un[t[i]], un[t[i + 1]], un[t[i + 2]]];
    A.fromArray(p, v[0] * 3); B.fromArray(p, v[1] * 3).sub(A); C.fromArray(p, v[2] * 3).sub(A);
    const maior = Math.max(B.length(), C.length(), B.distanceTo(C)), n = B.clone().cross(C), area = n.length();
    if (area / maior < 0.08) {
      if (v[0] === v[1] || v[1] === v[2] || v[2] === v[0]) continue;
      const l = [[B.length(), nome(v[0], v[1])], [B.distanceTo(C), nome(v[1], v[2])], [C.length(), nome(v[2], v[0])]].sort((x, y) => y[0] - x[0]);
      for (const x of l[2][0] < 0.3 * maior ? [l[1]] : [l[1], l[2]]) { const a = dona(l[0][1]), b = dona(x[1]); if (a !== b) igual.set(a, b); }
      continue;
    }
    faces.push([v, n.divideScalar(area)]);
  }
  for (const [v, n] of faces) for (let j = 0; j < 3; j++) {
    const a = v[j], b = v[(j + 1) % 3], k = dona(nome(a, b)), o = arestas.get(k);
    if (o) o.push([a, b, n]); else arestas.set(k, [[a, b, n]]);
  }
  for (const o of arestas.values()) for (let i = o.length > 2 ? 0 : 1; i < o.length; i++) if (o.some(x => x[2].dot(o[i][2]) < 0.83)) quinas.push(o[i][0], o[i][1]);
  /* junta as quinas que se tocam e joga fora os risquinhos soltos, de menos de 6 mm no total */
  const raizDe = x => { while (pai.has(x)) x = pai.get(x); return x; }, medeQ = (a, b) => Math.hypot(p[a * 3] - p[b * 3], p[a * 3 + 1] - p[b * 3 + 1], p[a * 3 + 2] - p[b * 3 + 2]);
  for (let i = 0; i < quinas.length; i += 2) { const a = raizDe(quinas[i]), b = raizDe(quinas[i + 1]), l = (soma.get(a) ?? 0) + medeQ(quinas[i], quinas[i + 1]) + (a === b ? 0 : soma.get(b) ?? 0); if (a !== b) pai.set((soma.get(a) ?? 0) < (soma.get(b) ?? 0) ? a : b, (soma.get(a) ?? 0) < (soma.get(b) ?? 0) ? b : a); soma.set(raizDe(a), l); }
  for (let i = 0; i < quinas.length; i += 2) if (soma.get(raizDe(quinas[i])) >= 6) for (const v of [quinas[i], quinas[i + 1]]) pts.push(p[v * 3], p[v * 3 + 1], p[v * 3 + 2]);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(pts), 3)); return g;
}

/* Luz dos modelos, usada também pelo guia do circuito. O sol fica baixo e à esquerda de quem olha, e não na câmera:
   assim todo relevo tem um lado claro e um escuro, e uma peça faz sombra na outra. */
function luz(r, cena, cam, lado = 2048) {
  const pm = new T.PMREMGenerator(r); cena.environment = pm.fromScene(new T.RoomEnvironment(), 0.04).texture; pm.dispose();
  cena.environmentRotation.set(Math.PI / 2, 0, 0); cena.environmentIntensity = 0.36;   // o teto claro do ambiente fica em Z, como na máquina
  const sol = new T.DirectionalLight(0xffffff, 2.4), frente = new T.DirectionalLight(0xffffff, 0.4); cena.add(sol, sol.target, frente, frente.target);
  if (lado) { r.shadowMap.enabled = true; sol.castShadow = true; sol.shadow.mapSize.set(lado, lado); sol.shadow.radius = 2.5; }
  const q = new T.Vector3(), meio = new T.Vector3();
  /* cx: caixa do que está à mostra, para a sombra gastar os pontos só ali. forca: 1 é sombra cheia */
  return (alvo, cx, forca = 0.8) => {
    /* por cima, luz de cima; quem olha por baixo recebe luz de baixo */
    q.copy(cam.position).sub(alvo).normalize(); const alto = Math.min(1, Math.max(-1, (q.z + 0.25) * 6)) * 0.6;
    q.set(1, 0, 0).applyQuaternion(cam.quaternion); const a = Math.atan2(q.y, q.x) + Math.PI + 0.75, h = Math.sqrt(1 - alto * alto); q.set(Math.cos(a) * h, Math.sin(a) * h, alto);
    let raio = 0; if (cx && !cx.isEmpty()) { cx.getCenter(meio); raio = cx.max.distanceTo(cx.min) / 2; } else meio.copy(alvo);
    const perto = cam.position.distanceTo(alvo) * 0.75, foco = lado && raio > perto; if (foco) { meio.copy(alvo); }
    const R = foco ? perto : Math.max(raio, 1), c = sol.shadow.camera;
    sol.target.position.copy(meio); sol.position.copy(meio).addScaledVector(q, 2000); frente.target.position.copy(alvo); frente.position.copy(cam.position);
    if (lado) { c.left = c.bottom = -R; c.right = c.top = R; c.near = 10; c.far = 4000; c.updateProjectionMatrix(); sol.shadow.normalBias = R / lado * 3; sol.shadow.bias = -0.0002; sol.shadow.intensity = forca; }
  };
}

window.ver3dMalha = malha; window.ver3dLuz = luz;   // usados também pelo guia do circuito

window.ver3d = function (el, op = {}) {
  const r = new T.WebGLRenderer({ antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.toneMapping = T.NeutralToneMapping;
  const tela = r.domElement; tela.tabIndex = 0; tela.setAttribute('role', 'img'); el.append(tela);
  const cena = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, 10, 12000); cam.up.set(0, 0, 1);
  const ilumina = luz(r, cena, cam, matchMedia('(pointer: coarse)').matches ? 1024 : 2048), caixa = new T.Box3();
  const mov = new T.OrbitControls(cam, tela); mov.enableDamping = !matchMedia('(prefers-reduced-motion: reduce)').matches; mov.dampingFactor = 0.12; mov.enableZoom = op.zoom !== false;
  if (op.zoom === false) { tela.style.touchAction = 'pan-y'; mov.enablePan = false; }
  const est = { frascos: true, parafusos: true, tubos: true, dentro: false, separar: 0, andares: 1, some: new Set() };
  let raiz = null, corpos = [], escolhido = null, pedido = 0, vez = 0, lado = [-0.62, -1, 0.5];

  const desenha = () => { pedido = 0; const segue = mov.update(); ilumina(mov.target, caixa, 0.8 - 0.45 * Math.min(1, est.separar * 4));   // peças separadas quase não sombreiam umas às outras
    r.render(cena, cam); if (segue) pede(); };
  const pede = () => { if (!pedido) pedido = requestAnimationFrame(desenha); };
  mov.addEventListener('change', pede);

  /* Chegada do segundo andar: t vai de 0 (um andar) a 1 (dois). Cada peça sabe a sua vez em c.a:
     1 andar novo, 2 folhas e postes dele, 3 tampa, 4 tubos, cabo e parafusos do fim. Alturas em mm. */
  const passo = (t, a, b) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
  function sobe(c, t) {
    if (c.a === 3) return t < 0.2 ? -144 + 394 * passo(t, 0, 0.2) : 250 * (1 - passo(t, 0.84, 1));
    if (c.a === 2) return 90 * (1 - passo(t, 0.22, 0.4));
    return c.a === 1 ? 210 * (1 - passo(t, 0.42, 0.76)) : 0;
  }
  const entrou = (c, t) => !c.a || c.a === 3 || t >= [0, 0.42, 0.22, 0, 0.78][c.a];
  function aplica() {
    for (const c of corpos) {
      if (c.luz != null) { c.g.position.copy(c.foge).multiplyScalar(est.separar); c.g.position.z += sobe(c, est.andares); brilha(c); continue; }
      c.g.visible = !est.some.has(c.id) && entrou(c, est.andares) && (c.gr === 'maquina' || est[c.gr]) && !(c.gr !== 'maquina' && c.gr !== 'frascos' && est.separar > 0.02);
      c.g.position.copy(c.foge).multiplyScalar(est.separar); c.g.position.z += sobe(c, est.andares);
      const claro = est.dentro && c.casca;
      for (const o of c.g.children) {
        const m = o.material;
        if (o.isMesh) { m.transparent = claro; m.opacity = claro ? 0.16 : 1; m.depthWrite = !claro; m.emissive.set(c === escolhido ? 0x2f8f10 : 0); m.emissiveIntensity = 0.55; m.needsUpdate = true; }
        else m.opacity = c === escolhido ? 0.9 : claro ? 0.35 : 0.24;
        o.castShadow = o.receiveShadow = o.isMesh && !claro;
      }
    }
    caixa.makeEmpty(); for (const c of corpos) if (c.g.visible && c.luz == null) { c.g.updateMatrixWorld(true); caixa.union(c.cx.clone().translate(c.g.position)); }
    pede();
  }
  /* Tampa com luzes: cada pedrinha acesa é uma peça a mais, com um clarão em volta. f vai de 0 (apagada) a 1 */
  let halo = null;
  function clarao() {
    if (halo) return halo; const t = document.createElement('canvas'); t.width = t.height = 128; const x = t.getContext('2d'), g = x.createRadialGradient(64, 64, 8, 64, 64, 64);
    for (const [a, o] of [[0, 1], [0.35, 0.75], [0.65, 0.25], [1, 0]]) g.addColorStop(a, `rgba(255,255,255,${o})`); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return halo = new T.CanvasTexture(t);
  }
  function brilha(c) {
    c.g.visible = c.f > 0.02 && !est.some.has('tampa.tampa-vagalumes');
    for (const o of c.g.children) if (o.isMesh) { const m = o.material; m.transparent = true; o.castShadow = o.receiveShadow = false; if (o.userData.halo) { m.opacity = c.f * 0.8 * Math.max(0, 1 - est.separar * 8); m.color.set(c.tom); } else { m.opacity = Math.min(1, 0.3 + c.f); m.color.set(c.tom); m.emissive.set(c.tom); m.emissiveIntensity = 0.75 * c.f; } } else o.visible = false;
  }
  let acesa = 0, onda = 0;
  /* como no programa: a luz anda com a torre na cor do sabor escolhido, pedrinha por pedrinha, e para em cima da bomba dele */
  function acende(n, cor) {
    const L = corpos.filter(c => c.luz != null); cancelAnimationFrame(onda); if (!L.length) return;
    const de = acesa, ini = performance.now(), dura = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 260 * Math.abs(n - de) + 1; acesa = n;
    const quadro = agora => {
      const x = dura ? Math.min(1, (agora - ini) / dura) : 1, onde = de + (n - de) * x * x * (3 - 2 * x);
      for (const c of L) { const perto = Math.max(0, 1 - Math.abs(onde - c.luz)); if (c.luz === n) { c.tom = cor; c.f = Math.max(0.3, perto); } else { c.tom = cor; c.f = x < 1 ? perto * 0.8 : 0; } brilha(c); }
      pede(); if (x < 1) onda = requestAnimationFrame(quadro);
    };
    quadro(ini);
  }
  function enquadra(d = lado) {
    lado = d;
    const cx = new T.Box3(); corpos.filter(c => c.g.visible).forEach(c => cx.expandByObject(c.g));
    if (cx.isEmpty()) return;
    const meio = cx.getCenter(new T.Vector3()), v = new T.Vector3(...d).normalize();
    cam.position.copy(meio).add(v); cam.lookAt(meio); cam.updateMatrixWorld();
    const inv = cam.matrixWorld.clone().invert(), ty = Math.tan(cam.fov * Math.PI / 360), tx = ty * cam.aspect; let longe = 0;
    for (let i = 0; i < 8; i++) {
      const q = new T.Vector3(i & 1 ? cx.max.x : cx.min.x, i & 2 ? cx.max.y : cx.min.y, i & 4 ? cx.max.z : cx.min.z).applyMatrix4(inv);
      longe = Math.max(longe, Math.abs(q.x) / tx + q.z, Math.abs(q.y) / ty + q.z);
    }
    cam.position.copy(meio).addScaledVector(v, 1 + longe * 1.06); mov.target.copy(meio); mov.minDistance = 40; mov.maxDistance = longe * 4; mov.update(); pede();
  }
  /* Põe ou tira o segundo andar; a câmera abre para caber a tampa no alto */
  let anima = 0;
  function empilha(para, dura = 7000) {
    cancelAnimationFrame(anima); escolhe(null); est.separar = 0;
    const de = est.andares, ini = performance.now(), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calmo || de === para) { est.andares = para; aplica(); enquadra(); return Promise.resolve(); }
    est.andares = 0.2; aplica(); est.andares = 0.45; aplica(); enquadra(lado); est.andares = de; aplica();
    return new Promise(ok => {
      const quadro = agora => {
        const x = Math.min(1, (agora - ini) / dura); est.andares = de + (para - de) * x; aplica();
        if (x < 1) anima = requestAnimationFrame(quadro); else { enquadra(); ok(); }
      };
      anima = requestAnimationFrame(quadro);
    });
  }
  /* Cor da paleta escolhida; em peça escura as quinas ficam claras, para o desenho não sumir */
  function tinge(s) {
    const k = s.material.color.set(window.cores?.tinta(s.userData.papel) ?? s.userData.cor);
    s.userData.risco.material.color.set(0.2126 * k.r + 0.7152 * k.g + 0.0722 * k.b < 0.06 ? 0xc3d3d8 : 0x0b2a33);
  }
  function pinta() { for (const c of [...corpos, ...guardadas]) for (const o of c.g.children) if (o.isMesh && c.luz == null) tinge(o); pede(); }
  function escolhe(c) { escolhido = c; aplica(); op.aoEscolher?.(c && { id: c.id, nome: c.nome }); }

  /* Cria as peças de um modelo, já com a cor da paleta */
  function monta(m, v) {
    const ms = m.malhas.map(x => malha(x, m.k));
    return m.corpos.map(b => {
      const g = new T.Group(), c = { id: b.id, nome: tr(b.n), gr: b.g, casca: !!b.c, luz: b.l, f: 0, tom: '#ffffff', a: b.a ?? 0, foge: new T.Vector3(...b.e), g, cx: new T.Box3() };
      for (const [i, cor, mt] of b.f) {
        const M = new T.Matrix4().fromArray(mt); M.elements[12] = mt[12] * m.k; M.elements[13] = mt[13] * m.k; M.elements[14] = mt[14] * m.k;
        const s = new T.Mesh(ms[i].cheia.clone().applyMatrix4(M), new T.MeshStandardMaterial({ color: cor, roughness: 0.5, metalness: 0, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));   // o recuo deixa as linhas inteiras
        s.userData = { c, cor, papel: window.cores?.papel(v, b, cor) ?? null, risco: new T.LineSegments(ms[i].riscos.clone().applyMatrix4(M), new T.LineBasicMaterial({ color: 0x0b2a33, transparent: true })) };
        tinge(s); g.add(s, s.userData.risco); s.geometry.computeBoundingBox(); c.cx.union(s.geometry.boundingBox);
      }
      if (c.luz != null) { const p = c.cx.getCenter(new T.Vector3()), h = new T.Mesh(new T.PlaneGeometry(62, 62), new T.MeshBasicMaterial({ map: clarao(), transparent: true, depthWrite: false, toneMapped: false })); h.position.set(p.x, p.y, c.cx.min.z + 3.3); h.userData = { c, halo: true, cor: 0xffffff, papel: null, risco: { material: { color: new T.Color() } } }; g.add(h); }
      return c;
    });
  }
  const larga = g => g.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });

  async function abre(v) {
    const minha = ++vez, m = await carrega(v);
    if (minha !== vez) return false;
    if (raiz) { cena.remove(raiz); larga(raiz); guardadas.forEach(c => larga(c.g)); }
    cancelAnimationFrame(anima); est.andares = 1;
    raiz = new T.Group(); escolhido = null; guardadas = []; est.some.clear();
    corpos = monta(m, v); corpos.forEach(c => raiz.add(c.g));
    cena.add(raiz); tela.setAttribute('aria-label', tr(`Modelo 3D do DrinkAi, versão ${v}. Arraste para girar.`));
    aplica(); enquadra(); op.aoEscolher?.(null);
    return { frascos: corpos.some(c => c.gr === 'frascos'), parafusos: corpos.some(c => c.gr === 'parafusos'), tubos: corpos.some(c => c.gr === 'tubos'), andares: corpos.some(c => c.a), tampas: corpos.some(c => c.id === 'lago') && corpos.some(c => c.a) };
  }

  /* Tampas do jardim em andares: a nova entra no lugar do lago com pedras. Sem nome, volta a original */
  let guardadas = [];
  async function tampa(n) {
    const minha = ++vez, m = n ? await carrega('tampa-' + n) : null;
    if (minha !== vez || !raiz) return false;
    for (const c of corpos.filter(c => c.id.startsWith('tampa.'))) { raiz.remove(c.g); larga(c.g); }
    corpos = corpos.filter(c => !c.id.startsWith('tampa.')).concat(guardadas); guardadas.forEach(c => raiz.add(c.g)); guardadas = []; escolhido = null;
    if (m) {
      const sai = c => /^(lago|pedra_)/.test(c.id); guardadas = corpos.filter(sai); guardadas.forEach(c => raiz.remove(c.g));
      const novas = monta(m, 7); novas.forEach(c => raiz.add(c.g)); corpos = corpos.filter(c => !sai(c)).concat(novas);
    }
    aplica(); op.aoEscolher?.(null); return true;
  }

  const raio = new T.Raycaster(); let ini = null;
  tela.addEventListener('pointerdown', e => { ini = [e.clientX, e.clientY]; });
  tela.addEventListener('pointerup', e => {
    if (!op.aoEscolher || !ini || Math.hypot(e.clientX - ini[0], e.clientY - ini[1]) > 5) return;
    const b = tela.getBoundingClientRect();
    raio.setFromCamera(new T.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), cam);
    const alvo = raio.intersectObjects(corpos.filter(c => c.g.visible && c.luz == null && !(est.dentro && c.casca)).flatMap(c => c.g.children.filter(o => o.isMesh)), false)[0];
    escolhe(alvo ? alvo.object.userData.c : null);
  });
  tela.addEventListener('keydown', e => {
    const s = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (e.key === 'Escape' && op.aoEscolher) return escolhe(null);
    if (e.key === '+' || e.key === '-') { cam.position.sub(mov.target).multiplyScalar(e.key === '+' ? 0.9 : 1.1).add(mov.target); return pede(); }
    if (!s) return;
    e.preventDefault();
    const q = cam.position.clone().sub(mov.target), raioQ = q.length(), az = Math.atan2(q.y, q.x) + s[0] * 0.14, al = Math.max(-1.45, Math.min(1.45, Math.asin(q.z / raioQ) - s[1] * 0.14));
    cam.position.set(Math.cos(az) * Math.cos(al), Math.sin(az) * Math.cos(al), Math.sin(al)).multiplyScalar(raioQ).add(mov.target); pede();
  });
  let largo = 0;
  new ResizeObserver(() => {
    const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
    r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix();
    if (raiz && Math.abs(w - largo) > 40) enquadra(); largo = w; pede();
  }).observe(el);

  return {
    abre, vista: enquadra, empilha, pinta, tampa, acende, temLuz: () => corpos.some(c => c.luz != null),
    papeis: () => new Set(corpos.flatMap(c => c.g.children.map(o => o.userData.papel)).filter(Boolean)),
    muda(o) { const junto = 'frascos' in o; Object.assign(est, o); aplica(); if (junto || 'separar' in o) enquadra(); },
    esconde() { if (escolhido) { est.some.add(escolhido.id); escolhe(null); } },
    mostra() { est.some.clear(); escolhe(null); }, escondidas: () => est.some.size,
    estado: () => ({ ...est, some: new Set(est.some) }), corpos: () => corpos,
    pecas: () => corpos.filter(c => c.luz == null).map(c => ({ id: c.id, nome: c.nome, g: c.gr }))
  };
};
})();
