import math,os,sys
P=sys.argv[1]
def w(n,s): open(os.path.join(P,n+".txt"),"w",encoding="utf-8",newline="\n").write(s.strip()+"\n")
def part(n,title,color,made,body,mat='"PETG"'):
    w(n+".part",f'partdown 3\npart "{title}" {{\n  material {mat}\n  color "{color}"\n  {made}\n{body}\n}}')
W,A,G="#f6f9fa","#7fd6e8","#8cc56a"
T="#2fb4cc"
SLS='or made by print(process: "SLS"), material "PA12"'
def pr(a): return f'made by print({a})\n  {SLS}'
BEAN='let seixo = formula(d, is: offset(round(circle(r: 108 mm) - circle(r: 63 mm, center: [0, -131 mm]), 5 mm), d))'
Z='frame zero = place(origin: [0, 0, 0], z: [0, 0, 1], x: [1, 0, 0])'
c=lambda a:math.cos(math.radians(a)); s=lambda a:math.sin(math.radians(a))
def pol(r,t,a): return r*c(a)-t*s(a), r*s(a)+t*c(a)
fx,fy=pol(102.5,-22,-45)
part("base","Base seixo",W,pr("walls: 3, infill: 15"),f'''
  param altura_poco = 45.8 mm in 45..49 mm "Altura do poço seco"
  {BEAN}
  // Prato em forma de seixo; a concha da frente abraça o copo.
  sketch piso_plano on xy {{ outline = seixo(-0.2 mm) }}
  piso = extrude(piso_plano, 3 mm)
  // Mureta que centra a casca e prende as bombas.
  sketch mureta_plano on xy(2.8 mm) {{ outline = seixo(-2.3 mm) - seixo(-4.6 mm) }}
  mureta = extrude(mureta_plano, 31.2 mm)
  // Degrau e nervuras: as bombas ficam altas e os tubos de saída passam por baixo.
  sketch degrau_plano on xy(2.8 mm) {{ outline = seixo(-4.5 mm) - seixo(-6.6 mm) }}
  degrau = extrude(degrau_plano, 10 mm)
  sketch nervuras_plano on xy(2.8 mm) {{ outline = turn(spin(rect(17 mm, 2.4 mm, center: [65 mm, 0]), count: 19, step: 15 deg), -45 deg) }}
  nervuras = extrude(nervuras_plano, 10 mm)
  // why: poço seco separa a eletrônica de qualquer vazamento das bombas.
  sketch poco_plano on xy(2.8 mm) {{ outline = circle(r: 57.3 mm) - circle(r: 55 mm) }}
  poco = extrude(poco_plano, altura_poco - 2.8 mm)
  sketch torres_plano on xy(2.8 mm) {{ outline = ring_shape(0) }}
  torres = extrude(torres_plano, altura_poco - 2.8 mm)
  // Apoios da placa e da bandeja do copo.
  sketch apoios_plano on xy(2.8 mm) {{ outline = repeat(circle(d: 7 mm), at: grid(center: [0, 8 mm], count: [2, 2], step: [78 mm, 26 mm])) + repeat(circle(d: 9 mm), at: [[-12 mm, -47 mm], [12 mm, -47 mm]]) }}
  apoios = extrude(apoios_plano, 6.2 mm)
  // Entrada do cabo e respiros, com borda alta contra líquido.
  sketch bordas_plano on xy(2.8 mm) {{ outline = circle(d: 15 mm, center: [-22 mm, 41 mm]) + rect(30 mm, 14 mm, center: [0, -29 mm], corner: 3 mm) }}
  bordas = extrude(bordas_plano, 4.2 mm)
  sketch passa_plano on xy(8 mm) {{ outline = circle(d: 10 mm, center: [-22 mm, 41 mm]) + repeat(slot(from: [0, -33 mm], to: [0, -25 mm], width: 2.5 mm), at: row(from: [-10 mm, 0], to: [10 mm, 0], count: 5)) }}
  passa = cut(passa_plano, depth: 9 mm)
  // Suporte da chave que desliga os motores quando a casca sai.
  sketch chave_plano on xy(2.8 mm) {{ outline = move(turn(rect(21 mm, 3 mm, center: [0, 67.4 mm]), -20 deg), by: [0, -131 mm]) }}
  chave_haste = extrude(chave_plano, 34.2 mm)
  sketch chave_a on xy(36 mm) {{ outline = move(turn(rect(21 mm, 3 mm, center: [0, 67.4 mm]), -20 deg), by: [0, -131 mm]) }}
  sketch chave_b on xy(43 mm) {{ outline = move(turn(rect(21 mm, 8 mm, center: [0, 69.9 mm]), -20 deg), by: [0, -131 mm]) }}
  chave_apoio = loft([chave_a, chave_b])
  sketch encosto_plano on xy(42.9 mm) {{ outline = move(turn(rect(21 mm, 1.7 mm, center: [0, 66.2 mm]), -20 deg), by: [0, -131 mm]) }}
  encosto = extrude(encosto_plano, 9 mm)
  // Cada tubo de entrada encaixa num rasgo da mureta.
  sketch entradas_plano on xy(35 mm) {{ outline = turn(spin(rect(12 mm, 4.4 mm, center: [103 mm, 16.9 mm]), count: 10, step: 30 deg), -45 deg) }}
  entradas = cut(entradas_plano, depth: 11.2 mm)
  // Porta dos tubos de saída, atrás do bambu.
  sketch porta_plano on xy(35 mm) {{ outline = rect(21 mm, 9 mm, center: [0, -66 mm]) }}
  porta = cut(porta_plano, depth: 23 mm)
  // Alívio nas duas pontas da concha para a primeira e a última bomba.
  sketch alivio_plano on xy(34.5 mm) {{ outline = repeat(circle(d: 6 mm), at: [[-50.3 mm, -86.3 mm], [50.3 mm, -86.3 mm]]) }}
  alivio = cut(alivio_plano, depth: 21.7 mm)
  furos_tampa = hole(torres.top, at: [[0, 53.5 mm], [{53.5*c(240):.3f} mm, {53.5*s(240):.3f} mm], [{53.5*c(300):.3f} mm, {53.5*s(300):.3f} mm]], d: 2.6 mm, depth: 12 mm)
  furos_placa = hole(apoios.top, at: grid(center: [0, 8 mm], count: [2, 2], step: [78 mm, 26 mm]), d: 2.6 mm, depth: 6 mm)
  furos_bandeja = hole(piso.bottom, at: [[-12 mm, 47 mm], [12 mm, 47 mm]], d: 2.6 mm, depth: 7.5 mm)
  // Um M3 por bomba, por fora: tirou a casca, solta a bomba.
  frame lado = place(origin: [{fx:.3f} mm, {fy:.3f} mm, 30.4 mm], z: [{c(-45):.6f}, {s(-45):.6f}, 0])
  fixa = hole(lado, at: [0, 0], d: 3.4 mm, countersink_d: 6.2 mm, depth: 5 mm)
  fixas = spin(fixa, count: 10, step: 30 deg, about: z)
  {Z}
  frame print_bed = place(piso.bottom, at: [0, 0])'''.replace("ring_shape(0)","repeat(circle(d: 8.6 mm), at: [[0, 52.6 mm], [%.3f mm, %.3f mm], [%.3f mm, %.3f mm]])"%(52.6*c(240),52.6*s(240),52.6*c(300),52.6*s(300))))

