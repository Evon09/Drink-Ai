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

| Peça | Qtd | € aprox. |
|---|---|---|
| Motor NEMA17 (o do projeto é o JOY-IT NEMA17-04, 1,68 A) | 2 | 24 |
| Placa ESP32 DevKit, com módulo **WROOM** | 1 | 6 |
| Driver DRV8825 | 2 | 5 |
| Fonte 12 V 5 A, plugue 5,5 × 2,1 mm, e rabicho com jack fêmea | 1 | 12 |
| Conversor 12 V para 5 V, 1 A ou mais | 1 | 2 |
| Sensor hall A3144, 2 ímãs de 5 × 2 mm, 3 microchaves KW12-3, resistores e 2 capacitores de 100 µF, 35 V | | 5 |
| Rolamento 608 | 10 | 5 |
| Tubo de silicone alimentício, 2 mm por dentro e 4 mm por fora | 10 m | 9 |
| Frasco PET de 250 ml, próprio para alimentos, até 62 mm de diâmetro | 10 | 10 |
| Parafusos M3 | 26 | 2 |
| Filamento PETG, cerca de 1,7 kg mais as perdas | 2 kg | 36 |
| **Total** | | **116** |

Os preços são estimativas, ninguém conferiu loja por loja. Dá para começar com 2 ou 3 bombas e completar depois.

**Cada andar a mais:** 1 NEMA17, 1 DRV8825 com capacitor, 1 sensor hall, 2 ímãs, 1 par de conectores JST-XH de 10 vias, e o que as bombas pedem (rolamento, tubo e frasco).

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

O tubo é um pedaço só por essência, do fundo do frasco até o bico. As medidas saíram do modelo, e o corte já tem perto de 20% de sobra.

| Bomba | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Primeiro andar, cortar em cm | 80 | 80 | 90 | 95 | 95 | 100 | 95 | 90 | 85 | 80 |
| Segundo andar, cortar em cm | 65 | 65 | 75 | 80 | 80 | 85 | 80 | 80 | 70 | 65 |

- **Um andar com 10 bombas:** 8,9 m. Compre 10 m.
- **A máquina do modelo, com 14 bombas:** 11,6 m. Compre 12 m.
- **Dois andares cheios:** 16,4 m. Compre 20 m.

No segundo andar, as medidas das bombas 3 a 8 são por comparação com o primeiro: o modelo só desenha as outras quatro.

## Medidas

| | Um andar | Dois andares |
|---|---|---|
| Largura × fundo | 34 × 35 cm | 34 × 35 cm |
| Altura, com as pedras | cerca de 19 cm | cerca de 33 cm |
| Essências | 10 | 20 |
| Filamento | cerca de 1,7 kg | cerca de 2,7 kg, com 14 bombas |

**Limite: três andares.** Com três, encoste numa parede e prenda o topo nela, porque a máquina fica fácil de tombar. O conector, a fonte e os 32 furos da ponteira também param em três.

## Ligações

![Ligações](ligacoes.svg)

| Sinal | GPIO | Vai em |
|---|---|---|
| STEP da torre | 19 | driver da torre |
| DIR da torre | 18 | driver da torre |
| STEP das bombas, andares 1, 2 e 3 | 26, 17, 16 | driver de cada andar |
| DIR das bombas | 25 | todos os drivers de andar |
| Sensor hall, andares 1, 2 e 3 | 32, 35, 34 | cada um com 10 kΩ para 3V3 |
| Chave de zero | 33 | microchave e GND |
| Laço das tampas | 27 | chave da casca, conectores, chave do topo e EN |

- **EN:** une todos os drivers, com 4,7 kΩ para 3V3. Cada DRV8825 já puxa esse pino um pouco para baixo, então um resistor maior deixa o sinal no limite com três andares.
- **Drivers:** RST, SLP e M2 em nível alto dão 1/16 de passo. Use 3V3 no da torre e 5 V nos dos andares.
- **Corrente:** ajuste o trimpot em 0,50 V, cerca de 1,0 A por motor. Mais que isso esquenta o motor e pode amolecer o PETG.

### Conector entre andares

Dez vias, nesta ordem: 12 V, GND, 5 V, LAÇO, EN, DIR, STEP A, STEP B, HALL A, HALL B. Cada andar usa o STEP A e o HALL A, e passa os B como A para cima. Assim todos os andares são ligados do mesmo jeito.

### Por onde passam os fios e os tubos

![Tubos e fios no lugar, sem a casca](img/tubos.png)

- **Fios:** o cabo de 10 vias sobe pelo centro oco da torre, então gira junto com ela e não se enrola. Em cada andar, um ramo sai pela janela do pescoço até o driver, que fica ao lado do motor.
- **No poço:** deixe um laço frouxo embaixo da bucha. É só ali que os fios torcem, no máximo 270°.
- **Tubos:** descem do frasco para a bomba por fora da casca. Depois correm por baixo das bombas, metade por cada lado, e sobem por dentro do bambu até o bico. Nenhum passa perto da torre.
- **Curvas:** a mais fechada tem cerca de 6 mm de raio, na saída da bomba. Se o seu tubo dobrar ali, deixe um pouco mais de sobra.

## Cuidados

- **Tire da tomada** antes de abrir, de ligar qualquer fio e de pôr ou tirar um andar.
- **O laço das tampas é uma ajuda, não uma garantia.** Ele não percebe uma casca do meio solta e erguida junto com o que está em cima.
- **Não levante a máquina pelas folhas dos frascos.** Na simulação, a folha ficou abaixo da folga pedida quando puxada com 53 N. Levante pela base do andar de baixo, sem os frascos.
- **Comida:** só o tubo e o frasco encostam na essência. Use os dois próprios para alimentos e lave a cada troca.
- **Peça uma segunda opinião:** mostre o circuito para alguém que entende de eletrônica antes de ligar.

## O que ainda é suposição

O modelo supõe motor com corpo de 40 mm e eixo de 22 mm, e frasco de 60 × 130 mm. Meça os seus antes de imprimir. A dose de 0,25 ml por volta também é conta: o [teste 3](../codigo/README.pt.md) mostra a de verdade.
