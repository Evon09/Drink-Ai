/* Esquema das ligações do DrinkAi. Usado pela página do circuito e para gerar ligacoes.svg e wiring.svg:
   node docs/circuito.js   (grava os dois arquivos)
   Cada texto é [português, inglês]. */
const COR = { sinal: '#1f6fae', hall: '#7a4fb5', dir: '#0f8a7a', seg: '#c2452d', v12: '#b8860b', v5: '#d0603a', gnd: '#4a4a4a', mot: '#4d8a1f', ir: '#c2307a', tag: '#2f7a5e', luz: '#0088a8' };

const FIOS = [
  { id: 'rede', cor: 'seg', nome: ['Rede de 230 V', '230 V mains'], de: ['Cabo de força com terra, preso por um prensa-cabo', 'Earthed power cord, held by a cable gland'], para: ['Bornes L, N e terra da fonte', 'L, N and earth terminals on the supply'], nota: ['Marrom no L, azul no N, verde e amarelo no terra, sempre. Tudo dentro da caixa da fonte, fechada com quatro parafusos. Não há tecla: para desligar, tire da tomada. Só abra com o cabo fora da parede. Peça a um eletricista para conferir.', 'Brown to L, blue to N, green and yellow to earth, always. All of it stays inside the supply box, closed with four screws. There is no switch: to turn it off, unplug it. Open it only with the cord out of the wall. Ask an electrician to check it.'] },
  { id: 'fonte', cor: 'v12', nome: ['12 V da fonte', '12 V from the supply'], de: ['Borne +V da fonte, na caixa de fora, pelo plugue redondo', 'Supply +V terminal, in the outside box, through the round plug'], para: ['Borne azul da placa principal: VMOT de todos os drivers e entrada do conversor', 'Blue terminal on the main board: VMOT on every driver and the converter input'], nota: ['Vermelho no +V, preto no −V, e o + no centro do plugue. Um capacitor de 100 µF, 35 V, entre VMOT e GND, colado em cada driver. Sem ele o driver pode queimar ao ligar.', 'Red on +V, black on −V, and + on the center of the plug. A 100 µF, 35 V capacitor between VMOT and GND, right next to each driver. Without it the driver can burn out at power-up.'] },
  { id: 'v5', cor: 'v5', nome: ['5 V', '5 V'], de: ['Conversor 12 V para 5 V', '12 V to 5 V converter'], para: ['VIN do ESP32, sensores hall e RST, SLP e M2 dos drivers dos andares', 'ESP32 VIN, hall sensors, and RST, SLP and M2 on the floor drivers'], nota: ['Ajuste o conversor para 5,0 V com o multímetro antes de ligar o ESP32. Passa por um jumper até o VIN: tire o jumper para usar o USB e os 12 V juntos.', 'Set the converter to 5.0 V with a multimeter before connecting the ESP32. It reaches VIN through a jumper: take the jumper off to use USB and 12 V together.'] },
  { id: 'gnd', cor: 'gnd', nome: ['GND, o negativo comum', 'GND, the common negative'], de: ['Fonte', 'Supply'], para: ['ESP32, conversor, todos os drivers, sensores e chave de zero', 'ESP32, converter, every driver, sensors and home switch'], nota: ['Una todos os GND. Se um ficar solto, os sinais de STEP não funcionam direito.', 'Join every GND. If one is loose, the STEP signals will not work properly.'] },
  { id: 'step_t', cor: 'sinal', gpio: 19, nome: ['STEP da torre', 'Tower STEP'], de: ['GPIO 19', 'GPIO 19'], para: ['STEP do driver da torre', 'STEP on the tower driver'], nota: ['Cada pulso é 1/16 de passo. De uma bomba para a vizinha são 1600 pulsos.', 'Each pulse is 1/16 of a step. Going from one pump to the next takes 1600 pulses.'] },
  { id: 'dir_t', cor: 'dir', gpio: 18, nome: ['DIR da torre', 'Tower DIR'], de: ['GPIO 18', 'GPIO 18'], para: ['DIR do driver da torre', 'DIR on the tower driver'], nota: ['Escolhe para que lado a torre gira. Se girar ao contrário, mude TORRE_INVERTE em ajustes.h.', 'Sets which way the tower turns. If it is reversed, change TORRE_INVERTE in ajustes.h.'] },
  { id: 'motor_t', cor: 'mot', nome: ['Motor da torre', 'Tower motor'], de: ['Driver da torre', 'Tower driver'], para: ['NEMA17, quatro fios', 'NEMA17, four wires'], nota: ['Um par de fios por bobina: A1 e A2, B1 e B2. Nunca solte o motor com o driver ligado.', 'One pair of wires per coil: A1 and A2, B1 and B2. Never unplug the motor while the driver is powered.'] },
  { id: 'dir_b', cor: 'dir', gpio: 25, nome: ['DIR das bombas', 'Pump DIR'], de: ['GPIO 25', 'GPIO 25'], para: ['DIR do driver de cada andar', 'DIR on every floor driver'], nota: ['Um fio só para todos os andares: as bombas giram sempre para o mesmo lado.', 'One wire for every floor: the pumps always turn the same way.'] },
  { id: 'step_1', cor: 'sinal', gpio: 26, nome: ['STEP da bomba, andar 1', 'Pump STEP, floor 1'], de: ['GPIO 26', 'GPIO 26'], para: ['STEP do driver do andar 1', 'STEP on the floor 1 driver'], nota: ['Uma volta da bomba são 3200 pulsos, perto de 0,25 ml. Meça na sua.', 'One pump turn is 3200 pulses, about 0.25 ml. Measure yours.'] },
  { id: 'hall_1', cor: 'hall', gpio: 32, nome: ['Sensor hall, andar 1', 'Hall sensor, floor 1'], de: ['Sensor A3144 do andar 1', 'A3144 sensor on floor 1'], para: ['GPIO 32, com 10 kΩ para 3V3', 'GPIO 32, with 10 kΩ to 3V3'], nota: ['Mostra se a lâmina está alinhada com a fenda. O resistor vai em 3V3, nunca em 5 V.', 'Tells whether the blade lines up with the slot. The resistor goes to 3V3, never to 5 V.'] },
  { id: 'step_2', cor: 'sinal', gpio: 17, nome: ['STEP da bomba, andar 2', 'Pump STEP, floor 2'], de: ['GPIO 17', 'GPIO 17'], para: ['STEP do driver do andar 2', 'STEP on the floor 2 driver'], nota: ['Só existe com o segundo andar. Em placas ESP32-WROVER os GPIO 16 e 17 já estão ocupados: use uma WROOM.', 'Only with the second floor. On ESP32-WROVER boards GPIO 16 and 17 are already taken: use a WROOM.'] },
  { id: 'hall_2', cor: 'hall', gpio: 35, nome: ['Sensor hall, andar 2', 'Hall sensor, floor 2'], de: ['Sensor A3144 do andar 2', 'A3144 sensor on floor 2'], para: ['GPIO 35, com 10 kΩ para 3V3', 'GPIO 35, with 10 kΩ to 3V3'], nota: ['O GPIO 35 só lê e não tem resistor interno: o de 10 kΩ é obrigatório.', 'GPIO 35 is input only and has no internal resistor: the 10 kΩ one is required.'] },
  { id: 'step_3', cor: 'sinal', gpio: 16, nome: ['STEP da bomba, andar 3', 'Pump STEP, floor 3'], de: ['GPIO 16', 'GPIO 16'], para: ['STEP do driver do andar 3', 'STEP on the floor 3 driver'], nota: ['Três andares é o limite do cabo, da fonte e do equilíbrio da máquina.', 'Three floors is the limit for the cable, the supply and the balance of the machine.'] },
  { id: 'hall_3', cor: 'hall', gpio: 23, nome: ['Sensor hall, andar 3', 'Hall sensor, floor 3'], de: ['Sensor A3144 do andar 3', 'A3144 sensor on floor 3'], para: ['GPIO 23, com 10 kΩ para 3V3', 'GPIO 23, with 10 kΩ to 3V3'], nota: ['Era o GPIO 34. Mudou para deixar o 34, que lê tensão, para as etiquetas dos frascos.', 'It used to be GPIO 34. It moved so that 34, which can read voltage, is free for the bottle tags.'] },
  { id: 'zero', cor: 'sinal', gpio: 33, nome: ['Chave de zero da torre', 'Tower home switch'], de: ['GPIO 33', 'GPIO 33'], para: ['Microchave, C e NO, e dela ao GND', 'Microswitch, C and NO, then GND'], nota: ['Fecha quando a torre chega ao começo do curso. Usa o resistor interno do ESP32.', 'Closes when the tower reaches the start of its travel. It uses the ESP32 internal resistor.'] },
  { id: 'laco', cor: 'seg', gpio: 27, nome: ['Laço das tampas', 'Lid loop'], de: ['GPIO 27', 'GPIO 27'], para: ['Plugue CASCA, cabo ANDARES, chave do topo', 'CASCA plug, ANDARES cable, top switch'], nota: ['O ESP32 puxa este fio para 0 V, e ele só chega ao EN se tudo estiver fechado. É uma ajuda, não substitui tirar da tomada.', 'The ESP32 pulls this wire to 0 V, and it only reaches EN when everything is closed. It is a help, not a replacement for unplugging.'] },
  { id: 'en', cor: 'seg', nome: ['EN de todos os drivers', 'EN on every driver'], de: ['Fim do laço, na chave do topo', 'End of the loop, at the top switch'], para: ['EN de todos os drivers, com 4,7 kΩ para 3V3', 'EN on every driver, with 4.7 kΩ to 3V3'], nota: ['Em 3V3 os motores ficam soltos. Em 0 V eles funcionam. O resistor garante que a máquina comece desligada.', 'At 3V3 the motors are off. At 0 V they run. The resistor makes the machine start switched off.'] },
  { id: 'v33', cor: 'v5', nome: ['3V3 do driver da torre', '3V3 for the tower driver'], de: ['3V3 do ESP32', 'ESP32 3V3'], para: ['RST, SLP e M2 do driver da torre', 'RST, SLP and M2 on the tower driver'], nota: ['RST e SLP acordam o driver. M2 sozinho em nível alto dá 1/16 de passo.', 'RST and SLP wake the driver up. M2 alone at a high level gives 1/16 steps.'] },
  { id: 'motor_b', cor: 'mot', nome: ['Motor das bombas', 'Pump motor'], de: ['Driver do andar', 'Floor driver'], para: ['NEMA17 do andar, quatro fios', 'Floor NEMA17, four wires'], nota: ['O driver viaja junto com a torre, então estes fios não torcem.', 'The driver rides on the tower, so these wires do not twist.'] },
  { id: 'ir', cor: 'ir', gpio: 36, nome: ['Sensor infravermelho da torre', 'Tower infrared sensor'], de: ['OUT do módulo HW-201, no poço do primeiro andar', 'OUT of the HW-201 module, in the first floor well'], para: ['GPIO 36, direto', 'GPIO 36, directly'], nota: ['Olha a roda de seis dentes embaixo da torre: o sinal troca pouco antes de cada bomba. Ele não evita perder passo: percebe e corrige antes de dosar. Ligue o VCC em 3V3, nunca em 5 V: o pino do ESP32 só aguenta 3,3 V.', 'Watches the six-tooth wheel under the tower: the signal flips just before each pump. It does not prevent lost steps: it notices and corrects them before pouring. Power VCC from 3V3, never 5 V: the ESP32 pin only takes 3.3 V.'] },
  { id: 'tag_s', cor: 'sinal', nome: ['Endereço das etiquetas, S0 a S3', 'Tag address, S0 to S3'], de: ['GPIO 13, 14, 21 e 22', 'GPIO 13, 14, 21 and 22'], para: ['S0, S1, S2 e S3 da leitora de cada andar', 'S0, S1, S2 and S3 on every floor reader'], nota: ['Quatro fios. Juntos eles escolhem qual dos dez frascos vai ser lido. Opcional.', 'Four wires. Together they pick which of the ten bottles is read. Optional.'] },
  { id: 'tag_sig', cor: 'tag', gpio: 34, nome: ['Leitura das etiquetas, SIG', 'Tag reading, SIG'], de: ['SIG da leitora de cada andar', 'SIG on every floor reader'], para: ['GPIO 34, com um único 10 kΩ para 3V3', 'GPIO 34, with a single 10 kΩ to 3V3'], nota: ['A tensão diz qual resistor está embaixo do frasco. Perto de 3,3 V: sem frasco. Um só resistor para todos os andares. Opcional.', 'The voltage tells which resistor is under the bottle. Near 3.3 V: no bottle. One resistor for all floors. Optional.'] },
  { id: 'tag_en', cor: 'dir', nome: ['Liga a leitora de cada andar', 'Turns on each floor reader'], de: ['GPIO 4, 5 e 15', 'GPIO 4, 5 and 15'], para: ['EN da leitora dos andares 1, 2 e 3', 'EN on the readers of floors 1, 2 and 3'], nota: ['Um fio por andar, com 10 kΩ para 3V3 em cada plaquinha. Só uma liga por vez. Opcional.', 'One wire per floor, with 10 kΩ to 3V3 on each board. Only one is on at a time. Optional.'] },
  { id: 'tag_c', cor: 'tag', nome: ['Leitores embaixo dos frascos', 'Readers under the bottles'], de: ['C0 a C9 da leitora', 'C0 to C9 on the reader'], para: ['Uma lingueta de cada leitor; a outra vai ao GND', 'One tongue of each reader; the other goes to GND'], nota: ['C0 é a bomba 1 e C9 é a bomba 10. O frasco fecha o contato com os dois anéis de cobre da etiqueta. Opcional.', 'C0 is pump 1 and C9 is pump 10. The bottle closes the contact with the two copper rings on its tag. Optional.'] },
  { id: 'luz', cor: 'luz', nome: ['Dados das luzes da tampa', 'Lid lights data'], de: ['GPIO 17 com um andar, GPIO 16 com dois. Chega ao pino 11 do soquete de espera', 'GPIO 17 with one floor, GPIO 16 with two. It reaches pin 11 of the waiting socket'], para: ['Entrada DIN da fita de LED, com 330 Ω no caminho', 'DIN on the LED strip, with 330 Ω on the way'], nota: ['É o STEP do próximo andar, que sobe pela torre sem uso. Com três andares não sobra fio, e a tampa de luz não funciona. Opcional.', 'It is the STEP of the next floor, which climbs the tower unused. With three floors no wire is left, and the light lid does not work. Optional.'] },
  { id: 'luz_v', cor: 'v5', nome: ['5 V das luzes da tampa', 'Lid lights 5 V'], de: ['Pinos 7 (5 V) e 6 (GND) do soquete de espera', 'Pins 7 (5 V) and 6 (GND) of the waiting socket'], para: ['+ e − da fita de LED', '+ and − on the LED strip'], nota: ['No fio de 5 V vão um fusível rearmável de 0,5 A e um diodo 1N4007, nesta ordem. O diodo baixa a tensão para perto de 4,2 V, e assim a fita entende os 3,3 V do ESP32. Opcional.', 'The 5 V wire has a 0.5 A resettable fuse and a 1N4007 diode, in this order. The diode drops the voltage to about 4.2 V, so the strip understands the 3.3 V from the ESP32. Optional.'] }
];