part("casca","Casca seixo",W,pr("walls: 3, infill: 15"),f'''
  param topo = 118.8 mm in 118..130 mm "Altura da casca"
  param parede = 2 mm in 1.6..2.4 mm "Parede"
  {BEAN}
  // Pele única: topo e lados numa peça, sem tampa que abra com a máquina ligada.
  sketch planta on xy(3 mm) {{ outline = seixo(0 mm) }}
  corpo = extrude(planta, topo - 3 mm)
  ombro = chamfer(edges(corpo.top, corpo.sides), [3.5 mm, 6 mm], along: corpo.top)
  suave = chamfer(edges(ombro, corpo.sides), 1.5 mm)
  oco = shell(open: corpo.bottom, wall: parede)
  // Arcos por onde os tubos vão aos frascos; a casca sobe sem soltar tubo.
  sketch arcos_plano on xy(29.5 mm) {{ outline = turn(spin(rect(12 mm, 6 mm, center: [104 mm, 16.9 mm]), count: 10, step: 30 deg), -45 deg) }}
  arcos = cut(arcos_plano, depth: 27 mm)
  sketch porta_plano on xy(48 mm) {{ outline = rect(20 mm, 8 mm, center: [0, -67 mm]) }}
  porta = cut(porta_plano, depth: 46 mm)
  // Respiros finos demais para um dedo, entre os frascos.
  sketch respiros_plano on xy(107 mm) {{ outline = spin(spin(rect(12 mm, 3 mm, center: [107 mm, 0]), count: 3, step: 4 deg), count: 7, step: 30 deg) }}
  respiros = cut(respiros_plano, depth: 28 mm)
  // Pino que aperta a chave de segurança.
  sketch pino_plano on yz {{ outline = polygon([[64 mm, 49.2 mm], [71.6 mm, 49.2 mm], [71.6 mm, 51 mm], [64 mm, 58.6 mm]]) }}
  {Z}
  frame print_bed = place(corpo.top, at: [0, 0])'''.replace('''  sketch pino_plano on yz { outline = polygon([[64 mm, 49.2 mm], [71.6 mm, 49.2 mm], [71.6 mm, 51 mm], [64 mm, 58.6 mm]]) }
''',f'''  sketch pino_a on xy(54.1 mm) {{ outline = move(turn(rect(6 mm, 7 mm, center: [6 mm, 68 mm]), -20 deg), by: [0, -131 mm]) }}
  sketch pino_b on xy(63 mm) {{ outline = move(turn(rect(6 mm, 0.8 mm, center: [6 mm, 64.8 mm]), -20 deg), by: [0, -131 mm]) }}
  pino = loft([pino_a, pino_b])
'''))

part("lago","Lago com ondas",A,pr("walls: 3, infill: 20"),f'''
  {BEAN}
  let a = [-30 mm, 34 mm]
  let b = [46 mm, 8 mm]
  // Espelho d'água: ondas de gota em volta das pedras, como areia rastelada.
  sketch planta on xy(118.8 mm) {{ outline = seixo(-4.5 mm) }}
  corpo = extrude(planta, 3 mm)
  borda = chamfer(edges(corpo.top, corpo.sides), 1.6 mm)
  sketch ondas_plano on corpo.top {{
    limite = seixo(-10 mm)
    maiores = {" + ".join(f"(circle(r: {r+1.7} mm, center: a) - circle(r: {r} mm, center: a))" for r in (27,34,41,48,55,62,69,76,83,90,97,104,111,118))}
    menores = {" + ".join(f"(circle(r: {r+1.7} mm, center: b) - circle(r: {r} mm, center: b))" for r in (16,23,30))}
    outline = (maiores & limite) - circle(r: 36 mm, center: b) - rect(62 mm, 14 mm, center: [40 mm, -42 mm], corner: 6 mm) + (menores & limite)
  }}
  ondas = cut(ondas_plano, depth: 1 mm)
  sketch nome_plano on corpo.top {{ outline = text("DrinkAi", height: 8 mm, font: bold, at: [40 mm, -46 mm], align: center) }}
  nome = cut(nome_plano, depth: 0.8 mm)
  {Z}
  frame print_bed = place(corpo.bottom, at: [0, 0])''')

