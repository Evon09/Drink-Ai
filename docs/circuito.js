/* Esquema das ligações do DrinkAi. Usado pela página do circuito e para gerar ligacoes.svg e wiring.svg:
   node docs/circuito.js   (grava os dois arquivos)
   Cada texto é [português, inglês]. */
const COR = { sinal: '#1f6fae', hall: '#7a4fb5', dir: '#0f8a7a', seg: '#c2452d', v12: '#b8860b', v5: '#d0603a', gnd: '#4a4a4a', mot: '#4d8a1f' };

const FIOS = [
  { id: 'fonte', cor: 'v12', nome: ['12 V da fonte', '12 V from the supply'], de: ['Fonte 12 V 5 A', '12 V 5 A supply'], para: ['VMOT de todos os drivers e entrada do conversor', 'VMOT on every driver and the converter input'], nota: ['Um capacitor de 100 µF, 35 V, entre VMOT e GND, colado em cada driver. Sem ele o driver pode queimar ao ligar.', 'A 100 µF, 35 V capacitor between VMOT and GND, right next to each driver. Without it the driver can burn out at power-up.'] },
  { id: 'v5', cor: 'v5', nome: ['5 V', '5 V'], de: ['Conversor 12 V para 5 V', '12 V to 5 V converter'], para: ['VIN do ESP32, sensores hall e RST, SLP e M2 dos drivers dos andares', 'ESP32 VIN, hall sensors, and RST, SLP and M2 on the floor drivers'], nota: ['Ajuste o conversor para 5,0 V com o multímetro antes de ligar o ESP32. Não ligue o USB e a fonte ao mesmo tempo.', 'Set the converter to 5.0 V with a multimeter before connecting the ESP32. Do not plug in USB and the supply at the same time.'] },
  { id: 'gnd', cor: 'gnd', nome: ['GND, o negativo comum', 'GND, the common negative'], de: ['Fonte', 'Supply'], para: ['ESP32, conversor, todos os drivers, sensores e chave de zero', 'ESP32, converter, every driver, sensors and home switch'], nota: ['Una todos os GND. Se um ficar solto, os sinais de STEP não funcionam direito.', 'Join every GND. If one is loose, the STEP signals will not work properly.'] },
  { id: 'step_t', cor: 'sinal', gpio: 19, nome: ['STEP da torre', 'Tower STEP'], de: ['GPIO 19', 'GPIO 19'], para: ['STEP do driver da torre', 'STEP on the tower driver'], nota: ['Cada pulso é 1/16 de passo. De uma bomba para a vizinha são 1600 pulsos.', 'Each pulse is 1/16 of a step. Going from one pump to the next takes 1600 pulses.'] },
  { id: 'dir_t', cor: 'dir', gpio: 18, nome: ['DIR da torre', 'Tower DIR'], de: ['GPIO 18', 'GPIO 18'], para: ['DIR do driver da torre', 'DIR on the tower driver'], nota: ['Escolhe para que lado a torre gira. Se girar ao contrário, mude TORRE_INVERTE em ajustes.h.', 'Sets which way the tower turns. If it is reversed, change TORRE_INVERTE in ajustes.h.'] },
  { id: 'motor_t', cor: 'mot', nome: ['Motor da torre', 'Tower motor'], de: ['Driver da torre', 'Tower driver'], para: ['NEMA17, quatro fios', 'NEMA17, four wires'], nota: ['Um par de fios por bobina: A1 e A2, B1 e B2. Nunca solte o motor com o driver ligado.', 'One pair of wires per coil: A1 and A2, B1 and B2. Never unplug the motor while the driver is powered.'] },
  { id: 'dir_b', cor: 'dir', gpio: 25, nome: ['DIR das bombas', 'Pump DIR'], de: ['GPIO 25', 'GPIO 25'], para: ['DIR do driver de cada andar', 'DIR on every floor driver'], nota: ['Um fio só para todos os andares: as bombas giram sempre para o mesmo lado.', 'One wire for every floor: the pumps always turn the same way.'] },
  { id: 'step_1', cor: 'sinal', gpio: 26, nome: ['STEP da bomba, andar 1', 'Pump STEP, floor 1'], de: ['GPIO 26', 'GPIO 26'], para: ['STEP do driver do andar 1', 'STEP on the floor 1 driver'], nota: ['Uma volta da bomba são 3200 pulsos, perto de 0,25 ml. Meça na sua.', 'One pump turn is 3200 pulses, about 0.25 ml. Measure yours.'] },
  { id: 'hall_1', cor: 'hall', gpio: 32, nome: ['Sensor hall, andar 1', 'Hall sensor, floor 1'], de: ['Sensor A3144 do andar 1', 'A3144 sensor on floor 1'], para: ['GPIO 32, com 10 kΩ para 3V3', 'GPIO 32, with 10 kΩ to 3V3'], nota: ['Mostra se a lâmina está alinhada com a fenda. O resistor vai em 3V3, nunca em 5 V.', 'Tells whether the blade lines up with the slot. The resistor goes to 3V3, never to 5 V.'] },
  { id: 'step_2', cor: 'sinal', gpio: 17, nome: ['STEP da bomba, andar 2', 'Pump STEP, floor 2'], de: ['GPIO 17', 'GPIO 17'], para: ['STEP do driver do andar 2', 'STEP on the floor 2 driver'], nota: ['Só existe com o segundo andar. Em placas ESP32-WROVER os GPIO 16 e 17 já estão ocupados: use uma WROOM.', 'Only with the second floor. On ESP32-WROVER boards GPIO 16 and 17 are already taken: use a WROOM.'] },
  { id: 'hall_2', cor: 'hall', gpio: 35, nome: ['Sensor hall, andar 2', 'Hall sensor, floor 2'], de: ['Sensor A3144 do andar 2', 'A3144 sensor on floor 2'], para: ['GPIO 35, com 10 kΩ para 3V3', 'GPIO 35, with 10 kΩ to 3V3'], nota: ['O GPIO 35 só lê e não tem resistor interno: o de 10 kΩ é obrigatório.', 'GPIO 35 is input only and has no internal resistor: the 10 kΩ one is required.'] },
  { id: 'step_3', cor: 'sinal', gpio: 16, nome: ['STEP da bomba, andar 3', 'Pump STEP, floor 3'], de: ['GPIO 16', 'GPIO 16'], para: ['STEP do driver do andar 3', 'STEP on the floor 3 driver'], nota: ['Três andares é o limite do conector, da fonte e do equilíbrio da máquina.', 'Three floors is the limit for the connector, the supply and the balance of the machine.'] },
  { id: 'hall_3', cor: 'hall', gpio: 34, nome: ['Sensor hall, andar 3', 'Hall sensor, floor 3'], de: ['Sensor A3144 do andar 3', 'A3144 sensor on floor 3'], para: ['GPIO 34, com 10 kΩ para 3V3', 'GPIO 34, with 10 kΩ to 3V3'], nota: ['Igual ao GPIO 35: só lê, e precisa do resistor de 10 kΩ.', 'Same as GPIO 35: input only, and it needs the 10 kΩ resistor.'] },
  { id: 'zero', cor: 'sinal', gpio: 33, nome: ['Chave de zero da torre', 'Tower home switch'], de: ['GPIO 33', 'GPIO 33'], para: ['Microchave, C e NO, e dela ao GND', 'Microswitch, C and NO, then GND'], nota: ['Fecha quando a torre chega ao começo do curso. Usa o resistor interno do ESP32.', 'Closes when the tower reaches the start of its travel. It uses the ESP32 internal resistor.'] },
  { id: 'laco', cor: 'seg', gpio: 27, nome: ['Laço das tampas', 'Lid loop'], de: ['GPIO 27', 'GPIO 27'], para: ['Chave da casca, conectores entre andares, chave do topo', 'Shell switch, connectors between floors, top switch'], nota: ['O ESP32 puxa este fio para 0 V, e ele só chega ao EN se tudo estiver fechado. É uma ajuda, não substitui tirar da tomada.', 'The ESP32 pulls this wire to 0 V, and it only reaches EN when everything is closed. It is a help, not a replacement for unplugging.'] },
  { id: 'en', cor: 'seg', nome: ['EN de todos os drivers', 'EN on every driver'], de: ['Fim do laço, na chave do topo', 'End of the loop, at the top switch'], para: ['EN de todos os drivers, com 4,7 kΩ para 3V3', 'EN on every driver, with 4.7 kΩ to 3V3'], nota: ['Em 3V3 os motores ficam soltos. Em 0 V eles funcionam. O resistor garante que a máquina comece desligada.', 'At 3V3 the motors are off. At 0 V they run. The resistor makes the machine start switched off.'] },
  { id: 'v33', cor: 'v5', nome: ['3V3 do driver da torre', '3V3 for the tower driver'], de: ['3V3 do ESP32', 'ESP32 3V3'], para: ['RST, SLP e M2 do driver da torre', 'RST, SLP and M2 on the tower driver'], nota: ['RST e SLP acordam o driver. M2 sozinho em nível alto dá 1/16 de passo.', 'RST and SLP wake the driver up. M2 alone at a high level gives 1/16 steps.'] },
  { id: 'motor_b', cor: 'mot', nome: ['Motor das bombas', 'Pump motor'], de: ['Driver do andar', 'Floor driver'], para: ['NEMA17 do andar, quatro fios', 'Floor NEMA17, four wires'], nota: ['O driver viaja junto com a torre, então estes fios não torcem.', 'The driver rides on the tower, so these wires do not twist.'] }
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
  cx(520, 90, 190, 640, 'ESP32 DevKit (WROOM)', { f: '#eef6e3', c: '#3f6d14' });
  /* esquerda */
  cx(30, 110, 170, 90, ['Fonte 12 V 5 A', '12 V 5 A supply']); pino(190, 150, '+', 'end'); pino(190, 180, '−', 'end');
  tag('gnd', 200, 180, 'GND'); fio('fonte', [200, 150], [290, 150]);
  cx(290, 110, 150, 90, ['Conversor 5 V', '5 V converter']); pino(298, 150, 'IN', 'start'); pino(432, 150, 'OUT', 'end'); tag('gnd', 440, 180, 'GND');
  fio('v5', [440, 150], [520, 150]); pino(528, 150, 'VIN'); t(480, 142, '5 V', { c: COR.v5, a: 'middle', b: 1, f: 12 }); t(245, 142, '12 V', { c: COR.v12, a: 'middle', b: 1, f: 12 });
  tag('gnd', 520, 250, 'GND', -1); pino(528, 250, 'GND');
  tag('v33', 520, 290, '3V3', -1); pino(528, 290, '3V3');
  cx(230, 330, 200, 64, ['Chave de zero', 'Home switch']); fio('zero', [520, 372], [430, 372]); pino(528, 372, 'GPIO33'); pino(422, 372, 'NO', 'end'); pino(238, 372, 'C'); tag('gnd', 230, 372, 'GND', -1);
  cx(230, 440, 200, 64, ['Chave da casca', 'Shell switch'], { f: '#fdf0ec', c: '#c2452d' }); fio('laco', [520, 482], [430, 482]); pino(528, 482, 'GPIO27'); pino(422, 482, 'C', 'end'); pino(238, 482, 'NO');
  cx(230, 590, 200, 64, ['Chave do topo', 'Top switch'], { f: '#fdf0ec', c: '#c2452d' }); fio('laco', [230, 482], [130, 482], [130, 632], [230, 632]); pino(238, 632, 'C'); pino(422, 632, 'NO', 'end');
  t(144, 540, ['LAÇO: passa por todos', 'LOOP: runs through all'], { c: COR.seg, b: 1, f: 12.5 }); t(144, 558, ['os conectores entre andares', 'the floor connectors'], { c: COR.seg, f: 12.5 });
  tag('en', 430, 632, 'EN'); fio('en', [330, 654], [330, 680]); P.pop(); t(330, 682, ['EN com 4,7 kΩ para 3V3', 'EN with 4.7 kΩ to 3V3'], { c: COR.seg, a: 'middle', f: 12.5 });

  /* direita */
  const drv = (y, n, pinos, extra, op) => { cx(900, y, 190, 128, n, op); for (const [s, id, dy, g] of pinos) { pino(908, y + dy, s); if (g) pino(702, y + dy, 'GPIO' + g, 'end'); } extra.forEach(([id, s, p], i) => { const yy = y + 42 + i * 25; pino(1082, yy, p, 'end'); tag(id, 1090, yy, s); }); };
  const alim = v => [['fonte', '12 V', 'VMOT'], ['gnd', 'GND', 'GND'], [v === '3V3' ? 'v33' : 'v5', v, 'RST SLP M2'], ['en', 'EN', 'EN']];
  drv(90, ['Driver da torre', 'Tower driver'], [['STEP', 0, 42, 19], ['DIR', 0, 67, 18]], alim('3V3'));
  fio('step_t', [710, 132], [900, 132]); fio('dir_t', [710, 157], [900, 157]);
  const Y = [270, 430, 590], G = [[26, 32], [17, 35], [16, 34]];
  Y.forEach((y, i) => drv(y, [`Andar ${i + 1}${i ? ' (opcional)' : ''}`, `Floor ${i + 1}${i ? ' (optional)' : ''}`], [['STEP', 0, 42, G[i][0]], ['HALL', 0, 67, G[i][1]], ['DIR', 0, 92]], alim('5 V'), { d: i > 0 }));
  pino(702, 232, 'GPIO25', 'end');
  fio('dir_b', [710, 232], [850, 232], [850, 682], [900, 682]); for (const y of [362, 522]) { fio('dir_b', [850, y], [900, y]); P.push(`<circle cx="850" cy="${y}" r="4.5" fill="${COR.dir}"/>`); }
  Y.forEach((y, i) => { fio('step_' + (i + 1), [710, y + 42], [900, y + 42]); fio('hall_' + (i + 1), [710, y + 67], [900, y + 67]); P.push(`<rect x="742" y="${y + 58}" width="58" height="18" rx="9" fill="#fff" stroke="${COR.hall}" stroke-width="1.6"/>`); t(771, y + 71, '10 kΩ', { c: COR.hall, a: 'middle', b: 1, f: 11 }); });
  /* motores */
  [['motor_t', 90], ['motor_b', 270], ['motor_b', 430], ['motor_b', 590]].forEach(([id, y]) => { cx(1230, y + 34, 110, 60, 'NEMA17', { f: '#f6f6f3', c: '#555' }); fio(id, [1000, y + 128], [1000, y + 142], [1285, y + 142], [1285, y + 94]); });
  t(24, 766, ['10 kΩ: do HALL para 3V3. Cada driver leva 100 µF entre VMOT e GND. Sensores hall em 5 V e GND.', '10 kΩ: from HALL to 3V3. Each driver gets 100 µF between VMOT and GND. Hall sensors on 5 V and GND.'], { c: '#333' });
  t(24, 788, ['Ainda não foi montado nem testado. Peça para alguém que entende de eletrônica conferir antes de ligar.', 'Not built or tested yet. Ask someone who knows electronics to check it before you power it.'], { c: COR.seg, b: 1 });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1370 810" font-family="Segoe UI,Arial,sans-serif"><rect width="1370" height="810" fill="#fff"/>${P.join('\n')}</svg>`;
}
if (typeof module !== 'undefined') {
  const fs = require('fs'), path = require('path');
  fs.writeFileSync(path.join(__dirname, 'ligacoes.svg'), esquema(0) + '\n'); fs.writeFileSync(path.join(__dirname, 'wiring.svg'), esquema(1) + '\n');
}
