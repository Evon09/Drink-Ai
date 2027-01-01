[English](parts-and-wiring.md) · **Português**

# Peças e ligações

Um ESP32, um motor que gira a torre e um motor de bomba por andar. Cada essência tem a sua bomba peristáltica impressa e o seu frasco de 250 ml.

Ainda não foi montado nem testado.

**Guia 3D do circuito:** [monte os cabos passo a passo](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=pt), veja [para que serve cada peça](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=pt#pecas) com fotos reais, ou clique em cada fio no [esquema](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=pt#esquema).

## Como funciona

1. No meio de cada andar há uma torre com um motor virado para baixo. Na ponta dele vai uma lâmina.
2. Em volta ficam até 10 bombas, cada uma com uma fenda no topo. Com todas as fendas alinhadas, a lâmina passa por elas enquanto a torre gira.
3. A torre para em cima da bomba escolhida e a lâmina gira a bomba. Os roletes apertam o tubo e empurram a essência até o copo.
4. As torres dos andares se engatam por uma garra, então um motor só gira todas.

A lâmina sempre termina alinhada com a fenda. Por isso a dose anda de meia em meia volta, perto de 0,125 ml.

## Peças de um andar com 10 bombas

**Para outro tamanho de máquina:** a página [Materiais](https://evon09.github.io/Drink-Ai/docs/materiais.html?lang=pt) refaz a lista com os andares e as bombas que você escolher, e baixa tudo em planilha, com os links das lojas.

| Peça | Qtd | € aprox. |
|---|---|---|
| Motor NEMA17 (o do projeto é o JOY-IT NEMA17-04, 1,68 A) | 2 | 24 |
| Placa ESP32 com módulo **WROOM**, a de **30 pinos**: duas fileiras de 15, a 25,4 mm uma da outra | 1 | 10,9 |
| Driver DRV8825 | 2 | 7,8 |
| Fonte chaveada metálica 12 V 5 A, com borne de 5 parafusos, 85 × 58 × 33 mm | 1 | 9 |
| Cabo de força com ficha e terra, 3 × 0,75 mm², prensa-cabo PG9 com porca e terminais garfo vermelhos | 1 | 6,1 |
| Cabo de 12 V de 1 m com plugue macho 5,5 × 2,1 mm, e rabicho de 30 cm com o jack fêmea, os dois de 18 ou 20 AWG | 1 | 3,5 |
| Mini conversor de 12 V para 5 V, 22 × 17 mm | 1 | 1,4 |
| Placa perfurada de 9 × 15 cm: dela saem a principal, de 60 × 80 mm, e as dos andares | 1 | 1,6 |
| Cabo chato de 16 vias, 3 plugues e 4 soquetes IDC, plugues JST-XH e barras de pinos fêmea | | 14,2 |
| Borne, porta-fusível, fusível de 2,5 A retardado, pinos e capinha do jumper | | 6,3 |
| Sensor hall A1120 ou A3144, 2 ímãs de 5 × 2 mm, 3 microchaves KW12-3, resistores e 2 capacitores de 100 µF, 35 V | | 12,2 |
| Módulo infravermelho HW-201, com três fios | 1 | 1,5 |
| Rolamento 608 | 10 | 6,9 |
| Tubo de silicone alimentício, 2 mm por dentro e 4 mm por fora | 10 m | 9 |
| Frasco PET de 250 ml, próprio para alimentos, até 62 mm de diâmetro | 10 | 10 |
| Parafusos M3 | 29 | 3,4 |
| Fios de 0,5 mm² e 26 AWG, abraçadeiras, 10 pés adesivos, graxa branca, cola, termorretrátil e fita isolante preta | | 14,3 |
| Filamento PETG, um rolo de 1 kg de cada cor. Vão 2,1 kg, já com as perdas | 4 rolos | 64 |
| **Total, sem o frete** | | **206** |

Os preços são de 28/12/2026, com IVA e em pacotes fechados. A maior parte foi vista na Mauser e na Botnroll. Fonte, cabos de 12 V, ímãs, cabo chato, fios, tubo, frascos e parte dos parafusos são estimativas. Numa cor só de filamento, o total cai para uns 190 €. Dá para começar com 2 ou 3 bombas e completar depois. Um cabo micro-USB em L, com plugue de até 11 mm de fundo, é opcional: ele fica ligado no ESP32, e você regrava o programa sem abrir nada.

**Cada andar a mais:** 1 NEMA17, 1 DRV8825 com capacitor, 1 sensor hall, 2 ímãs, 1 placa de 40 × 34 mm com os seus plugues, 60 cm de cabo chato e o que as bombas pedem (rolamento, tubo e frasco).

### Etiquetas dos frascos (opcional)

Cada frasco leva embaixo um resistor de valor diferente. Ao encaixar o frasco, a máquina lê o resistor e sabe qual sabor está ali, ou que o lugar está vazio. Sem as etiquetas tudo funciona igual, e você diz no aplicativo o que há em cada lugar.

| Peça | Qtd | € aprox. |
|---|---|---|
| Plaquinha CD74HC4067, 16 canais | 1 por andar | 2 |
| Fita de cobre de 10 mm, cortada ao meio | 1 rolo | 4,7 |
| Resistores de 1%, um valor por sabor | 1 kit | 4 |
| Fio fino, 28 AWG | 5 m | 2 |
| Cabo chato de 10 vias, com plugues e soquetes | 1 kit | 3 |

Os valores são 680 Ω, 1 k, 1,5 k, 2,2 k, 3,3 k, 4,7 k, 6,8 k, 10 k, 15 k, 22 k, 33 k e 47 kΩ. São 12 sabores diferentes. Dois frascos do mesmo sabor podem ter o mesmo resistor.

### Tampa de luzes (opcional)

A tampa [Vaga-lumes](../3d/tampas/README.pt.md) acende a pedrinha em cima da bomba que está servindo. Serve com um ou dois andares.

| Peça | Qtd | € aprox. |
|---|---|---|
| Fita WS2812B, 5 V, 60 LEDs por metro, 10 mm, sem capa de silicone. Vão 20 LEDs | 1 m | 12 |
| Par de plugues JST SM de 3 vias, com fios | 1 | 1 |
| Fusível rearmável (PTC) de 0,5 A | 1 | 0,5 |
| Diodo 1N4007, pacote de 10 | 1 | 1 |
| Resistor de 330 Ω, pacote de 10 | 1 | 1,1 |

Vão também um capacitor de 100 µF e três contatos JST-XH, dos pacotes que você já compra, e um pouco mais de filamento. A fita, os plugues e o PTC são estimativas. As fitas de 1 m que achei em lojas de Portugal eram à prova d'água, e essas não cabem no sulco.

### Parafusos M3

Um andar usa 29, e quatro deles fecham a caixa da fonte. Cada andar a mais usa 18. As bombas não levam nenhum: fecham com encaixes.

| Tipo | Um andar | Cada andar a mais |
|---|---|---|
| Escareado × 8 | 14 | 10 |
| Escareado × 10 | 11 | 4 |
| Cabeça cilíndrica × 16 | 3 | 3 |
| Sem cabeça × 5 | 1 | 1 |

### Quanto tubo comprar

A mangueira é um pedaço só por essência, sem emenda, do fundo do frasco até o bico. As medidas saíram do modelo, e o corte já tem perto de 20% de sobra.

| Bomba | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Primeiro andar, cortar em cm | 80 | 80 | 90 | 95 | 95 | 100 | 95 | 90 | 85 | 80 |
| Segundo andar, cortar em cm | 65 | 65 | 75 | 80 | 80 | 85 | 80 | 80 | 70 | 65 |
| Terceiro andar, cortar em cm | 80 | 85 | 90 | 95 | 100 | 100 | 100 | 95 | 85 | 85 |

- **Um andar com 10 bombas:** 8,9 m. Compre 10 m.
- **A máquina do modelo, com 14 bombas:** 11,6 m. Compre 12 m.
- **Dois andares cheios:** 16,4 m. Compre 17 m.
- **Três andares cheios:** 25,5 m. Compre 26 m.

O modelo desenha o primeiro andar inteiro e as bombas 1, 2, 9 e 10 do segundo. As outras medidas são por comparação.

## Medidas

| | Um andar | Dois andares |
|---|---|---|
| Largura × fundo | 34 × 35 cm | 34 × 35 cm |
| Altura, com as pedras | cerca de 19 cm | cerca de 34 cm |
| Essências | 10 | 20 |
| Copo | até 85 mm de diâmetro e 130 mm de altura | igual |
| Filamento, sem as perdas | cerca de 1,9 kg | cerca de 3,0 kg, com 14 bombas |

A caixa da fonte fica à parte e mede 15 × 9 × 5 cm.

**Limite: três andares.** Com três, encoste numa parede e prenda o topo nela, porque a máquina fica fácil de tombar. O modelo ainda não tem furo nem suporte para isso: até lá, fique em dois. O cabo, a fonte e os 32 furos da ponteira também param em três.

## Ligações

![Ligações](ligacoes.svg)

| Sinal | GPIO | Vai em |
|---|---|---|
| STEP da torre | 19 | driver da torre |
| DIR da torre | 18 | driver da torre |
| STEP das bombas, andares 1, 2 e 3 | 26, 17, 16 | driver de cada andar |
| DIR das bombas | 25 | todos os drivers de andar |
| Sensor hall, andares 1, 2 e 3 | 32, 35, 23 | cada um com 10 kΩ para 3V3 |
| Sensor infravermelho da torre | 36 | OUT do módulo HW-201, direto |
| Etiquetas: S0, S1, S2, S3 | 13, 14, 21, 22 | leitora de cada andar |
| Etiquetas: SIG | 34 | leitora de cada andar, com um único 10 kΩ para 3V3 |
| Etiquetas: EN, andares 1, 2 e 3 | 4, 5, 15 | leitora do andar, com 10 kΩ para 3V3 |
| Luzes da tampa, opcional | 17 com um andar, 16 com dois | fita de LED, pelo fio de STEP do andar que não existe |
| Chave de zero | 33 | microchave e GND |
| Laço das tampas | 27 | chave da casca, cabos dos andares, chave do topo e EN |

- **EN:** une todos os drivers, com 4,7 kΩ para 3V3. Cada DRV8825 já puxa esse pino um pouco para baixo, então um resistor maior deixa o sinal no limite com três andares. Com dois ou três, 2,2 kΩ dá mais folga. Peça a quem entende de eletrônica para conferir.
- **Fonte:** fica do lado de fora, numa caixa impressa, e se liga à máquina por um plugue redondo de 12 V, com o + no centro. O modelo supõe 85 × 58 × 33 mm. Meça a sua: a caixa e a tampa dela mudam com ela.
- **5 V:** passam por um jumper até o VIN do ESP32. Só ponha a capinha depois de medir 5,0 V, e tire-a para usar o USB com os 12 V ligados.
- **Fusível de 2,5 A, retardado (T):** na entrada dos 12 V da placa principal. Num curto, ele deve abrir antes de os fios finos esquentarem. Não use um mais forte: a fonte é de 5 A e pode não queimar um de 4 A.
- **Drivers:** são todos iguais, um DRV8825 com capacitor por motor. O da torre fica na placa principal, e o de cada andar na placa do andar, ao lado do motor. Todos em soquete: saem sem ferro de solda.
- **Modo dos drivers:** RST, SLP e M2 em nível alto dão 1/16 de passo. Use 3V3 no da torre e 5 V nos dos andares.
- **Sensor da torre:** VCC em 3V3, **nunca em 5 V**, e GND. Não leva resistor: o módulo já tem os dele.
- **Leitora das etiquetas:** alimente em 3V3, nunca em 5 V, porque a leitura vai direto ao ESP32.
- **Corrente:** ajuste o trimpot em 0,50 V, cerca de 1,0 A por motor. Mais que isso esquenta o motor e pode amolecer o PETG.

![A placa principal na gaveta e a placa do andar ao lado do motor](img/eletronica.png)

### O que vai na rede de 230 V

1. **Fase, marrom:** do cabo de força ao borne L da fonte.
2. **Neutro, azul:** do cabo ao borne N.
3. **Terra, verde e amarelo:** do cabo ao borne de terra.

O cabo é fixo e entra por um prensa-cabo, que segura a capa. Não há tecla: **para desligar, tire da tomada.** Tudo isso fica numa caixa impressa, fechada por quatro parafusos, ao lado da máquina e a 50 cm ou mais dos frascos. Uma divisória separa os 230 V do lado dos 12 V, e quatro calços da tampa seguram a fonte. Da caixa para a máquina só vão 12 V. Estas fontes costumam ter um fusível por dentro: peça ao eletricista para confirmar na sua.

![A caixa da fonte, aberta e fechada](img/caixa-fonte.png)

### Os plugues

Toda peça do circuito é um módulo que sai da máquina sem ferro de solda.

| Plugue | Vias | Vai em |
|---|---|---|
| ANDARES | 16 | cabo chato que sobe pela torre |
| FRASCOS | 10 | leitoras das etiquetas (opcional) |
| TORRE | 4 | motor da torre |
| SENSOR | 3 | módulo HW-201 |
| ZERO | 2 | chave de zero |
| CASCA | 2 | chave da casca |

**ANDARES**, na ordem: 12 V em 1 a 3, GND em 4 a 6, 5 V em 7, LAÇO em 8, EN em 9, DIR em 10, STEP A, B e C em 11 a 13, HALL A, B e C em 14 a 16. Cada andar usa o STEP A e o HALL A, e passa o B como A e o C como B para cima. Assim todas as placas dos andares são iguais.

**FRASCOS**, na ordem: 3V3, GND, S0, S1, S2, S3, SIG, EN A, EN B, EN C. Sobe por dentro do bambu e troca de lugar do mesmo jeito.

**LUZES**, opcional: três contatos soltos no soquete de espera do último andar, ao lado dos dois da chave do topo.

| Pino do soquete | Vai em | No caminho |
|---|---|---|
| 6, GND | − da fita | |
| 7, 5 V | + da fita | PTC de 0,5 A e depois um 1N4007, com a listra para a tampa |
| 11, STEP livre | DIN da fita | 330 Ω |

- **Tensão:** o diodo deixa a fita com perto de 4,2 V. Assim ela entende o sinal de 3,3 V do ESP32 sem outro chip.
- **Corrente:** o programa segura a fita em 250 mA. Toda branca no máximo, ela pediria perto de 1 A.
- **Somou um andar?** Os contatos passam para o soquete do andar de cima. Com três andares não sobra fio.

### Como a torre percebe que perdeu passo

A bucha embaixo da torre tem uma roda de seis dentes e seis vãos, de 30° cada. O módulo HW-201 fica em pé no poço, olhando para ela: a luz dele acende no dente e apaga no vão. A borda passa 8° antes de cada parada, então o sinal troca pouco antes de cada bomba.

1. A torre conta as trocas enquanto gira. Se faltar uma, ela volta à chave de zero e tenta de novo.
2. Perto da bomba ela anda devagar e procura a última troca. É ela que diz onde a torre está de verdade.
3. Anda os últimos 8° e confere o sinal. Só então a bomba gira. Se falhar duas vezes, a máquina para e avisa.

O sensor **não evita** perder passo: ele descobre e corrige. Só não mede os últimos 8°, que a torre faz devagar. Um só basta, porque as torres dos andares giram juntas. Se tudo falhar, um batente na mesa segura a torre antes de ela tocar a casca. As bombas já tinham o sensor hall para isso.

### Por onde passam os fios e os tubos

![Tubos e fios no lugar, sem a casca](img/tubos.png)

- **Fios:** o cabo chato de 16 vias sobe pelo centro oco da torre, então gira junto com ela e não se enrola. Em cada andar, ele sai pela janela do pescoço até a placa do andar, ao lado do motor, e volta para subir ao próximo.
- **Na gaveta:** a placa principal fica embaixo do andar, numa gaveta presa por três parafusos. A sobra dos cabos dobra no vão da frente e prende em duas orelhas. Os cabos torcem só dentro do pescoço oco da torre, no máximo 270°.
- **Fios das etiquetas:** saem de cada leitor por uma canaleta na folha, correm em sulcos no piso da base e sobem por calhas até a leitora, em pé no poço. É igual em todos os andares.
- **Mangueiras:** cada uma é um pedaço só, do frasco ao bico. Desce do frasco num trilho por fora da casca, entra na bomba, dá a volta no rotor e sai por baixo. Não há emenda nem conexão. A tampa da bomba trava a mangueira na entrada e na saída, para os roletes não a puxarem. Depois ela deita numa raia dos pentes do piso, metade por cada lado, e sobe por dentro do bambu até o bico. Nenhuma passa perto da torre.
- **Curvas:** as mais fechadas têm cerca de 5,5 mm de raio, onde a mangueira entra na bomba e no alto do trilho. Se a sua dobrar ali, deixe um pouco mais de sobra.

![Tubos e fios no piso da base](img/canaletas.png)

## Cuidados

- **Tire da tomada** antes de abrir, de mexer em qualquer plugue e de pôr ou tirar um andar.
- **Há 230 V na caixa da fonte.** Só abra com o cabo fora da parede. Uma régua com chave ajuda no dia a dia, mas não basta para abrir. O terra é obrigatório, porque a carcaça da fonte é de metal. PETG comum pode alimentar fogo: imprima a caixa e a tampa dela num filamento que não propaga chama (V-0). Mais simples ainda é um carregador pronto de 12 V 5 A, com plugue de 5,5 × 2,1 mm e positivo no centro: ele dispensa a caixa e toda a parte de 230 V.
- **O laço das tampas é uma ajuda, não uma garantia.** Ele não percebe uma casca do meio solta e erguida junto com o que está em cima. Com o [grampo de olhar](montagem.md#para-olhar-por-dentro) ele fica fechado de propósito, e a lâmina gira descoberta.
- **Não levante a máquina pelas folhas dos frascos.** Na simulação, a folha ficou abaixo da folga pedida quando puxada com 53 N. Tire os frascos e o copo, segure pela base de baixo com as duas mãos e peça a alguém para levar a bandeja junto: ela só encaixa, e os tubos passam por ela.
- **Comida:** só o tubo e o frasco encostam na essência. Use os dois próprios para alimentos, só aroma alimentar, nunca óleo essencial, e lave a cada troca.
- **Peça uma segunda opinião:** mostre o circuito para alguém que entende de eletrônica, e a parte de 230 V para um eletricista, antes de ligar.

## O que ainda é suposição

O modelo supõe motor com corpo de 40 mm e eixo de 22 mm, e frasco de até 62 mm de diâmetro e 128 mm de altura com a tampa, ou 123 mm com etiqueta. Meça os seus antes de imprimir. A fonte de 85 × 58 × 33 mm também é uma medida comum, não a da sua. A dose de 0,25 ml por volta também é conta: o [teste 3](../codigo/README.pt.md) mostra a de verdade. O encaixe do HW-201 supõe uma placa de 32 × 14 mm, com até 15 mm de largura e 2 mm de espessura, e as lâmpadas de 5 mm lado a lado numa ponta. Confira a sua antes de imprimir a base.