part("pedra","Pedra do jardim",W,pr("walls: 2, infill: 10"),'''
  param largura = 40 mm in 12..50 mm "Largura"
  param altura = 14 mm in 5..24 mm "Altura"
  // Seixo de base plana. Uma pedra de verdade também serve.
  sketch perfil on xz { meio = path([0, 0], line([largura * 0.3, 0]), spline([[largura * 0.46, altura * 0.22], [largura * 0.5, altura * 0.48], [largura * 0.42, altura * 0.78], [largura * 0.22, altura * 0.96], [largura * 0.12, altura]]), line([0, altura])) }
  corpo = revolve(perfil, axis: y)
  frame base = place(origin: [0, 0, 0], z: [0, 0, 1], x: [1, 0, 0])
  frame topo = place(origin: [0, 0, altura], z: [0, 0, 1], x: [1, 0, 0])
  frame print_bed = place(origin: [0, 0, 0], z: [0, 0, -1], x: [1, 0, 0])''')

part("mesa_torre","Mesa da torre",W,pr("walls: 4, infill: 25"),f'''
  param coroa_dentes: count = 60 in 60..60 "Dentes da coroa"
  // Tampa do poço seco: a borda passa da parede e pinga para fora.
  sketch disco_plano on xy(40.8 mm) {{ outline = circle(r: 59.5 mm) }}
  disco = extrude(disco_plano, 13 mm)
  // Coroa fixa: o pinhão do motor da torre anda por dentro dela; o topo é a pista de apoio.
  sketch coroa_plano on xy(53.7 mm) {{ outline = circle(r: 49.5 mm) - gear(coroa_dentes, module: 1.5 mm, inside: true, backlash: 0.25 mm, pressure_angle: 25 deg, turn: 3 deg) }}
  coroa = extrude(coroa_plano, 9.1 mm)
  // Mancal oco: os fios sobem pelo meio e só torcem, sem enrolar.
  sketch mancal_plano on xy(53.7 mm) {{ outline = circle(d: 22 mm) }}
  mancal = extrude(mancal_plano, 17.1 mm)
  sketch oco_plano on xy(70.8 mm) {{ outline = circle(d: 14 mm) }}
  oco = cut(oco_plano)
  sketch canal_plano on xy(68.8 mm) {{ outline = circle(d: 30 mm) - circle(d: 18.4 mm) }}
  canal = cut(canal_plano, depth: 1.8 mm)
  // Vala para a ponta do eixo do motor da torre.
  sketch vala_plano on xy(53.8 mm) {{ outline = circle(r: 40 mm) - circle(r: 32 mm) }}
  vala = cut(vala_plano, depth: 11 mm)
  // Berço da chave de zero, na frente, onde a torre nunca para.
  sketch zero_plano on xy(53.8 mm) {{ outline = rect(20.6 mm, 6.8 mm, center: [0, -53.6 mm]) }}
  zero_rebaixo = cut(zero_plano, depth: 4 mm)
  // Passagem dos fios das duas chaves para dentro do poço seco.
  fios = hole(disco.top.near([0, 55 mm, 53.8 mm]), at: [[-13.9 mm, -49.7 mm], [13.9 mm, -49.7 mm]], d: 3.5 mm)
  parafusos = hole(disco.top.near([0, 55 mm, 53.8 mm]), at: [[0, 53.5 mm], [{53.5*c(240):.3f} mm, {53.5*s(240):.3f} mm], [{53.5*c(300):.3f} mm, {53.5*s(300):.3f} mm]], d: 3.4 mm, counterbore_d: 6 mm, counterbore_depth: 8 mm)
  {Z}
  frame eixo = place(origin: [0, 0, 62.8 mm], z: [0, 0, 1], x: [{c(-45):.6f}, {s(-45):.6f}, 0])
  frame print_bed = place(disco.bottom, at: [0, 0])''')

part("torre","Torre giratória",T,pr("walls: 5, infill: 40"),f'''
  // Prato que leva os dois motores; um equilibra o outro.
  param raio = 82 mm in 82..82 mm "Raio do círculo das bombas"
  let motor = formula(is: polygon([[-21.3 mm, -17 mm], [-17 mm, -21.3 mm], [17 mm, -21.3 mm], [21.3 mm, -17 mm], [21.3 mm, 17 mm], [17 mm, 21.3 mm], [-17 mm, 21.3 mm], [-21.3 mm, 17 mm]]))
  sketch prato_plano on xy {{ outline = circle(r: 49.4 mm) + move(motor(), by: [raio, 0]) + rect(50 mm, 42.6 mm, center: [55 mm, 0]) + move(motor(), by: [-36 mm, 0]) + turn(rect(20 mm, 11 mm, center: [47 mm, 0]), -45 deg) }}
  prato = extrude(prato_plano, 4 mm)
  // Cubo comprido no mancal, para não bambear.
  sketch cubo_plano on xy {{ outline = circle(d: 31 mm) }}
  cubo = extrude(cubo_plano, 8 mm, down: true)
  // Dedo que toca a chave de zero.
  sketch dedo_plano on xy {{ outline = turn(rect(5.5 mm, 5 mm, center: [53.8 mm, 0]), -45 deg) }}
  dedo = extrude(dedo_plano, 2.2 mm, down: true)
  sketch furo_plano on xy(4 mm) {{ outline = circle(d: 22.5 mm) }}
  furo = cut(furo_plano)
  sketch pilotos_plano on xy(4 mm) {{ outline = repeat(circle(d: 22.4 mm), at: [[raio, 0]]) + circle(d: 22.4 mm, center: [-36 mm, 0]) }}
  pilotos = cut(pilotos_plano, depth: 5 mm)
  m3_bomba = hole(prato.bottom.near([raio, 20 mm, 0]), at: grid(center: [raio, 0], count: [2, 2], step: [31 mm, 31 mm]), d: 3.4 mm, countersink_d: 6.2 mm)
  m3_torre = hole(prato.bottom.near([raio, 20 mm, 0]), at: grid(center: [-36 mm, 0], count: [2, 2], step: [31 mm, 31 mm]), d: 3.4 mm, countersink_d: 6.2 mm)
  // Sensor hall embutido: sente quando a lâmina está alinhada.
  sketch hall_plano on xy {{ outline = rect(3.4 mm, 4.4 mm, center: [raio, 14.2 mm]) + rect(3 mm, 9 mm, center: [raio, 20 mm]) }}
  hall = extrude_cut(hall_plano)
  frame eixo = place(origin: [0, 0, 0], z: [0, 0, 1], x: [1, 0, 0])
  frame motor_bomba = place(origin: [raio, 0, 4 mm], z: [0, 0, -1], x: [0, 1, 0])
  frame motor_torre = place(origin: [-36 mm, 0, 4 mm], z: [0, 0, -1], x: [-1, 0, 0])
  frame print_bed = place(prato.top, at: [0, 0])'''.replace("sketch hall_plano on xy {","sketch hall_plano on xy(1.6 mm) {").replace("extrude_cut(hall_plano)","cut(hall_plano, depth: 3 mm)"))

