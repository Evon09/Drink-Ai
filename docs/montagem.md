[English](assembly.md) · **Português**

# Montagem

> [!WARNING]
> Este projeto ainda não foi montado nem testado. Siga com calma, confira cada medida e peça para alguém que entende de eletrônica olhar o circuito antes de ligar.

A lista de compras, com as quantidades para a sua máquina, está na página [Materiais](https://evon09.github.io/Drink-Ai/docs/materiais.html?lang=pt). Para ver onde cada peça fica, use o [modelo 3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=pt): ele separa as peças, mostra o nome de cada uma e tem um botão que põe o segundo andar.

## Antes de imprimir tudo

1. **Escolha quantos andares.** O de baixo funciona sozinho, com o lago por cima. Comece por ele.
2. **Meça os motores e os frascos.** O corpo do motor pode ter até 43 mm. O modelo supõe eixo de 22 mm: com outro tamanho, a lâmina e o pinhão precisam mudar. O frasco pode ter até 62 mm de diâmetro e 128 mm de altura com a tampa, ou 123 mm se levar etiqueta.
3. **Confira a mesa.** Base e casca têm 216 mm e cabem em 220 × 220 mm, mas sem aba (brim). Imprima só a primeira camada da base e veja se ela não sai da mesa.
4. **Imprima uma bomba e uma junta.** Uma bomba completa, um pino-guia, um pescoço e um eixo com garra. Se a bomba puxar água e a garra encaixar sem forçar, imprima o resto.

As configurações de cada peça estão em [3d](../3d/README.pt.md).

## Uma bomba

1. Aperte o rolamento 608 no corpo da bomba, até o fundo. Ele deve girar livre.
2. Passe o eixo do acoplador pelo rolamento, por trás da bomba. Alinhe as faces planas e aperte o rotor nele até as travas estalarem.
3. Ponha uma gota de graxa em cada eixo do rotor e encaixe os quatro roletes. Eles devem girar soltos.
4. Corte a mangueira no tamanho da [tabela](projeto.md#quanto-tubo-comprar). **É uma só, sem emenda:** vai do fundo do frasco, dá a volta na bomba e segue até o bico. Deixe 35 cm para fora em ENTRA, que é o lado do frasco. Gire o rotor com a mão e deite a mangueira na pista.
5. Ponha o segundo disco nas pontas dos eixos. Passe a ponta livre da mangueira pelo rasgo SAI da tampa e puxe até a tampa encostar.
6. Aperte a tampa nos dois pinos, sem parafuso. Ao fechar, ela trava a mangueira nos dois lados: um pé a morde em ENTRA e uma cunha do corpo a prende em SAI.
7. Puxe a mangueira dos dois lados. Ela não pode escorregar. Se escorregar, aumente `aperto` em 0,2 mm no corpo da bomba. Se a água não passar, diminua.
8. Mergulhe a ponta ENTRA em água e gire no sentido da seta. A água tem de sair por SAI. Pare e levante a ponta SAI: a água não pode voltar. Se voltar ou não puxar, imprima roletes 0,2 mm maiores. Se ficar duro, 0,2 mm menores.

![A mangueira inteira na bomba, aberta e com a tampa](img/mangueira.png)

*A bomba vista por baixo, sem a tampa e com ela.*

Faça as outras do mesmo jeito e marque cada tubo SAI com o andar e a essência. **[Teste 3](../codigo/README.pt.md)** para medir os ml por volta.

## A torre de baixo

1. Descubra o polo do ímã que aciona o sensor hall, com 5 V, **antes de colar**. Cole os dois ímãs com esse mesmo polo para fora, rentes ao disco da lâmina, e o sensor no rebaixo da torre, com a face marcada para o disco.
2. Regule a corrente dos drivers fora da máquina, com 12 V e os motores desligados deles: 0,50 V no trimpot. **[Teste 2](../codigo/README.pt.md)**.
3. Solde um DRV8825 e um capacitor de 100 µF, entre VMOT e GND, numa plaquinha de 24 × 34 mm. É o mesmo módulo da placa principal. Deslize a plaquinha nos trilhos do pescoço. Ela não leva parafuso: depois de tudo montado, o motor não a deixa sair.
4. Prenda os dois motores na torre por cima, com os fios para o centro: oito M3 × 8 escareados, rentes à face.
5. Encaixe a lâmina no eixo do motor da ponta até o fundo e trave com o M3 sem cabeça. No outro motor, aperte o pinhão até ficar a 4,7 mm da face.
6. Aparafuse o pescoço na torre com quatro M3 × 10 escareados: dois perto do centro e dois no braço. É ele que dobra a espessura do braço do motor. Solde na plaquinha o motor e o sensor. **[Teste 4](../codigo/README.pt.md)**.
7. Cole a chave de zero no rebaixo da frente da mesa, com a alavanca para cima e a ponta dela para o lado da bomba 1, e passe os fios pelo furo ao lado.
8. Prepare o sensor infravermelho antes de montar, porque depois o trimpot fica escondido:
   - Corte 9 cm de fita isolante preta com 11 mm de largura e enrole no miolo da roda da bucha, por dentro dos dentes.
   - Endireite as duas lâmpadas do HW-201, até ficarem em pé na placa, lado a lado.
   - Solde três fios de 15 cm: VCC, GND e OUT. Para regular, ligue só o VCC em 3V3 e o GND.
   - Segure o módulo a 10 mm da roda. A luz dele tem de acender no dente e apagar no vão. Deixe o trimpot no meio entre o ponto em que o dente apaga e o ponto em que o vão acende.
9. Passe pouca graxa na pista e no mancal. Desça a torre com o braço longe da frente, girando até os dentes casarem. Suba a bucha por baixo da mesa, com a roda para baixo, e aperte dois M3 × 8, um de cada lado do pescoço. A torre deve girar com um dedo e parar no batente dos dois lados da frente, sem tocar a casca.
10. Passe o chicote pela bucha, sem os plugues: 4 fios do motor da torre e 12 do barramento. Deixe um laço frouxo no poço, porque os fios torcem 270°, e prenda-o ao pino da placa, abaixo da roda de dentes. Fio solto na frente das lâmpadas engana o sensor.

## A base

1. Prenda a bandeja do copo por baixo, com dois M3 × 10 escareados, e cole os seis pés.
2. Encaixe o gomo na bandeja e o bico no gomo, até os botões estalarem nos furos. Com um andar só, use o gomo também: sem ele não cabe um copo.
3. Na placa de 86 × 34 mm vão o ESP32, o conversor de 5 V, o DRV8825 da torre e o capacitor dele. Encaixe-a nos dois pinos do poço e aperte dois M3 × 8 nos outros cantos. Passe o rabicho de 12 V pelo furo do fundo, desvie do pé de borracha e deixe-o sair entre duas folhas, atrás. A fonte fica na mesa, fora da máquina.
4. Cole a chave da casca no apoio da frente, alavanca para cima. Desça o HW-201 em pé nos dois trilhos da frente do poço, com as lâmpadas em cima e viradas para o centro. Ele só encaixa, sem parafuso.
5. Ligue os fios como no [esquema](projeto.md#ligações). **[Teste 5](../codigo/README.pt.md)**.
6. Ponha a mesa na base, ainda sem as bombas, com a chave de zero para a frente e três M3 × 16. Faça o **[teste 6](../codigo/README.pt.md)** e o **teste 10**, que ensina o sensor da torre. Tire da tomada e solte a mesa.
7. Se quiser as etiquetas, deite agora os fios delas no sulco do piso e nas calhas do poço, e encaixe a leitora nos dois rasgos.
8. Desça as bombas com a fenda alinhada **de lado para o centro**. Deite cada tubo SAI numa raia dos pentes do piso, até a porta da frente, metade por cada lado. Cada bomba desce num trilho da borda e num pino do fundo, sem parafuso.
9. Alinhe a lâmina e todas as fendas de lado para o centro. Desça a mesa com a chave de zero para a frente e aperte três M3 × 16, girando a torre para alcançá-los.
10. Junte as pontas dos tubos com fita, passe o feixe pelo bico e ponha cada tubo num furo da ponteira, com 3 mm para fora. Ela só encaixa, sem cola.
11. Gire a torre com a mão: a lâmina atravessa as dez fendas sem raspar.
12. Vista a casca de cima para baixo, com a concha para a frente e os tubos ENTRA saindo pelos arcos. Aperte cada um no seu trilho, com o dedo. Dois M3 × 8 escareados, um de cada lado, perto da borda de baixo.
13. Encha cada folha com 5 mm de água por uma hora. Se pingar, imprima com mais paredes. Depois encaixe a lingueta dela embaixo da base.

## Outro andar

O corpo é igual ao de baixo, com três diferenças: a torre leva só o motor da ponta, não há chave de zero, e no lugar da bucha entra o **eixo com garra**, com o chicote de 10 fios por dentro.

1. Rosqueie os quatro pinos-guia embaixo da base, com a mão ou com uma moeda. A rosca já vem impressa.
2. Ponha um poste no olho de cada folha de baixo. As folhas de cima apoiam neles e no topo da casca de baixo.
3. **Tire da tomada.** Com ajuda, uma pessoa segura o andar e a outra liga o conector de 10 vias.
4. Desça com os quatro pinos nos copos. Ele para 6 mm acima. Pelo furo do topo, gire a garra com a mão até ela cair no lugar. Só há uma posição. Se travar, não force: a lâmina está torta.
5. Aperte dois M3 × 8 escareados por fora, um de cada lado, logo abaixo da junta. Eles entram na canaleta dos pinos e seguram o andar.
6. Passe os tubos do andar novo pela abertura de trás do bambu, até a ponteira.
7. Em [ajustes.h](../codigo/libraries/DrinkAi/src/ajustes.h), mude `ANDARES`. **[Teste 8](../codigo/README.pt.md)**.

## O topo

1. Encaixe o broto no alto do bambu.
2. Ponha a microchave no suporte do topo. Solde C no LAÇO e NO no EN do último plugue. O suporte entra em dois furos do último pescoço, sem parafuso. Sem o lago, os motores devem ficar desligados.
3. Rosqueie cinco pinos-guia embaixo do lago, com a mão: quatro na borda e um no centro, que aperta a chave. Cole as pedras.
4. Feche com dois M3 × 8 por fora, como entre os andares.
5. Fure cada tampa de frasco: 4 mm para o tubo e 1,5 mm para o ar. Etiquete, encha e enfie o tubo até o fundo.

## As etiquetas dos frascos (opcional)

1. Cole fita de cobre nas duas linguetas de cada leitor, com um pingo de solda de 0,7 mm na ponta. Solde os fios e cubra com cola quente.
2. Encaixe o leitor nos dois furos rasos da folha, com os fios na canaleta. As linguetas devem ceder e voltar.
3. Em cada etiqueta, deite o resistor na cova e passe as pernas pelos furos. Cole os dois anéis de fita de cobre por baixo e solde uma perna em cada um. Meça entre os anéis.
4. Cole a etiqueta sob o frasco com fita dupla-face, bem no centro.
5. Escreva os seus sabores em [Etiquetas.h](../codigo/libraries/DrinkAi/src/Etiquetas.h) e faça o **[teste 11](../codigo/README.pt.md)**.

Mantenha os contatos secos. Molhado ou sujo, o leitor avisa que não reconheceu o frasco, e a máquina não usa aquela bomba.

## Antes de beber

Lave tudo com água morna e detergente neutro, enxágue bem e faça o **[teste 7](../codigo/README.pt.md)** só com água.
