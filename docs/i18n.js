/* Languages of the DrinkAi site. English by default, Portuguese when the browser is in Portuguese.
   PARES holds [Portuguese, English]. Pages written in either language are translated when they load
   and whenever a script changes them. tr('texto') does the same for text drawn on a canvas. */
(() => {
const PARES = [
['Páginas do DrinkAi', 'DrinkAi pages'],
['Modelo 3D', '3D model'],
['Circuito', 'Circuit'],
['Versões', 'Versions'],
['Aplicativo', 'App'],
['Três telas do aplicativo do celular', 'Three screens of the phone app'],
['Peça qualquer sabor, misture à mão ou deixe sortear. Toque no protótipo.', 'Ask for any flavor, mix by hand or let it draw. Tap through the prototype.'],
['Experimentar o aplicativo', 'Try the app'],
['DrinkAi: aplicativo', 'DrinkAi: app'],
['Toque no telefone como se fosse o seu. Ou pule direto para uma tela:', 'Tap the phone as if it were yours. Or jump straight to a screen:'],
['É um protótipo: nenhuma máquina está ligada, e os frascos são de exemplo. Aqui os pedidos são respondidos por regras simples, sem IA. No preparo, a torre perde passo de propósito uma vez, para mostrar o que o sensor faz.', 'It is a prototype: no machine is connected, and the bottles are examples. Requests here are answered by simple rules, without AI. While pouring, the tower loses steps once on purpose, to show what the sensor does.'],
['Fuso e carrinho', 'Leadscrew and carriage'],
['Casca branca', 'White shell'],
['Jardim zen', 'Zen garden'],
['Riacho', 'Stream'],
['Pedras independentes', 'Independent stones'],
['Jardim com fuso', 'Garden with a leadscrew'],
['Jardim em andares', 'Stacked garden'],

/* materials */
['Materiais', 'Materials'],
['DrinkAi: materiais', 'DrinkAi: materials'],
['Quanto comprar e imprimir para a sua máquina. Escolha os andares e toque num frasco para tirar ou pôr um sabor.', 'What to buy and print for your machine. Pick the floors and tap a bottle to remove or add a flavor.'],
['Quantos andares', 'How many floors'],
['Mangueira', 'Tube'],
['O número dentro do frasco é o corte daquele sabor, em centímetros, já com cerca de 20% de sobra. É um pedaço só, sem emenda, do fundo do frasco até o bico. Os sabores do fundo gastam mais, porque dão a volta por baixo das bombas.', 'The number inside each bottle is the cut for that flavor, in centimeters, with about 20% to spare. It is a single piece with no joints, from the bottom of the bottle to the spout. The flavors at the back take more, because their tube goes around under the pumps.'],
['Compre silicone próprio para alimentos, com 2 mm por dentro e 4 mm por fora. Na hora de montar, deixe 35 cm entre o frasco e a bomba.', 'Buy food-grade silicone, 2 mm inside and 4 mm outside. When you build it, leave 35 cm between the bottle and the pump.'],
['As medidas saíram do modelo 3D. Ele desenha o andar 1 inteiro e as bombas 1, 2, 9 e 10 do andar 2. As outras são por comparação.', 'The lengths come from the 3D model. It draws all of floor 1 and pumps 1, 2, 9 and 10 of floor 2. The others are by comparison.'],
['Lista de compras', 'Shopping list'],
['Marque o que você já tem, e ele sai do total. Os preços são estimativas, ninguém conferiu loja por loja.', 'Tick what you already have and it leaves the total. The prices are estimates, not checked shop by shop.'],
['Com etiquetas nos frascos', 'With bottle tags'],
['Copiar a lista', 'Copy the list'],
['Tenho', 'Have'],
['Material', 'Material'],
['Quantidade', 'Quantity'],
['€ aprox.', 'Approx. €'],
['Falta comprar', 'Still to buy'],
['Filamento por cor', 'Filament by color'],
['PETG, em gramas já impressos. Conte mais 10% para as perdas.', 'PETG, in printed grams. Add 10% for waste.'],
['Um sabor a mais', 'One more flavor'],
['Cada sabor que você junta a um andar pede:', 'Each flavor you add to a floor takes:'],
['Meça antes de comprar', 'Measure before you buy'],
['Motor: corpo de até 43 mm e eixo de 22 mm.', 'Motor: body up to 43 mm and a 22 mm shaft.'],
['Frasco: até 62 mm de diâmetro e 128 mm de altura com a tampa. Com etiqueta, até 123 mm.', 'Bottle: up to 62 mm in diameter and 128 mm tall with its cap. With a tag, up to 123 mm.'],
['Copo: até 85 mm de diâmetro e 135 mm de altura.', 'Glass: up to 85 mm in diameter and 135 mm tall.'],
['Impressora: mesa de 220 × 220 mm.', 'Printer: 220 × 220 mm bed.'],
['Ferramentas: ferro de solda, multímetro, alicate de crimpar JST, chaves Allen de 1,5, 2 e 2,5 mm, paquímetro e balança de cozinha.', 'Tools: soldering iron, multimeter, JST crimping pliers, 1.5, 2 and 2.5 mm hex keys, calipers and a kitchen scale.'],
['Quanta mangueira cada sabor pede, o que comprar e quanto imprimir.', 'How much tube each flavor needs, what to buy and how much to print.'],
['Os pinos, as medidas e os cuidados.', 'The pins, the measurements and what to watch out for.'],

/* home (index.html is written in English) */
['DrinkAi, um jardim que dá sabor à água com gás', 'DrinkAi, a garden that flavors sparkling water'],
['Um pequeno jardim que dá sabor à água com gás. Cada frasco tem a sua bomba impressa, e um motor por andar move todas elas.', 'A small garden that flavors sparkling water. Each bottle has its own printed pump, and one motor per floor drives all of them.'],
['Ver em 3D ou VR', 'See it in 3D or VR'],
['Ver o circuito', 'See the circuit'],
['Um motor, dez bombas', 'One motor, ten pumps'],
['Em vez de um motor para cada essência, uma torre no meio gira e aponta para a bomba escolhida.', 'Instead of one motor for each flavor, a tower in the middle turns and points at the pump you want.'],
['A torre escolhe', 'The tower picks'],
['Ela gira até a lâmina alinhar com a fenda de uma bomba.', 'It turns until its blade lines up with the slot of one pump.'],
['A bomba dosa', 'The pump doses'],
['Os roletes apertam um tubo de silicone, então a essência só encosta no tubo. Os passos do motor dizem quantos ml saem.', 'Rollers squeeze a silicone tube, so the flavor only touches the tube. The motor steps set how many ml come out.'],
['Os andares empilham', 'The floors stack'],
['Ver o segundo andar chegar', 'Watch the second floor arrive'],
['Quer mais essências? Imprima outro andar. Todos usam as mesmas peças.', 'Need more flavors? Print another floor. All the floors use the same parts.'],
['Veja por dentro, separe as peças ou veja em tamanho real em VR.', 'Look inside, pull the parts apart, or see it at real size in VR.'],
['Clique num fio para ver aonde ele vai e para que serve.', 'Click a wire to see where it goes and what it is for.'],
['Todos os desenhos, do primeiro ao atual, também em 3D.', 'Every design, from the first to the current one, also in 3D.'],
['Monte a sua', 'Build your own'],
['Peças e ligações', 'Parts and wiring'],
['Passo a passo', 'Step by step'],
['Da primeira bomba ao segundo andar.', 'From the first pump to the second floor.'],
['Códigos de teste', 'Test sketches'],
['Um para cada etapa, do ESP32 sozinho à máquina completa.', 'One for each step, from the bare ESP32 to the complete machine.'],
['Arquivos para imprimir', 'Print files'],
['Mesas prontas para a Ender 3 e peças soltas.', 'Ready-made plates for the Ender 3 and single parts.'],
['Projeto em andamento.', 'Work in progress.'],
['Este desenho ainda não foi impresso nem montado, e a maioria dos códigos de teste não rodou numa placa de verdade.', 'This design has not been printed or built yet, and most of the test sketches have not run on a real board.'],
['Por dentro da máquina: dez bombas em volta de uma torre', 'Inside of the machine: ten pumps around a tower'],
['Bomba peristáltica impressa, desmontada', 'Printed peristaltic pump, taken apart'],
['Andar de cima sendo levantado do de baixo', 'Upper floor being lifted off the lower one'],
['A máquina de dois andares com os frascos', 'The two-floor machine with its bottles'],
['Esquema das ligações da máquina', 'Wiring diagram of the machine'],
['Versão antiga, em forma de riacho', 'Older version, shaped like a stream'],

/* 3D model page */
['DrinkAi em 3D', 'DrinkAi in 3D'],
['Versão', 'Version'],
['No óculos VR', 'In a VR headset'],
['Entrar em VR', 'Enter VR'],
['Pôr na minha sala', 'Place in my room'],
['Abra esta página no navegador do óculos para ver a máquina em tamanho real e desmontar com as mãos.', 'Open this page in your headset’s browser to see the machine at real size and take it apart by hand.'],
['A máquina aparece em tamanho real. Pegue com uma mão e puxe com as duas para separar as peças.', 'The machine appears at real size. Grab it with one hand, or pull with both to take it apart.'],
['Não consegui abrir o modo VR. Veja se o óculos está ligado e tente de novo.', 'VR could not start. Check that the headset is on and try again.'],
['Ver de', 'View from'],
['Frente', 'Front'],
['Costas', 'Back'],
['Cima', 'Top'],
['Baixo', 'Bottom'],
['Mostrar', 'Show'],
['Frascos', 'Bottles'],
['Parafusos', 'Screws'],
['Tubos e fios', 'Tubes and wires'],
['Tubos', 'Tubes'],
['Andares', 'Floors'],
['Só um andar', 'One floor only'],
['Pôr o segundo andar', 'Add the second floor'],
['Veja a tampa subir, o andar novo descer e os tubos entrarem.', 'Watch the lid rise, the new floor come down and the tubes go in.'],
['Tubos do primeiro andar', 'First floor tubes'],
['Tubos do segundo andar', 'Second floor tubes'],
['Chicote do primeiro andar', 'First floor wiring harness'],
['Chicote do segundo andar', 'Second floor wiring harness'],
['Tubo dentro da bomba', 'Tube inside the pump'],
['Por dentro', 'Inside'],
['Separar as peças', 'Pull the parts apart'],
['Arraste para girar, use a roda ou dois dedos para chegar perto.', 'Drag to rotate, use the wheel or two fingers to zoom.'],
['Arquivos para imprimir desta versão', 'Print files for this version'],
['Clique numa peça para ver o nome', 'Click a part to see its name'],
['Esconder', 'Hide'],
['Mostrar tudo', 'Show all'],

/* VR panel */
['Tamanho real', 'Real size'],
['Pegue uma peça, ou o vazio para mover tudo', 'Grab a part, or empty space to move it all'],
['Pegue a máquina com uma mão', 'Grab the machine with one hand'],
['Puxar com as duas mãos:', 'Pulling with both hands:'],
['Separar peças', 'Pull apart'],
['Mudar tamanho', 'Resize'],
['Juntar tudo', 'Reassemble'],
['Trazer aqui', 'Bring here'],
['Medidas', 'Dimensions'],
['Sair', 'Exit'],

/* circuit page (the wires carry both languages in circuito.js) */
['DrinkAi: circuito', 'DrinkAi: circuit'],
['Clique num fio, no desenho ou na lista, para ver de onde vem, para onde vai e o cuidado que ele pede. Ainda não foi montado nem testado.', 'Click a wire, in the drawing or in the list, to see where it comes from, where it goes and what to watch out for. Not built or tested yet.'],
['Todos os fios', 'Every wire'],

/* versions page */
['DrinkAi: todas as versões', 'DrinkAi: every version'],
['Cada pasta tem os arquivos de impressão e o modelo 3D daquela época. Nenhuma foi montada ainda.', 'Each folder has the print files and the 3D model from that time. None has been built yet.'],
['Girar em 3D', 'Spin in 3D'],
['O primeiro desenho: um fuso leva um motor de bomba em bomba, com engrenagens que se encontram de lado. A montagem em 3D foi refeita a partir das seis peças.', 'The first design: a leadscrew carries a motor from pump to pump, with gears that meet from the side. The 3D assembly was rebuilt from its six parts.'],
['Não imprima para usar: as engrenagens batem dente com dente ao encaixar.', 'Do not print it to use: the gears hit tooth against tooth when they engage.'],
['O fuso continua, mas dentro de uma casca, com 10 bombas dos dois lados e uma lâmina no lugar das engrenagens.', 'The leadscrew stays, but inside a shell, with 10 pumps on both sides and a blade instead of gears.'],
['Sem fuso: uma torre gira no meio de 10 bombas. Bem menos peças compradas. É a mais simples de montar.', 'No leadscrew: a tower turns between 10 pumps. Far fewer parts to buy. It is the simplest one to build.'],
['Módulos em linha, com 4 bombas cada. Cresce para o lado, sempre com dois motores.', 'Modules in a line, with 4 pumps each. It grows sideways, always with two motors.'],
['Cada essência é uma pedra com o seu motorzinho. É a mais fácil de aumentar, e a que usa mais motores.', 'Each flavor is a stone with its own small motor. It is the easiest to expand, and the one with the most motors.'],
['Dois motores fixos para qualquer número de andares: o fuso sobe uma engrenagem até a bomba certa.', 'Two fixed motors for any number of floors: the leadscrew lifts a gear up to the right pump.'],
['A atual: andares iguais que empilham, com 1 a 10 bombas cada. Um motor por andar e um para girar as torres.', 'The current one: identical floors that stack, with 1 to 10 pumps each. One motor per floor and one to turn the towers.'],

/* part names in the models */
['Acoplador com fenda', 'Slotted coupler'],
['Acoplamento impresso', 'Printed coupling'],
['Anel de trava do fuso', 'Screw locking ring'],
['Anel do fuso', 'Screw ring'],
['Apoio do fim do fuso', 'Screw end support'],
['Bambu com bico', 'Bamboo with spout'],
['Bambu que esconde o fuso', 'Bamboo that hides the screw'],
['Bandeja de 6 frascos', 'Tray for 6 bottles'],
['Bandeja do copo', 'Cup tray'],
['Base com motores', 'Base with motors'],
['Base da eletrônica', 'Electronics base'],
['Base da ponta', 'End base'],
['Base das bombas', 'Pump base'],
['Base do motor do fuso', 'Screw motor base'],
['Base seixo', 'Pebble base'],
['Bico de 12 tubos', '12-tube spout'],
['Bico de bambu', 'Bamboo spout'],
['Bomba peristáltica', 'Peristaltic pump'],
['Broto do bambu', 'Bamboo shoot'],
['Bucha do andar de baixo', 'Lower floor bushing'],
['Cabeceira da ponta', 'End plate'],
['Cabeceira do motor', 'Motor end plate'],
['Calço do driver', 'Driver spacer'],
['Capa da eletrônica', 'Electronics cover'],
['Capa da ponta', 'End cover'],
['Carrinho', 'Carriage'],
['Casca com tampa', 'Shell with lid'],
['Casca de um andar', 'One-floor shell'],
['Casca do andar', 'Floor shell'],
['Casca seixo', 'Pebble shell'],
['Coluna do bico', 'Spout column'],
['Conector de 10 vias', '10-way connector'],
['Corpo da bomba', 'Pump body'],
['Driver da bomba, na torre', 'Pump driver, on the tower'],
['Eixo com garra', 'Shaft with claw'],
['Fios das etiquetas, primeiro andar', 'Tag wires, first floor'],
['Fios das etiquetas, segundo andar', 'Tag wires, second floor'],
['Sensor infravermelho', 'Infrared sensor'],
['Plaquinha leitora', 'Tag reader board'],
['Leitor do frasco', 'Bottle reader'],
['Etiqueta do frasco', 'Bottle tag'],
['Eixo com lâmina', 'Shaft with blade'],
['Eixo de um andar', 'One-floor shaft'],
['Eixo do motor', 'Motor shaft'],
['Eixo do motorzinho', 'Small motor shaft'],
['Elo entre pedras', 'Link between stones'],
['Engrenagem da bomba', 'Pump gear'],
['Engrenagem do carrinho', 'Carriage gear'],
['Engrenagem do eixo', 'Shaft gear'],
['Engrenagem do motor', 'Motor gear'],
['Engrenagem do motor do fuso', 'Screw motor gear'],
['Engrenagem que sobe', 'Lifting gear'],
['Foz do riacho', 'Stream mouth'],
['Frasco de essência 250 ml', '250 ml flavor bottle'],
['Fuso T8', 'T8 leadscrew'],
['Garfo do elevador', 'Lift fork'],
['Gomo de bambu', 'Bamboo segment'],
['Lago com ondas', 'Pond with ripples'],
['Laguinho da pedra-mãe', 'Main stone pond'],
['Laguinho do copo', 'Cup pond'],
['Lâmina com engrenagem', 'Blade with gear'],
['Lâmina do motor', 'Motor blade'],
['Margem dos frascos', 'Bottle bank'],
['Mesa da torre', 'Tower table'],
['Mesa dos dois motores', 'Two-motor table'],
['Microchave', 'Microswitch'],
['Motor NEMA 17', 'NEMA 17 motor'],
['Motor NEMA 17 do carrinho', 'Carriage NEMA 17 motor'],
['Motor NEMA 17 do fuso', 'Screw NEMA 17 motor'],
['Motorzinho N20 com redução', 'N20 gear motor'],
['Módulo de base', 'Base module'],
['Módulo de parede', 'Wall module'],
['Módulo do riacho', 'Stream module'],
['Nascente (eletrônica)', 'Spring (electronics)'],
['Parafuso M3', 'M3 screw'],
['Parafuso M3 escareado', 'M3 countersunk screw'],
['Pedra com bomba', 'Stone with pump'],
['Pedra do jardim', 'Garden stone'],
['Pedra, parte da bomba', 'Stone, pump half'],
['Pedra, parte de baixo', 'Stone, lower half'],
['Pedra-mãe', 'Main stone'],
['Pescoço da torre', 'Tower neck'],
['Pinhão da torre', 'Tower pinion'],
['Pinhão das bombas', 'Pump pinion'],
['Pinhão das lâminas', 'Blade pinion'],
['Pinhão do carrinho', 'Carriage pinion'],
['Pinhão do fuso', 'Screw pinion'],
['Pino-guia', 'Guide pin'],
['Pires de musgo', 'Moss saucer'],
['Piso do andar em escada', 'Stepped floor plate'],
['Placa ESP32', 'ESP32 board'],
['Placa ESP32 + 2 DRV8825', 'ESP32 board + 2 DRV8825'],
['Placa ESP32 + driver da torre', 'ESP32 board + tower driver'],
['Plaquinha do motor', 'Motor board'],
['Ponta do eixo', 'Shaft tip'],
['Ponteira de 10 tubos', '10-tube nozzle'],
['Ponteira de 20 tubos', '20-tube nozzle'],
['Ponteira de 24 tubos', '24-tube nozzle'],
['Ponteira de 32 tubos', '32-tube nozzle'],
['Porca M3', 'M3 nut'],
['Porca T8 de bronze', 'Bronze T8 nut'],
['Poste de bambu', 'Bamboo post'],
['Pé de borracha', 'Rubber foot'],
['Pé do eixo', 'Shaft foot'],
['Rolamento 608', '608 bearing'],
['Rolete', 'Roller'],
['Rotor', 'Rotor'],
['Segunda lâmina', 'Second blade'],
['Sensor hall', 'Hall sensor'],
['Suporte da chave da tampa', 'Lid switch holder'],
['Suporte da chave do topo', 'Top switch holder'],
['Suporte do motor do fuso', 'Screw motor holder'],
['Tampa cega de vaga', 'Blank slot cover'],
['Tampa correnteza', 'Current lid'],
['Tampa da bomba', 'Pump cover'],
['Tampa da foz', 'Mouth lid'],
['Tampa da nascente', 'Spring lid'],
['Tampa do corredor', 'Corridor lid'],
['Tampa do frasco', 'Bottle cap'],
['Tampa do rotor', 'Rotor cover'],
['Torre giratória', 'Turning tower'],
['Trava da torre', 'Tower lock'],
['Trilho central', 'Center rail'],
['Trilho com cremalheira', 'Rack rail'],
['Vitória-régia dos frascos', 'Bottle lily pad'],
['Ímã 5x2 mm', '5x2 mm magnet'],
];
/* Frases que mudam no meio */
const REGRAS = [
  [/^(\d+)\. (.+) \(atual\)$/, (_, n, t) => `${n}. ${tr(t)} (current)`], [/^(\d+)\. (.+)$/, (_, n, t) => `${n}. ${tr(t)}`],
  [/^Peças escondidas: (\d+)$/, 'Hidden parts: $1'], [/^Foto da versão (\d+)$/, 'Picture of version $1'],
  [/^Modelo 3D do DrinkAi, versão (\d+)\. Arraste para girar\.$/, '3D model of the DrinkAi, version $1. Drag to rotate.'], [/^(\d+),(\d+) cm$/, '$1.$2 cm']
];

const origem = document.documentElement.lang.startsWith('pt') ? 'pt' : 'en', guarda = { get() { try { return localStorage.getItem('drinkai.lang'); } catch { return null; } }, set(v) { try { localStorage.setItem('drinkai.lang', v); } catch { /* sem armazenamento */ } } };
const url = new URL(location.href), pedida = url.searchParams.get('lang'), ok = l => l === 'pt' || l === 'en';
if (ok(pedida)) guarda.set(pedida);
const lingua = ok(pedida) ? pedida : ok(guarda.get()) ? guarda.get() : /^pt/i.test(navigator.language) ? 'pt' : 'en';
const paraEn = new Map(PARES), paraPt = new Map(PARES.map(([a, b]) => [b, a]));
const limpa = s => s.replace(/\s+/g, ' ').trim();
function tr(s) {
  if (lingua !== 'en' || typeof s !== 'string') return s;
  const k = limpa(s), r = paraEn.get(k); if (r !== undefined) return r;
  if (!/[a-z]/i.test(k)) return s;
  let t = k; for (const [re, por] of REGRAS) { const n = t.replace(re, por); if (n !== t && re.source[0] === '^') return n; t = n; }
  return t === k ? s : t;
}
const pagina = s => origem === lingua ? s : lingua === 'en' ? tr(s) : paraPt.get(limpa(s)) ?? s;

const ATR = ['aria-label', 'placeholder', 'alt'];
function texto(n) { const v = n.nodeValue; if (!v.trim()) return; const r = pagina(v); if (r !== v && limpa(v) !== r) n.nodeValue = /^\s*/.exec(v)[0] + r + /\s*$/.exec(v)[0]; }
function troca(raiz) {
  if (raiz.nodeType === 3) return texto(raiz);
  if (raiz.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(raiz.tagName)) return;
  const w = document.createTreeWalker(raiz, 5, { acceptNode: n => /^(SCRIPT|STYLE)$/.test(n.tagName) ? 2 : 1 });
  for (let n = raiz; n; n = w.nextNode()) if (n.nodeType === 3) texto(n); else for (const a of ATR) atributo(n, a);
}
function atributo(n, a) { const v = n.getAttribute?.(a); if (v) { const r = pagina(v); if (r !== v) n.setAttribute(a, r); } }

document.documentElement.lang = lingua === 'pt' ? 'pt-BR' : 'en';
let capa = null;
if (origem !== lingua) { capa = document.createElement('style'); capa.textContent = 'body{visibility:hidden}'; document.head.append(capa); }
document.addEventListener('DOMContentLoaded', () => {
  try {
    document.title = pagina(document.title);
    if (lingua === 'pt') document.querySelectorAll('[data-pt]').forEach(e => e.setAttribute(e.tagName === 'IMG' ? 'src' : 'href', e.dataset.pt));
    if (origem !== lingua) {
      troca(document.body);
      new MutationObserver(ms => { for (const m of ms) if (m.type === 'attributes') atributo(m.target, m.attributeName); else if (m.type === 'characterData') texto(m.target); else m.addedNodes.forEach(troca); }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATR });
    }
    const barra = document.querySelector('.site div'), outra = lingua === 'pt' ? 'en' : 'pt';
    if (barra) {
      const a = document.createElement('a'), u = new URL(location.href); u.searchParams.set('lang', outra);
      a.href = u.href; a.lang = a.hreflang = outra; a.className = 'lingua'; a.textContent = outra === 'pt' ? 'Português' : 'English'; barra.append(a);
    }
  } finally { capa?.remove(); }
});
window.tr = tr; window.lingua = lingua;
})();