part("pinhao","Pinhão da torre",T,'made by print(walls: 5, infill: 100)\n  or made by machine, material "Acetal" (density: 1410 kg/m3)','''
  // 12 dentes, módulo 1,5: a torre ganha 5 vezes o torque do motor.
  sketch plano on xy { outline = gear(12, module: 1.5 mm, backlash: 0.25 mm, pressure_angle: 25 deg) }
  corpo = extrude(plano, 7.6 mm)
  // why: furo justo no eixo de 5 mm com face plana; entra apertado.
  sketch furo_plano on xy(7.6 mm) { outline = circle(d: 5.1 mm) - rect(6 mm, 2 mm, center: [0, 3.05 mm]) }
  furo = cut(furo_plano)
  frame base = place(origin: [0, 0, 0], z: [0, 0, 1], x: [1, 0, 0])
  frame print_bed = place(corpo.bottom, at: [0, 0])''')

part("lamina","Lâmina do motor",T,'made by print(walls: 6, infill: 100)\n  or made by machine, material "304 stainless"','''
  param espessura = 8.4 mm in 8..8.8 mm "Espessura da lâmina"
  param comprimento = 17 mm in 15..18 mm "Comprimento da lâmina"
  // Disco dos ímãs: marca a lâmina alinhada a 0 e 180 graus.
  sketch disco_plano on xy(5.5 mm) { outline = circle(d: 34.6 mm) }
  disco = extrude(disco_plano, 4 mm)
  sketch cubo_plano on xy(9.4 mm) { outline = circle(d: 17 mm) }
  cubo = extrude(cubo_plano, 8.4 mm)
  // Lâmina que atravessa as fendas das bombas quando está alinhada.
  sketch lamina_plano on xy(17.7 mm) { outline = rect(comprimento, espessura, corner: 1.2 mm) }
  lamina = extrude(lamina_plano, 5.4 mm)
  pontas = chamfer(edges(lamina.end, lamina.sides), 0.6 mm)
  sketch furo_plano on xy(22.3 mm) { outline = circle(d: 5.15 mm) - rect(6 mm, 2 mm, center: [0, 3.08 mm]) }
  furo = cut(furo_plano, depth: 18 mm)
  sketch imas_plano on xy(7.6 mm) { outline = repeat(circle(d: 5.1 mm), at: [[14.2 mm, 0], [-14.2 mm, 0]]) }
  imas = cut(imas_plano, depth: 3 mm)
  // M3 sem cabeça aperta na face plana do eixo.
  frame lado = place(origin: [0, 8.5 mm, 13.6 mm], z: [0, 1, 0])
  trava = hole(lado, at: [0, 0], d: 2.6 mm, depth: 7.5 mm)
  frame base = place(origin: [0, 0, 0], z: [0, 0, 1], x: [1, 0, 0])
  frame print_bed = place(disco.start, at: [0, 0])''')

part("trava","Trava da torre",T,'made by print(walls: 4, infill: 100)','''
  // Clipe em C: encaixa de lado no canal do mancal e segura a torre.
  sketch plano on xy { outline = circle(d: 28.4 mm) - circle(d: 18.7 mm) - rect(17.4 mm, 16 mm, center: [0, 9 mm]) }
  corpo = extrude(plano, 1.5 mm)
  frame base = place(origin: [0, 0, 0], z: [0, 0, 1], x: [1, 0, 0])
  frame print_bed = place(corpo.bottom, at: [0, 0])''')

part("folha","Vitória-régia dos frascos",G,pr("walls: 3, infill: 15"),f'''
  param frasco_d = 60 mm in 55..62 mm "Diâmetro do frasco"
  param rb = 141.2 mm in 141..142 mm "Raio do círculo dos frascos"
  let fx = rb * cos(15 deg)
  let fy = rb * sin(15 deg)
  let folha = formula(d, is: offset(round(repeat(circle(r: 33 mm), at: [[fx, -fy], [fx, fy]]) + polygon([[100 mm, -34 mm], [122 mm, -50 mm], [152 mm, -26 mm], [152 mm, 26 mm], [122 mm, 50 mm], [100 mm, 34 mm]]) - circle(r: 108.7 mm), 4 mm), d))
  // Folha de duas pétalas: segura dois frascos e recolhe pingos.
  sketch planta on xy(-4 mm) {{ outline = folha(0 mm) }}
  corpo = extrude(planta, 12 mm)
  borda = chamfer(edges(corpo.top, corpo.sides), 0.8 mm)
  sketch dentro on xy(8 mm) {{ outline = folha(-2 mm) }}
  fundo = cut(dentro, depth: 10.4 mm)
  // Nervuras de folha centram os frascos.
  sketch nervura_plano on xy(-2.5 mm) {{ outline = rect(20 mm, 2 mm, center: [122 mm, 0]) + rect(8 mm, 2 mm, center: [fx + 4 mm, 0]) }}
  nervura = extrude(nervura_plano, 5 mm)
  // Lingueta entra sob a base e segura a folha no lugar.
  sketch lingua_plano on xy(-4 mm) {{ outline = rect(17 mm, 36 mm, center: [102 mm, 0], corner: 3 mm) }}
  lingua = extrude(lingua_plano, 3 mm)
  {Z}
  frame frascos = place(origin: [fx, fy, -2.4 mm], z: [0, 0, 1], x: [1, 0, 0])
  frame frascos_b = place(origin: [fx, -fy, -2.4 mm], z: [0, 0, 1], x: [1, 0, 0])
  frame print_bed = place(corpo.bottom, at: [0, 0])''')

