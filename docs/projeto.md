[English](parts-and-wiring.md) · **Português**

# Peças e ligações

Um ESP32, um motor que gira a torre e um motor de bomba por andar. Cada essência tem a sua bomba peristáltica impressa e o seu frasco de 250 ml.

Ainda não foi montado nem testado.

**Circuito interativo:** abra [circuito.html](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=pt) e clique em cada fio.

## Como funciona

1. No meio de cada andar há uma torre com um motor virado para baixo. Na ponta dele vai uma lâmina.
2. Em volta ficam até 10 bombas, cada uma com uma fenda no topo. Com todas as fendas alinhadas, a lâmina passa por elas enquanto a torre gira.
3. A torre para em cima da bomba escolhida e a lâmina gira a bomba. Os roletes apertam o tubo e empurram a essência até o copo.
4. As torres dos andares se engatam por uma garra, então um motor só gira todas.

A lâmina sempre termina alinhada com a fenda. Por isso a dose anda de meia em meia volta, perto de 0,125 ml.

## Peças de um andar com 10 bombas

**Para outro tamanho de máquina:** a página [Materiais](https://evon09.github.io/Drink-Ai/docs/materiais.html?lang=pt) refaz a lista com os andares e as bombas que você escolher.

| Peça | Qtd | € aprox. |
|---|---|---|
| Motor NEMA17 (o do projeto é o JOY-IT NEMA17-04, 1,68 A) | 2 | 24 |
| Placa ESP32 DevKit, com módulo **WROOM** | 1 | 6 |
| Driver DRV8825 | 2 | 5 |
| Fonte 12 V 5 A, plugue 5,5 × 2,1 mm, e rabicho com jack fêmea | 1 | 12 |
| Conversor 12 V para 5 V, 1 A ou mais | 1 | 2 |
| Placa perfurada 7 × 9 cm, para cortar as duas plaquinhas | 1 | 1 |
| Sensor hall A3144, 2 ímãs de 5 × 2 mm, 3 microchaves KW12-3, resistores e 2 capacitores de 100 µF, 35 V | | 3 |
| Módulo infravermelho HW-201, com três fios | 1 | 1 |
| Rolamento 608 | 10 | 5 |
| Tubo de silicone alimentício, 2 mm por dentro e 4 mm por fora | 10 m | 9 |
| Frasco PET de 250 ml, próprio para alimentos, até 62 mm de diâmetro | 10 | 10 |
| Parafusos M3 | 26 | 2 |
| Fios 22 e 26 AWG, 6 pés de borracha, graxa branca, cola, termorretrátil e fita isolante preta | | 10 |
| Filamento PETG, cerca de 1,7 kg mais as perdas | 1,9 kg | 34 |
| **Total** | | **124** |

Os preços são estimativas, ninguém conferiu loja por loja. Dá para começar com 2 ou 3 bombas e completar depois.

**Cada andar a mais:** 1 NEMA17, 1 DRV8825 com capacitor, 1 sensor hall, 2 ímãs, 1 par de conectores JST-XH de 10 vias, e o que as bombas pedem (rolamento, tubo e frasco).

### Etiquetas dos frascos (opcional)

Cada frasco leva embaixo um resistor de valor diferente. Ao encaixar o frasco, a máquina lê o resistor e sabe qual sabor está ali, ou que o lugar está vazio. Sem as etiquetas tudo funciona igual, e você diz no aplicativo o que há em cada lugar.

| Peça | Qtd | € aprox. |
|---|---|---|
| Plaquinha CD74HC4067, 16 canais | 1 por andar | 2 |
| Fita de cobre de 5 mm, com cola que conduz | 1 rolo | 3 |
| Resistores de 1%, um valor por sabor | 1 kit | 4 |
| Fio fino, 28 AWG | 5 m | 2 |

Os valores são 680 Ω, 1 k, 1,5 k, 2,2 k, 3,3 k, 4,7 k, 6,8 k, 10 k, 15 k, 22 k, 33 k e 47 kΩ. São 12 sabores diferentes. Dois frascos do mesmo sabor podem ter o mesmo resistor.

### Parafusos M3

Um andar usa 26 e cada andar a mais usa 18. As bombas não levam nenhum: fecham com encaixes.

| Tipo | Um andar | Cada andar a mais |
|---|---|---|
| Escareado × 8 | 14 | 10 |
| Escareado × 10 | 6 | 4 |
| Cabeça cilíndrica × 8 | 2 |  |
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
| Altura, com as pedras | cerca de 19 cm | cerca de 33 cm |
| Essências | 10 | 20 |
| Filamento | cerca de 1,7 kg | cerca de 3 kg, com 14 bombas |

**Limite: três andares.** Com três, encoste numa parede e prenda o topo nela, porque a máquina fica fácil de tombar. O conector, a fonte e os 32 furos da ponteira também param em três.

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
| Chave de zero | 33 | microchave e GND |
| Laço das tampas | 27 | chave da casca, conectores, chave do topo e EN |

- **EN:** une todos os drivers, com 4,7 kΩ para 3V3. Cada DRV8825 já puxa esse pino um pouco para baixo, então um resistor maior deixa o sinal no limite com três andares.
- **Fonte:** fica na mesa, atrás da máquina, para a tomada nunca chegar perto da água. O plugue é de 5,5 × 2,1 mm. Confira na etiqueta dela se o positivo fica no centro. O modelo desenha uma caixa de 110 × 50 × 32 mm, mas serve qualquer tamanho.
- **Drivers:** são todos iguais, um DRV8825 com capacitor por motor. O da torre fica na placa principal, e o de cada andar numa plaquinha ao lado do motor.
- **Modo dos drivers:** RST, SLP e M2 em nível alto dão 1/16 de passo. Use 3V3 no da torre e 5 V nos dos andares.
- **Sensor da torre:** VCC em 3V3, **nunca em 5 V**, e GND. Não leva resistor: o módulo já tem os dele.
- **Leitora das etiquetas:** alimente em 3V3, nunca em 5 V, porque a leitura vai direto ao ESP32.
- **Corrente:** ajuste o trimpot em 0,50 V, cerca de 1,0 A por motor. Mais que isso esquenta o motor e pode amolecer o PETG.

![Os três drivers iguais, a placa principal e a fonte](img/eletronica.png)

### Conector entre andares

Dez vias, nesta ordem: 12 V, GND, 5 V, LAÇO, EN, DIR, STEP A, STEP B, HALL A, HALL B. Cada andar usa o STEP A e o HALL A, e passa os B como A para cima. Assim todos os andares são ligados do mesmo jeito.

As etiquetas usam um cabo à parte, chato, de 9 fios, que desce por dentro do bambu: 3V3, GND, S0, S1, S2, S3, SIG, EN A, EN B.

### Como a torre percebe que perdeu passo

A bucha embaixo da torre tem uma roda de seis dentes e seis vãos, de 30° cada. O módulo HW-201 fica em pé no poço, olhando para ela: a luz dele acende no dente e apaga no vão. A borda passa 8° antes de cada parada, então o sinal troca pouco antes de cada bomba.

1. A torre conta as trocas enquanto gira. Se faltar uma, ela volta à chave de zero e tenta de novo.
2. Perto da bomba ela anda devagar e procura a última troca. É ela que diz onde a torre está de verdade.
3. Anda os últimos 8° e confere o sinal. Só então a bomba gira. Se falhar duas vezes, a máquina para e avisa.

O sensor **não evita** perder passo: ele descobre e corrige. Só não mede os últimos 8°, que a torre faz devagar. Um só basta, porque as torres dos andares giram juntas. Se tudo falhar, um batente na mesa segura a torre antes de ela tocar a casca. As bombas já tinham o sensor hall para isso.

### Por onde passam os fios e os tubos

![Tubos e fios no lugar, sem a casca](img/tubos.png)

- **Fios:** o cabo de 10 vias sobe pelo centro oco da torre, então gira junto com ela e não se enrola. Em cada andar, um ramo sai pela janela do pescoço até o driver, que fica ao lado do motor.
- **No poço:** deixe um laço frouxo embaixo da bucha. É só ali que os fios torcem, no máximo 270°.
- **Fios das etiquetas:** saem de cada leitor por uma canaleta na folha, correm num sulco no piso da base e sobem por calhas de encaixe até a leitora, no poço.
- **Mangueiras:** cada uma é um pedaço só, do frasco ao bico. Desce do frasco num trilho por fora da casca, entra na bomba, dá a volta no rotor e sai por baixo. Não há emenda nem conexão. A tampa da bomba trava a mangueira na entrada e na saída, para os roletes não a puxarem. Depois ela deita numa raia dos pentes do piso, metade por cada lado, e sobe por dentro do bambu até o bico. Nenhuma passa perto da torre.
- **Curvas:** as mais fechadas têm cerca de 5,5 mm de raio, onde a mangueira entra na bomba e no alto do trilho. Se a sua dobrar ali, deixe um pouco mais de sobra.

![Tubos e fios no piso da base](img/canaletas.png)

## Cuidados

- **Tire da tomada** antes de abrir, de ligar qualquer fio e de pôr ou tirar um andar.
- **O laço das tampas é uma ajuda, não uma garantia.** Ele não percebe uma casca do meio solta e erguida junto com o que está em cima.
- **Não levante a máquina pelas folhas dos frascos.** Na simulação, a folha ficou abaixo da folga pedida quando puxada com 53 N. Levante pela base do andar de baixo, sem os frascos.
- **Comida:** só o tubo e o frasco encostam na essência. Use os dois próprios para alimentos e lave a cada troca.
- **Peça uma segunda opinião:** mostre o circuito para alguém que entende de eletrônica antes de ligar.

## O que ainda é suposição

O modelo supõe motor com corpo de 40 mm e eixo de 22 mm, e frasco de 60 × 130 mm. Meça os seus antes de imprimir. A dose de 0,25 ml por volta também é conta: o [teste 3](../codigo/README.pt.md) mostra a de verdade. O encaixe do HW-201 supõe uma placa de 32 × 14 mm, com até 15 mm de largura e 2 mm de espessura, e as lâmpadas de 5 mm lado a lado numa ponta. Confira a sua antes de imprimir a base.