/* Plugues da placa principal. O fio vermelho do cabo chato é sempre a via 1. */
const PLUGUES = [
  ['ANDARES', ['Cabo chato de 16 vias, sobe pela torre', '16-way flat cable, up the tower'], ['12 V', '12 V', '12 V', 'GND', 'GND', 'GND', '5 V', 'LAÇO', 'EN', 'DIR', 'STEP A', 'STEP B', 'STEP C', 'HALL A', 'HALL B', 'HALL C']],
  ['FRASCOS', ['Cabo chato de 10 vias, até a leitora (opcional)', '10-way flat cable, to the tag reader (optional)'], ['3V3', 'GND', 'S0', 'S1', 'S2', 'S3', 'SIG', 'EN A', 'EN B', 'EN C']],
  ['TORRE', ['Motor da torre', 'Tower motor'], ['A1', 'A2', 'B1', 'B2']],
  ['SENSOR', ['HW-201', 'HW-201'], ['3V3', 'GND', 'OUT']],
  ['ZERO', ['Chave de zero', 'Home switch'], ['GPIO33', 'GND']],
  ['CASCA', ['Chave da casca', 'Shell switch'], ['GPIO27', 'LAÇO']]
];

function esquema(l = 0) {
  const P = []; const t = (x, y, s, o = {}) => P.push(`<text x="${x}" y="${y}" font-size="${o.f ?? 13}" fill="${o.c ?? '#1a1a1a'}" text-anchor="${o.a ?? 'start'}"${o.b ? ' font-weight="700"' : ''}${o.m ? ' font-family="Consolas,monospace"' : ''}>${Array.isArray(s) ? s[l] : s}</text>`);
  const cx = (x, y, w, h, s, o = {}) => { P.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${o.f ?? '#f2f8fa'}" stroke="${o.c ?? '#173540'}" stroke-width="1.8"${o.d ? ' stroke-dasharray="7 5"' : ''}/>`); t(x + w / 2, y + 22, s, { a: 'middle', b: 1, f: 14 }); };
  const fio = (id, ...pts) => { const f = FIOS.find(q => q.id === id), d = pts.map(p => p.join(',')).join(' '); P.push(`<g class="fio" data-f="${id}"><polyline points="${d}" fill="none" stroke="transparent" stroke-width="16"/><polyline class="l" points="${d}" fill="none" stroke="${COR[f.cor]}" stroke-width="2.4" stroke-linejoin="round"/></g>`); };
  const tag = (id, x, y, s, lado = 1) => { const f = FIOS.find(q => q.id === id), w = 18 + s.length * 7.6, x0 = lado > 0 ? x + 16 : x - 16 - w; P.push(`<g class="fio" data-f="${id}"><path class="l" d="M${x} ${y}H${lado > 0 ? x0 : x0 + w}" stroke="${COR[f.cor]}" stroke-width="2.4"/><rect class="r" x="${x0}" y="${y - 10}" width="${w}" height="20" rx="10" fill="#fff" stroke="${COR[f.cor]}" stroke-width="1.8"/><text x="${x0 + w / 2}" y="${y + 4.5}" font-size="12" text-anchor="middle" fill="${COR[f.cor]}" font-weight="700">${s}</text></g>`); };
  const pino = (x, y, s, a) => t(x, y + 4.5, s, { m: 1, f: 12.5, a });

  t(24, 36, ['Ligações do DrinkAi', 'DrinkAi wiring'], { f: 20, b: 1 });
  t(24, 58, ['As etiquetas com o mesmo nome são o mesmo fio.', 'Labels with the same name are the same wire.'], { c: '#555' });

  /* ESP32 */
  cx(520, 90, 190, 850, 'ESP32 DevKit (WROOM)', { f: '#eef6e3', c: '#3f6d14' });
  /* esquerda */
  cx(30, 110, 170, 90, ['Fonte 12 V 5 A', '12 V 5 A supply']); pino(190, 150, '+V', 'end'); pino(190, 180, '−V', 'end');
  pino(38, 150, 'L'); pino(38, 168, 'N'); pino(38, 186, '⏚'); cx(30, 236, 170, 60, ['Cabo de força', 'Power cord'], { f: '#fdf0ec', c: '#c2452d' }); t(115, 282, ['230 V, com terra', '230 V, earthed'], { a: 'middle', c: '#555', f: 12.5 });
  fio('rede', [70, 236], [70, 200]); fio('rede', [85, 236], [85, 200]); fio('rede', [100, 236], [100, 200]); t(112, 223, ['sob a tampa', 'covered'], { c: COR.seg, b: 1, f: 12 });
  tag('gnd', 200, 180, 'GND'); fio('fonte', [200, 150], [290, 150]);
  cx(290, 110, 150, 90, ['Conversor 5 V', '5 V converter']); pino(298, 150, 'IN', 'start'); pino(432, 150, 'OUT', 'end'); tag('gnd', 440, 180, 'GND');
  fio('v5', [440, 150], [520, 150]); pino(528, 150, 'VIN'); t(480, 142, '5 V', { c: COR.v5, a: 'middle', b: 1, f: 12 }); t(245, 142, '12 V', { c: COR.v12, a: 'middle', b: 1, f: 12 });
  tag('gnd', 520, 250, 'GND', -1); pino(528, 250, 'GND');
  tag('v33', 520, 290, '3V3', -1); pino(528, 290, '3V3');
  cx(230, 330, 200, 64, ['Chave de zero', 'Home switch']); fio('zero', [520, 372], [430, 372]); pino(528, 372, 'GPIO33'); pino(422, 372, 'NO', 'end'); pino(238, 372, 'C'); tag('gnd', 230, 372, 'GND', -1);
  cx(230, 440, 200, 64, ['Chave da casca', 'Shell switch'], { f: '#fdf0ec', c: '#c2452d' }); fio('laco', [520, 482], [430, 482]); pino(528, 482, 'GPIO27'); pino(422, 482, 'C', 'end'); pino(238, 482, 'NO');
  cx(230, 590, 200, 64, ['Chave do topo', 'Top switch'], { f: '#fdf0ec', c: '#c2452d' }); fio('laco', [230, 482], [130, 482], [130, 632], [230, 632]); pino(238, 632, 'C'); pino(422, 632, 'NO', 'end');
  t(144, 540, ['LAÇO: passa por todos', 'LOOP: runs through all'], { c: COR.seg, b: 1, f: 12.5 }); t(144, 558, ['os cabos entre andares', 'the floor cables'], { c: COR.seg, f: 12.5 });
  tag('en', 430, 632, 'EN'); fio('en', [330, 654], [330, 680]); P.pop(); t(330, 682, ['EN com 4,7 kΩ para 3V3', 'EN with 4.7 kΩ to 3V3'], { c: COR.seg, a: 'middle', f: 12.5 });

  /* direita */
  const drv = (y, n, pinos, extra, op) => { cx(900, y, 190, 128, n, op); for (const [s, id, dy, g] of pinos) { pino(908, y + dy, s); if (g) pino(702, y + dy, 'GPIO' + g, 'end'); } extra.forEach(([id, s, p], i) => { const yy = y + 42 + i * 25; pino(1082, yy, p, 'end'); tag(id, 1090, yy, s); }); };
  const alim = v => [['fonte', '12 V', 'VMOT'], ['gnd', 'GND', 'GND'], [v === '3V3' ? 'v33' : 'v5', v, 'RST SLP M2'], ['en', 'EN', 'EN']];
  drv(90, ['Driver da torre', 'Tower driver'], [['STEP', 0, 42, 19], ['DIR', 0, 67, 18]], alim('3V3'));
  fio('step_t', [710, 132], [900, 132]); fio('dir_t', [710, 157], [900, 157]);
  const Y = [270, 430, 590], G = [[26, 32], [17, 35], [16, 23]];
  Y.forEach((y, i) => drv(y, [`Andar ${i + 1}${i ? ' (opcional)' : ''}`, `Floor ${i + 1}${i ? ' (optional)' : ''}`], [['STEP', 0, 42, G[i][0]], ['HALL', 0, 67, G[i][1]], ['DIR', 0, 92]], alim('5 V'), { d: i > 0 }));
  pino(702, 232, 'GPIO25', 'end');
  fio('dir_b', [710, 232], [850, 232], [850, 682], [900, 682]); for (const y of [362, 522]) { fio('dir_b', [850, y], [900, y]); P.push(`<circle cx="850" cy="${y}" r="4.5" fill="${COR.dir}"/>`); }
  Y.forEach((y, i) => { fio('step_' + (i + 1), [710, y + 42], [900, y + 42]); fio('hall_' + (i + 1), [710, y + 67], [900, y + 67]); P.push(`<rect x="742" y="${y + 58}" width="58" height="18" rx="9" fill="#fff" stroke="${COR.hall}" stroke-width="1.6"/>`); t(771, y + 71, '10 kΩ', { c: COR.hall, a: 'middle', b: 1, f: 11 }); });
  /* motores */
  [['motor_t', 90], ['motor_b', 270], ['motor_b', 430], ['motor_b', 590]].forEach(([id, y]) => { cx(1230, y + 34, 110, 60, 'NEMA17', { f: '#f6f6f3', c: '#555' }); fio(id, [1000, y + 128], [1000, y + 142], [1285, y + 142], [1285, y + 94]); });
  /* sensor da torre */
  cx(230, 745, 200, 126, ['Sensor da torre', 'Tower sensor'], { f: '#fdeef5', c: COR.ir }); fio('ir', [520, 787], [430, 787]); pino(528, 787, 'GPIO36'); pino(422, 787, 'OUT', 'end');
  pino(238, 787, 'GND'); tag('gnd', 230, 787, 'GND', -1); pino(238, 822, 'VCC'); tag('v33', 230, 822, '3V3', -1); t(330, 857, ['Módulo HW-201', 'HW-201 module'][l], { a: 'middle', c: '#555', f: 12.5 });
  /* etiquetas dos frascos */
  cx(900, 762, 190, 150, ['Leitora (opcional)', 'Tag reader (optional)'], { f: '#eef8f3', c: COR.tag, d: 1 });
  [['tag_s', 'S0 S1 S2 S3', '13 14 21 22', 804], ['tag_sig', 'SIG', '34', 834], ['tag_en', 'EN', '4 5 15', 864]].forEach(([id, s, g, y]) => { pino(908, y, s); pino(702, y, 'GPIO ' + g, 'end'); fio(id, [710, y], [900, y]); });
  P.push(`<rect x="742" y="825" width="58" height="18" rx="9" fill="#fff" stroke="${COR.tag}" stroke-width="1.6"/>`); t(771, 838, '10 kΩ', { c: COR.tag, a: 'middle', b: 1, f: 11 });
  t(908, 898, ['CD74HC4067, uma por andar', 'CD74HC4067, one per floor'], { c: '#555', f: 12.5 });
  cx(1230, 762, 110, 80, ['10 leitores', '10 readers'], { f: '#eef8f3', c: COR.tag, d: 1 }); fio('tag_c', [1090, 822], [1230, 822]); pino(1082, 822, 'C0 a C9'.replace(' a ', l ? '–' : ' a '), 'end'); tag('v33', 1090, 864, '3V3'); pino(1082, 864, 'VCC', 'end'); tag('gnd', 1285, 842, 'GND'); P.pop(); fio('gnd', [1285, 842], [1285, 872]); t(1285, 888, 'GND', { a: 'middle', b: 1, f: 12, c: COR.gnd });
  /* luzes da tampa */
  cx(900, 948, 190, 122, ['Fita de LED (opcional)', 'LED strip (optional)'], { f: '#eaf7fa', c: COR.luz, d: 1 });
  fio('luz', [710, 996], [900, 996]); tag('luz', 710, 996, ['GPIO 17, ou 16 com dois andares', 'GPIO 17, or 16 with two floors'][l], -1); pino(908, 996, 'DIN');
  P.push(`<rect x="742" y="987" width="58" height="18" rx="9" fill="#fff" stroke="${COR.luz}" stroke-width="1.6"/>`); t(771, 1000, '330 Ω', { c: COR.luz, a: 'middle', b: 1, f: 11 });
  fio('luz_v', [1090, 996], [1276, 996]); pino(1082, 996, '+', 'end'); tag('v5', 1260, 996, '5 V');
  for (const [x, w, s] of [[1106, 62, '1N4007'], [1178, 72, 'PTC 0,5 A']]) { P.push(`<rect x="${x}" y="987" width="${w}" height="18" rx="9" fill="#fff" stroke="${COR.v5}" stroke-width="1.6"/>`); t(x + w / 2, 1000, l ? s.replace(',', '.') : s, { c: COR.v5, a: 'middle', b: 1, f: 11 }); }
  pino(1082, 1030, '−', 'end'); tag('gnd', 1090, 1030, 'GND'); t(995, 1058, ['20 LEDs, 100 µF entre + e −', '20 LEDs, 100 µF across + and −'], { a: 'middle', c: '#555', f: 12.5 });
  t(426, 1030, ['Sai do soquete de espera, no alto da torre:', 'From the waiting socket, at the top of the tower:'], { c: '#555', f: 12.5 }); t(426, 1048, ['pinos 11 (dados), 7 (5 V) e 6 (GND).', 'pins 11 (data), 7 (5 V) and 6 (GND).'], { c: '#555', f: 12.5 });
  /* plugues */
  P.push('<g transform="translate(0 122)">');
  t(24, 985, ['Plugues da placa principal', 'Plugs on the main board'], { f: 17, b: 1 });
  t(24, 1006, ['Cada andar usa o STEP A e o HALL A e passa B e C uma posição adiante. Por isso todos os andares são iguais.', 'Each floor uses STEP A and HALL A and passes B and C one position along. That is why every floor is the same.'], { c: '#555' });
  let px = 24, py = 1030;
  PLUGUES.forEach(([n, o, v], k) => {
    if (k === 1) { px = 24; py = 1128; }
    const w = v.length * 62; t(px, py + 6, n, { b: 1, f: 14 }); t(px + n.length * 10.5 + 8, py + 6, k > 1 ? '' : o, { c: '#555', f: 12.5 });
    v.forEach((x, i) => { const C = x.startsWith('12') ? COR.v12 : x === 'GND' ? COR.gnd : /^(5 V|3V3)/.test(x) ? COR.v5 : /^(LAÇO|EN$|GPIO27)/.test(x) ? COR.seg : x.startsWith('STEP') ? COR.sinal : x.startsWith('HALL') ? COR.hall : x.startsWith('DIR') ? COR.dir : k === 1 ? COR.tag : k === 2 ? COR.mot : x === 'OUT' ? COR.ir : COR.sinal;
      P.push(`<rect x="${px + i * 62}" y="${py + 16}" width="58" height="44" rx="6" fill="#fff" stroke="${C}" stroke-width="1.8"/>`); t(px + i * 62 + 29, py + 32, String(i + 1), { a: 'middle', f: 10.5, c: '#777' }); t(px + i * 62 + 29, py + 50, l && x === 'LAÇO' ? 'LOOP' : x, { a: 'middle', b: 1, f: 11, c: C }); });
    px += w + 17;
  });
  t(24, 1226, ['10 kΩ: sempre do fio para 3V3. Cada driver leva 100 µF entre VMOT e GND. Sensores hall em 5 V e GND.', '10 kΩ: always from the wire to 3V3. Each driver gets 100 µF between VMOT and GND. Hall sensors on 5 V and GND.'], { c: '#333' });
  t(24, 1248, ['Ainda não foi montado nem testado. Peça para alguém que entende de eletrônica conferir antes de ligar.', 'Not built or tested yet. Ask someone who knows electronics to check it before you power it.'], { c: COR.seg, b: 1 });
  P.push('</g>');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1420 1392" font-family="Segoe UI,Arial,sans-serif"><rect width="1420" height="1392" fill="#fff"/>${P.join('\n')}</svg>`;
}
if (typeof module !== 'undefined') {
  const fs = require('fs'), path = require('path');
  fs.writeFileSync(path.join(__dirname, 'ligacoes.svg'), esquema(0) + '\n'); fs.writeFileSync(path.join(__dirname, 'wiring.svg'), esquema(1) + '\n');
}