rings="".join(f" - (circle(r: {r+2.4} mm, center: c) - circle(r: {r} mm, center: c))" for r in (10,19,28,37))
part("bandeja","Laguinho do copo",A,pr("walls: 3, infill: 15"),f'''
  let c = [0, -131 mm]
  // Disco com ondas de gota: o copo apoia nas cristas e o respingo cai entre elas.
  sketch planta on xy(-4 mm) {{ outline = round(circle(r: 52 mm, center: c) + rect(40 mm, 40 mm, center: [0, -88.3 mm]), 5 mm) & circle(r: 62.3 mm, center: c) }}
  corpo = extrude(planta, 10 mm)
  borda = chamfer(edges(corpo.top, corpo.sides), 1.2 mm)
  sketch poco_plano on xy(6 mm) {{ outline = circle(r: 44.5 mm, center: c){rings} }}
  poco = cut(poco_plano, depth: 7.5 mm)
  sketch canal_plano on xy(1.5 mm) {{ outline = rect(84 mm, 7 mm, center: c) + rect(7 mm, 84 mm, center: c) }}
  canal = cut(canal_plano, depth: 3 mm)
  // Lingueta aparafusada sob a base: o conjunto não tomba para a frente.
  sketch lingua_plano on xy(-4 mm) {{ outline = rect(40 mm, 34 mm, center: [0, -56.5 mm], corner: 3 mm) }}
  lingua = extrude(lingua_plano, 3.8 mm)
  m3 = hole(lingua.bottom, at: [[-12 mm, 47 mm], [12 mm, 47 mm]], d: 3.4 mm, countersink_d: 6.2 mm)
  bambu = hole(corpo.bottom, at: [[-7.5 mm, 77 mm], [7.5 mm, 77 mm]], d: 3.4 mm, counterbore_d: 6.2 mm, counterbore_depth: 4 mm)
  {Z}
  frame print_bed = place(corpo.bottom, at: [0, 0])''')

part("bambu","Bico de bambu",G,pr("walls: 4, infill: 30"),f'''
  param ponta = 152.5 mm in 130..170 mm "Altura da ponta"
  let alto = ponta + 25.2 mm
  // Haste oca em pescoço de cisne; impressa de lado, as camadas correm ao longo dela.
  sketch secao on xy(6 mm) {{ outline = rect(24 mm, 17 mm, center: [0, -77 mm], corner: 6 mm) - rect(20 mm, 13 mm, center: [0, -77 mm], corner: 4.5 mm) - rect(11 mm, 8 mm, center: [0, -70 mm]) }}
  haste = sweep(secao, along: [[0, -77 mm, 6 mm], [0, -77 mm, alto], [0, -131 mm, alto], [0, -131 mm, ponta]], bend: 20 mm)
  // Pé maciço para os dois M3.
  sketch pe_plano on xy(6 mm) {{ outline = rect(24 mm, 17 mm, center: [0, -77 mm], corner: 6 mm) }}
  pe = extrude(pe_plano, 11 mm)
  // Nós do bambu, em sulcos rasos.
  sketch nos_plano on yz(13 mm) {{ outline = repeat(rect(20 mm, 1.6 mm, center: [-77 mm, 0]), at: [[0, 42 mm], [0, 45 mm], [0, 88 mm], [0, 91 mm], [0, 132 mm], [0, 135 mm]]) }}
  nos_dir = cut(nos_plano, depth: 1.7 mm)
  nos_esq = mirror(nos_dir, across: yz)
  sketch frente_plano on xz(86.5 mm) {{ outline = repeat(rect(26 mm, 1.6 mm), at: [[0, 42 mm], [0, 45 mm], [0, 88 mm], [0, 91 mm], [0, 132 mm], [0, 135 mm]]) }}
  nos_frente = cut(frente_plano, depth: 1.7 mm)
  furos = hole(pe.start, at: [[-7.5 mm, 77 mm], [7.5 mm, 77 mm]], d: 2.6 mm, depth: 10 mm)
  {Z}
  frame print_bed = place(origin: [12 mm, 0, 0], z: [1, 0, 0], x: [0, 1, 0])''')

pts=[(x,y) for y,n in ((-5,3),(0,4),(5,3)) for x in [ (i-(n-1)/2)*5.1 for i in range(n)]]
part("ponteira","Ponteira de 10 tubos",G,pr("walls: 4, infill: 40"),f'''
  // Tampa da ponta: cada tubo tem seu furo, e as essências só se juntam no copo.
  sketch fora on xy(149.5 mm) {{ outline = rect(28.6 mm, 21.6 mm, center: [0, -131 mm], corner: 7 mm) }}
  corpo = extrude(fora, 8 mm)
  borda = fillet(edges(corpo.bottom, corpo.sides), 1.5 mm)
  sketch dentro on xy(157.5 mm) {{ outline = rect(24.3 mm, 17.3 mm, center: [0, -131 mm], corner: 6.1 mm) }}
  encaixe = cut(dentro, depth: 5 mm)
  sketch tubos_plano on xy(153 mm) {{ outline = repeat(circle(d: 4.2 mm), at: [{", ".join(f"[{x:.2f} mm, {y-131:.2f} mm]" for x,y in pts)}]) }}
  tubos = cut(tubos_plano, depth: 5 mm)
  {Z}
  frame print_bed = place(origin: [0, -131 mm, 157.5 mm], z: [0, 0, 1], x: [1, 0, 0])''')

# bomba
CUNHA='''let cunha = formula(is: round(polygon([[-(61 mm * tan(15 deg) - 0.2 mm), -21 mm], [61 mm * tan(15 deg) - 0.2 mm, -21 mm], [103 mm * tan(15 deg) - 0.2 mm, 21 mm], [-(103 mm * tan(15 deg) - 0.2 mm), 21 mm]]) & circle(r: 102.5 mm, center: [0, -82 mm]), 3 mm))'''
FEC="[[-14.2 mm, -17.6 mm], [14.2 mm, -17.6 mm], [22 mm, 14.5 mm]]"
part("bomba_corpo","Corpo da bomba",A,pr("walls: 4, infill: 30"),f'''
  param pista_r = 18.9 mm in 18.6..19.2 mm "Raio da pista do tubo"
  param tubo_d = 4 mm in 4..5 mm "Diâmetro externo do tubo"
  let alto = 25.8 mm
  let fundo = 9.2 mm
  {CUNHA}
  // Gomo de 30 graus: as bombas se encostam em roda, como pétalas.
  sketch caixa_plano on xy {{ outline = cunha() }}
  caixa = extrude(caixa_plano, alto)
  // Pista em U: o tubo abraça o rotor.
  sketch cavidade_plano on xy(alto) {{ outline = circle(r: pista_r) + rect(2 * pista_r, 18.3 mm, center: [0, 9.15 mm]) }}
  cavidade = cut(cavidade_plano, depth: alto - fundo)
  // Entrada: rasgo mais estreito que o tubo prende a ponta.
  sketch rasgo_plano on xy(alto) {{ outline = rect(tubo_d - 0.4 mm, 12 mm, center: [pista_r - tubo_d / 2, 21 mm]) }}
  rasgo = cut(rasgo_plano, depth: 9.5 mm + tubo_d / 2)
  // Assento do rolamento 608, colocado por dentro.
  sketch assento_plano on xy(fundo + 0.5 mm) {{ outline = circle(d: 22.15 mm) }}
  assento = cut(assento_plano, depth: 7.5 mm)
  sketch passagem_plano on xy(5 mm) {{ outline = circle(d: 17 mm) }}
  passagem = cut(passagem_plano, depth: 8 mm)
  parafusos = hole(caixa.end, at: {FEC}, d: 2.6 mm, depth: 9 mm)
  // Rosca do M3 que prende a bomba na base.
  frame lado = place(origin: [-22 mm, 18.5 mm, 12 mm], z: [0, 1, 0])
  fixa = hole(lado, at: [0, 0], d: 2.6 mm, depth: 9 mm)
  frame costas = place(origin: [0, 0, 0], z: [0, 0, 1], x: [1, 0, 0])
  frame eixo = place(origin: [0, 0, 0], z: [0, 0, 1], x: [1, 0, 0])
  frame print_bed = place(origin: [0, 0, 0], z: [0, 0, -1], x: [1, 0, 0])''')
part("bomba_tampa","Tampa da bomba",W,pr("walls: 3, infill: 30"),f'''
  param espessura = 3.6 mm in 3.2..5 mm "Espessura"
  {CUNHA}
  // Fecha a bomba por baixo e mantém o tubo na pista.
  sketch placa_plano on xy {{ outline = cunha() }}
  placa = extrude(placa_plano, espessura)
  // Mancal do lado de fora do rotor.
  sketch mancal_plano on placa.bottom {{ outline = circle(d: 10.5 mm) }}
  mancal = cut(mancal_plano, depth: 2.4 mm)
  // Saída: rasgo comprido deixa o tubo descer inclinado, sem dobra que estrangule.
  sketch saida_plano on placa.top {{ outline = slot(from: [-16.9 mm, 8.5 mm], to: [-16.9 mm, 16.5 mm], width: 3.7 mm) }}
  saida = cut(saida_plano)
  // O rotor sempre gira no mesmo sentido: entra pela direita, sai pela esquerda.
  sketch sentido_plano on placa.top {{
    seta = polygon([[3 mm, -9.4 mm], [-3.5 mm, -12.6 mm], [3 mm, -15.8 mm]])
    sai = text("SAI", height: 3 mm, font: bold, at: [-9 mm, 11.5 mm], align: center)
    entra = text("ENTRA", height: 3 mm, font: bold, at: [9.5 mm, 15 mm], align: center)
  }}
  sentido = cut(sentido_plano, depth: 0.6 mm)
  parafusos = hole(placa.top, at: {FEC}, d: 3.4 mm, countersink_d: 6.2 mm)
  frame dentro = place(origin: [0, 0, 0], z: [0, 0, 1], x: [1, 0, 0])
  frame print_bed = place(placa.bottom, at: [0, 0])''')
part("acoplador","Acoplador com fenda",T,pr("walls: 5, infill: 60"),'''
  param disco_d = 22 mm in 20..22 mm "Diâmetro do disco"
  param fenda = 10 mm in 9.6..10.4 mm "Largura da fenda"
  let boca = fenda / 2 + 1.4 mm
  // Disco sobre a bomba: a lâmina da torre atravessa a fenda.
  sketch disco_plano on xy(-11 mm) { outline = circle(d: disco_d) }
  disco = extrude(disco_plano, 10.2 mm)
  // Ressalto que encosta só no anel interno do 608.
  sketch ressalto_plano on xy(-1 mm) { outline = circle(d: 11.4 mm) }
  ressalto = extrude(ressalto_plano, 3.2 mm)
  // Eixo de 8 mm com duas faces planas que levam o torque ao rotor.
  sketch eixo_plano on xy(2 mm) { outline = circle(d: 7.95 mm) }
  eixo = extrude(eixo_plano, 7.1 mm)
  sketch chato_plano on xy(9 mm) { outline = circle(d: 7.95 mm) & rect(6.5 mm, 9 mm) }
  chato = extrude(chato_plano, 12 mm)
  // Fenda com entrada em V, que recentra a bomba se ela parou torta.
  sketch fenda_plano on disco.start {
    outline = rect(26 mm, fenda) + polygon([[-11.5 mm, -boca], [-7.5 mm, -fenda / 2], [-7.5 mm, fenda / 2], [-11.5 mm, boca]]) + polygon([[11.5 mm, -boca], [11.5 mm, boca], [7.5 mm, fenda / 2], [7.5 mm, -fenda / 2]])
  }
  fenda_corte = cut(fenda_plano, depth: 6.6 mm)
  // Porca M3 no fundo da fenda; o parafuso aperta tudo contra o 608.
  furo = hole(chato.end, at: [0, 0], d: 3.3 mm)
  sketch porca_plano on xy(-1.9 mm) { outline = ngon(6, across: 5.7 mm) }
  porca = cut(porca_plano, depth: 6 mm)
  frame eixo_f = place(origin: [0, 0, 0], z: [0, 0, 1], x: [1, 0, 0])
  frame print_bed = place(origin: [0, 0, -11 mm], z: [0, 0, -1], x: [1, 0, 0])''')

b=open(os.path.join(P,"bomba.asm.txt"),encoding="utf-8").read()
import re
b=b.replace('use fecho = part("parafuso.part", comprimento: 10 mm, copies: 3)','use fecho = part("parafuso_chato.part", comprimento: 10 mm, copies: 3)').replace("[0, 0, -5 mm]","[0, 0, -4.35 mm]")
for i,(x,y) in enumerate(((-14.2,-17.6),(14.2,-17.6),(22,14.5))):
    b=re.sub(rf"frame f{i} = place\(origin: \[[^\]]*\]",f"frame f{i} = place(origin: [{x} mm, {y} mm, 29.4 mm]",b)
w("bomba.asm",b)

# main
L=[]
U=L.append
U('''  // Bomba escolhida: a torre leva um só motor até qualquer uma das dez.
  param vaga: count = 2 in 0..9 "Bomba escolhida"
  use base = part("base.part")
  use mesa = part("mesa_torre.part")
  use torre = part("torre.part")
  use trava = part("trava.part")
  use motor_t = part("nema17.part")
  use pinhao = part("pinhao.part")
  use motor_b = part("nema17.part")
  use lamina = part("lamina.part")
  use imas = part("ima.part", copies: 2)
  use hall = part("sensor_hall.part")
  use bomba = assembly("bomba.asm", copies: 10)
  use casca = part("casca.part")
  use lago = part("lago.part")
  use pedra_a = part("pedra.part", largura: 46 mm, altura: 15 mm)
  use pedra_b = part("pedra.part", largura: 32 mm, altura: 12 mm)
  use pedra_c = part("pedra.part", largura: 20 mm, altura: 9 mm)
  use pedra_d = part("pedra.part", largura: 26 mm, altura: 11 mm)
  use bandeja = part("bandeja.part")
  use bambu = part("bambu.part")
  use ponteira = part("ponteira.part")
  use folha = part("folha.part", copies: 5)
  use frascos = part("frasco.part", copies: 10)
  use tampas_f = part("tampa_frasco.part", copies: 10)
  use placa = part("placa.part")
  use chave_z = part("chave.part", aperto: 1 mm)
  use chave_c = part("chave.part", aperto: 0.8 mm)
  use pe = part("pe.part", copies: 6)
  use m_mesa = part("parafuso.part", comprimento: 16 mm, copies: 3)
  use m_bambu = part("parafuso.part", comprimento: 16 mm, copies: 2)
  use m_band = part("parafuso_chato.part", comprimento: 10 mm, copies: 2)
  use m_fixa = part("parafuso_chato.part", comprimento: 8 mm, copies: 10)
  use m_mb = part("parafuso_chato.part", comprimento: 8 mm, copies: 4)
  use m_mt = part("parafuso_chato.part", comprimento: 8 mm, copies: 4)
  use m_placa = part("parafuso.part", comprimento: 6 mm, copies: 4)
''')
for p in "base casca lago bandeja bambu ponteira".split(): U(f"  joint j_{p} = fixed(world, {p}.zero, same_way: true)")
U('''  // O motor da torre anda 270 graus pela coroa; na frente fica o copo.
  joint gira_torre = revolute(mesa.eixo, torre.eixo, same_way: true, limit: 0..270 deg, at: 30 deg * vaga)
  joint j_mt = fixed(torre.motor_torre, motor_t.face, same_way: true)
  joint gira_pinhao = revolute(motor_t.face, pinhao.base, same_way: true, follows: gira_torre, ratio: 5, offset_a: place(origin: [0, 0, 4.7 mm], z: [0, 0, 1]))
  joint j_mb = fixed(torre.motor_bomba, motor_b.face, same_way: true)
  // A lâmina vai direto no eixo do motor e aciona a bomba escolhida.
  joint gira = revolute(motor_b.face, lamina.base, same_way: true, at: 0 deg)
  joint im0 = fixed(lamina.base, imas[0].base, same_way: true, offset_a: place(origin: [14.2 mm, 0, 5.55 mm], z: [0, 0, 1]))
  joint im1 = fixed(lamina.base, imas[1].base, same_way: true, offset_a: place(origin: [-14.2 mm, 0, 5.55 mm], z: [0, 0, 1]))
  joint sh = fixed(motor_b.face, hall.base, same_way: true, offset_a: place(origin: [14.2 mm, 0, 2.45 mm], z: [0, 0, 1]))''')
n=0
def F(name,o,z,x,target,extra=""):
    global n; n+=1
    v=lambda q,u="": "["+", ".join(f"{a:.4f}{u}".rstrip() for a in q)+"]"
    U(f"  frame q{n} = place(origin: {v(o,' mm')}, z: {v(z)}, x: {v(x)})")
    U(f"  joint {name} = fixed(q{n}, {target}, same_way: true{extra})")
F('j_mesa',(0,0,5),(0,0,1),(1,0,0),'mesa.zero')
F("j_trava",(0,0,72.15),(0,0,1),(c(15),s(15),0),"trava.base")
for i in range(10):
    a=-45+30*i; x,y=pol(82,0,a)
    F(f"b{i}",(x,y,42.4),(0,0,-1),(-s(a),c(a),0),f"bomba[{i}].corpo.costas")
    x,y=pol(102.5,-22,a)
    F(f"mf{i}",(x,y,30.4),(c(a),s(a),0),(-s(a),c(a),0),f"m_fixa[{i}].assento")
for i in range(5):
    a=-30+60*i
    F(f"fo{i}",(0,0,0),(0,0,1),(c(a),s(a),0),f"folha[{i}].zero")
    for k,fr in enumerate(("frascos_b","frascos")):
        j=2*i+k
        U(f"  joint fr{j} = fixed(folha[{i}].{fr}, frascos[{j}].fundo, same_way: true)")
        U(f"  joint tf{j} = fixed(frascos[{j}].fundo, tampas_f[{j}].base, same_way: true, offset_a: place(origin: [0, 0, 109.4 mm], z: [0, 0, 1]))")
F("pa",(-30,34,121.8),(0,0,1),(1,0,0),"pedra_a.base")
F("pb",(-28,35,136.8),(0,0,1),(1,0,0),"pedra_b.base")
F("pc",(-31,33,148.8),(0,0,1),(1,0,0),"pedra_c.base")
F("pd",(46,8,121.8),(0,0,1),(1,0,0),"pedra_d.base")
F("j_placa",(0,8,9),(0,0,1),(1,0,0),"placa.base")
F("j_cz",(0,-53.6,54.8),(0,0,1),(1,0,0),"chave_z.base")
a=-20; r=70.4; x,y=r*s(20),-131+r*c(20)
F("j_cc",(x,y,43),(0,0,1),(c(a),s(a),0),"chave_c.base")
for i,(r,a) in enumerate([(92,-60),(92,0),(92,60),(92,120),(92,180),(92,240)]):
    x,y=pol(r,0,a); F(f"pp{i}",(x,y,0),(0,0,1),(1,0,0),f"pe[{i}].topo")
for i,a in enumerate((90,240,300)):
    x,y=pol(53.5,0,a); F(f"mm{i}",(x,y,50.8),(0,0,1),(1,0,0),f"m_mesa[{i}].assento")
for i,x in enumerate((-7.5,7.5)): F(f"mbb{i}",(x,-77,0),(0,0,-1),(1,0,0),f"m_bambu[{i}].assento")
for i,x in enumerate((-12,12)): F(f"mba{i}",(x,-47,-4),(0,0,-1),(1,0,0),f"m_band[{i}].assento")
for m,f in (("m_mb","motor_b"),("m_mt","motor_t")):
    for i,(x,y) in enumerate(((-15.5,-15.5),(-15.5,15.5),(15.5,-15.5),(15.5,15.5))):
        U(f"  joint {m}_{i} = fixed({f}.face, {m}[{i}].assento, same_way: true, offset_a: place(origin: [{x} mm, {y} mm, 4 mm], z: [0, 0, 1]))")
for i,(x,y) in enumerate(((-39,-5),(39,-5),(-39,21),(39,21))): F(f"mpl{i}",(x,y,10.6),(0,0,1),(1,0,0),f"m_placa[{i}].assento")
U('''  fit f1 = threaded(m_mesa, base)
  fit f2 = threaded(m_bambu, bambu)
  fit f3 = threaded(m_band, base)
  fit f4 = threaded(m_mb, motor_b)
  fit f5 = threaded(m_mt, motor_t)
  fit f6 = threaded(m_placa, base)
'''+"\n".join(f"  fit g{i} = threaded(m_fixa, bomba[{i}].corpo)" for i in range(10))+'''
  pose primeira = [gira_torre: 0 deg]
  pose ultima = [gira_torre: 270 deg]''')
w("main.asm",'partdown 3\nassembly "DrinkAi" {\n'+"\n".join(L)+"\n}")

part("chave","Microchave","#2b2e33","bought\n  designation \"KW12-3 / SS-5GL, 20x6,4x10\"",'''
  param aperto = 0 mm in 0..1.2 mm "Quanto a alavanca está apertada"
  // Corpo e alavanca; a alavanca aponta para +Z.
  sketch corpo_plano on xy { outline = rect(20 mm, 6.4 mm) }
  corpo = extrude(corpo_plano, 10 mm)
  sketch lamina_plano on xz { outline = polygon([[-9 mm, 9.9 mm], [-8 mm, 9.9 mm], [8 mm, 11.2 mm - aperto], [8 mm, 11.7 mm - aperto], [-9 mm, 10.6 mm]]) }
  alavanca = extrude(lamina_plano, 4 mm, both: true)
  color alavanca "#b9bec4"
  frame base = place(origin: [0, 0, 0], z: [0, 0, 1], x: [1, 0, 0])''','"ABS"')
