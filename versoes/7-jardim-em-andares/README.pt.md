**Português** · [English](README.md)

# Jardim em andares, com a fonte dentro

A mesma máquina da versão atual, com a **fonte num rodapé embaixo dela**. Da máquina só sai o cabo de força.

<p align="center"><a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&lang=pt"><img src="foto.png" width="420" alt="Máquina de dois andares sobre um rodapé"></a></p>

[Girar em 3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&lang=pt) · [Guia 3D do circuito](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=pt) · [Lista de compras](https://evon09.github.io/Drink-Ai/docs/materiais.html?fonte=dentro&lang=pt) · [Arquivos para imprimir](3d)

| | Fonte dentro (esta) | [Fonte fora](../../docs/montagem.md) (a atual) |
|---|---|---|
| Onde ficam os 230 V | No rodapé, embaixo dos frascos | Numa caixinha, longe da água |
| Altura | 28 mm a mais | Mais baixa |
| Copo | Até 160 mm | Até 130 mm |
| Parafusos no primeiro andar | 27 | 29 |
| Comprando tudo, com 10 bombas | Cerca de 203 € | Cerca de 206 € |
| Para mexer na placa | Tira o andar de cima do rodapé | Abre a gaveta, com três parafusos |

**Prefira a fonte fora**, se puder: se um frasco vazar, a água cai longe dos 230 V. Escolha esta se quiser uma peça só na bancada.

> [!WARNING]
> Este projeto ainda não foi montado nem testado. Siga com calma e confira cada medida.
>
> **Há 230 V dentro do rodapé, e um erro ali pode dar choque ou fogo.** Se você nunca mexeu com a rede elétrica, peça a um eletricista para fazer essa parte. Em todo caso, peça a um para conferir antes de ligar.

## Impressão

As [mesas prontas](3d) são para uma Ender 3. Estas peças só existem aqui. As outras usam os mesmos ajustes da [lista geral](../../3d/README.pt.md), mas baixe os arquivos desta pasta.

| Arquivo | Peça | Cor | Um andar | Cada andar a mais | Paredes | Preenchimento |
|---|---|---|---|---|---|---|
| [rodape](3d/stl/rodape.stl) | Rodapé de energia | branco | 1 | | 4 | 15% |
| [telhado](3d/stl/telhado.stl) | Telhado da fonte | amarelo | 1 | | 4 | 60% |
| [tampa-rede](3d/stl/tampa-rede.stl) | Tampa da rede elétrica | amarelo | 1 | | 4 | 60% |
| [gomo](3d/stl/gomo.stl) | Gomo de bambu de 166 mm, nasce na mesa | verde | 1 | | 4 | 30%, com suporte |
| [gomo-138](3d/stl/gomo-138.stl) | Gomo de bambu de 138 mm | verde | | 1, só no terceiro | 4 | 30%, com suporte |
| [poste](3d/stl/poste.stl) | Poste de bambu de 170 mm | verde | | 1 por folha, no segundo | 4 | 20% |
| [poste-142](3d/stl/poste-142.stl) | Poste de bambu de 142 mm | verde | | 1 por folha, no terceiro | 4 | 20% |

O rodapé, o telhado e a tampa guardam os 230 V. PETG comum pode alimentar fogo: se achar um filamento que não propaga chama (V-0), use-o nessas três peças.

## Montagem

A lista de compras, com as quantidades para a sua máquina, está na página [Materiais](https://evon09.github.io/Drink-Ai/docs/materiais.html?fonte=dentro&lang=pt). Para ver onde cada peça fica, use o [modelo 3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&lang=pt): ele separa as peças, mostra o nome de cada uma e tem um botão que põe o segundo andar. Para os cabos, abra o [guia 3D do circuito](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=pt).

**A máquina se monta em cinco módulos, um de cada vez, na bancada:**

| Módulo | O que tem | Como prende no resto |
|---|---|---|
| Rodapé | Fonte, cabo de força e placa principal | Fica embaixo de tudo |
| Bombas | Dez iguais, fecham com encaixes | Trilho e pino, sem parafuso |
| Torre | Motores e placa do andar | Dois parafusos |
| Andar | Base, bombas, torre e casca | Cinco plugues e dois parafusos |
| Topo | Lago, pedras e chave | Um plugue e dois parafusos |

Toda a solda é na bancada. Dentro da máquina, só plugues.

### Antes de imprimir tudo

1. **Escolha quantos andares.** O de baixo funciona sozinho, com o lago por cima. Comece por ele.
2. **Meça a fonte.** O rodapé, o telhado e a tampa da rede supõem 85 × 58 × 33 mm. A sua é outra? Mude antes de imprimir.
3. **Meça os motores e os frascos.** O corpo do motor pode ter até 43 mm. O modelo supõe eixo de 22 mm: com outro tamanho, a lâmina e o pinhão precisam mudar. O frasco pode ter até 62 mm de diâmetro e 128 mm de altura com a tampa, ou 123 mm se levar etiqueta.
4. **Confira a mesa.** Rodapé, base e casca cabem em 220 × 220 mm, mas sem aba (brim). A casca usa 219 mm: não a gire na mesa. Imprima só a primeira camada da base e veja se ela não sai da mesa.
5. **Imprima uma bomba e uma junta.** Uma bomba completa, um pino-guia, um pescoço e um eixo com garra. Se a bomba puxar água e a garra encaixar sem forçar, imprima o resto.

As configurações de cada peça estão em [Impressão](#impressão), lá em cima.

### As placas

Em 3D: [veja as placas e os cabos sendo montados no guia](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=pt#passo-corta).

Solde tudo antes. O [guia](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=pt#passo-s12) mostra cada fio com o pino e o furo das duas pontas. O [esquema](../../docs/projeto.md#ligações) mostra tudo numa página.

1. **Placa principal.** Corte 60 × 80 mm da placa perfurada. Solde soquetes para o ESP32 e o driver, o borne dos 12 V, o porta-fusível com o fusível de 2,5 A, o conversor de 5 V, embaixo do ESP32, e seis plugues com nome: ANDARES, FRASCOS, TORRE, SENSOR, ZERO e CASCA.
2. **Jumper dos 5 V.** Solde dois pinos entre a saída do conversor e o VIN do ESP32. Só ponha a capinha depois de medir 5,0 V, e tire-a sempre que usar o USB com os 12 V ligados.
3. **Placas dos andares.** São todas iguais, de 40 × 34 mm, com um DRV8825 em soquete, um capacitor de 100 µF entre VMOT e GND e quatro plugues: ENTRA, SAI, motor e sensor.
4. **Confira com o multímetro.** 12 V e GND não podem apitar entre si em nenhuma placa.
5. **Regule os drivers** fora da máquina, com 12 V e sem motor: 0,50 V no trimpot. **[Testes 1 e 2](../../codigo/README.pt.md)**.
6. **Cabos chatos.** Prense os plugues com um alicate de bico liso. O fio vermelho fica sempre na via 1.

**Trilhas e jumpers.** A placa perfurada vem sem trilhas: você as faz com fio sem capa, deitado e soldado furo por furo, no lado da solda. Onde uma cruza outra, entra um jumper: fio com capa, soldado só nas pontas, por cima das trilhas. São 27 na placa principal e 12 em cada placa de andar. O [guia](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=pt#passo-trilhas) mostra um por um, com o corte de cada fio.

| Placa principal, lado da solda | Placa do andar, lado da solda |
|---|---|
| ![Mapa das trilhas e dos jumpers da placa principal](../../docs/img/trilhas-principal.png) | ![Mapa das trilhas e dos jumpers da placa do andar](../../docs/img/trilhas-andar.png) |

Você está olhando a placa por baixo: a linha 1 fica embaixo, e as letras seguem na mesma ordem.

![A placa principal, a placa do andar e a fonte](img/eletronica.png)

### O rodapé

Em 3D: [veja estes cabos no guia](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=pt#passo-deita).

> [!CAUTION]
> Nada na parede até a tampa da rede estar parafusada. O terra, verde e amarelo, é obrigatório: a carcaça da sua fonte é de metal.

1. Cole os seis pés embaixo. Se for usar as etiquetas, deslize a leitora deitada nos dois trilhos do lado direito e ligue nela os fios das folhas, na ordem das bombas. Eles passam pelos rasgos da parede e por sulcos no piso, alguns embaixo da placa: por isso vão antes dela.
2. Incline a placa principal, enfie a borda de fora sob as duas abas e deite. Ela cai atrás de dois ressaltos, sem parafuso, com o USB virado para a janela.
3. Ponha o prensa-cabo PG9 no furo de trás, com a porca por dentro. Passe o cabo de força e deixe 1 cm da capa para dentro. Aperte até a capa não escorregar, nem puxando com força. Quem segura o cabo é a capa, nunca os fios.
4. Ponha a fonte no berço, com os parafusos virados para o cabo. Ela só pousa: quem segura é o telhado.
5. Prense um garfo isolado em cada fio e ligue na fonte:
   - **Fase, marrom:** borne L.
   - **Neutro, azul:** borne N.
   - **Terra, verde e amarelo:** borne de terra. Deixe este 2 cm mais longo: num puxão, ele é o último a soltar.
6. Ligue o vermelho no +V e o preto no −V, e os dois no borne azul da placa. Puxe cada fio: nenhum pode sair. Se a fonte tiver a chavinha 115/230, ela fica em 230.
7. Com tudo fora da parede, meça o terra: menos de 1 Ω entre o pino terra da ficha e a carcaça da fonte.
8. Entre com a traseira do telhado amarelo sob as duas garras e abaixe a frente. A lâmina de dentro separa a rede dos 12 V. Feche a tampa da rede com três M3 × 10: ela também prende o telhado.
9. **Peça a um eletricista para conferir.** Depois tire o ESP32 e os drivers dos soquetes, e a capinha do jumper. Ligue numa tomada com terra, protegida pelo diferencial do quadro. Meça 12 V no borne e acerte o conversor em 5,0 V. Só ponha a capinha depois de tirar da parede.
10. Deixe a fonte ligada meia hora. O telhado pode ficar morno. Se não der para manter a mão nele, tire da parede e procure a causa. Depois tire da parede e encaixe os módulos. Esse teste é quase sem carga: repita com a máquina pronta, bombeando água por uma hora, com alguém por perto.
11. Deixe a bandeja do copo na mesa, levante a frente do rodapé e desça: os dois pinos dela entram por baixo. Encaixe nela o gomo de 166 mm, que é o mais longo, e o bico no gomo, até os botões estalarem.

Cole no rodapé uma etiqueta: **230 V, tire da tomada antes de abrir.**

![O rodapé aberto e fechado](img/rodape.png)

### Uma bomba

1. Aperte o rolamento 608 no corpo da bomba, até o fundo. Ele deve girar livre.
2. Passe o eixo do acoplador pelo rolamento, por trás da bomba. Alinhe as faces planas e aperte o rotor nele até as travas estalarem.
3. Ponha só um pingo de graxa em cada eixo do rotor, limpe a sobra e encaixe os quatro roletes. Eles devem girar soltos. A graxa não pode encostar na mangueira.
4. Corte a mangueira no tamanho da [tabela](../../docs/projeto.md#quanto-tubo-comprar). **É uma só, sem emenda:** vai do fundo do frasco, dá a volta na bomba e segue até o bico. Deixe 35 cm para fora em ENTRA, que é o lado do frasco. Gire o rotor com a mão e deite a mangueira na pista.
5. Ponha o segundo disco nas pontas dos eixos. Passe a ponta livre da mangueira pelo rasgo SAI da tampa e puxe até a tampa encostar.
6. Aperte a tampa nos dois pinos, sem parafuso. Ao fechar, ela trava a mangueira nos dois lados: um pé a morde em ENTRA e uma cunha do corpo a prende em SAI.
7. Puxe a mangueira dos dois lados. Ela não pode escorregar. Se escorregar, aumente `aperto` em 0,2 mm no corpo da bomba. Se a água não passar, diminua.
8. Mergulhe a ponta ENTRA em água e gire no sentido da seta. A água tem de sair por SAI. Pare e levante a ponta SAI: a água não pode voltar. Se voltar ou não puxar, imprima roletes 0,2 mm maiores. Se ficar duro, 0,2 mm menores.

![A mangueira inteira na bomba, aberta e com a tampa](../../docs/img/mangueira.png)

*A bomba vista por baixo, sem a tampa e com ela.*

Faça as outras do mesmo jeito e marque cada tubo SAI com o andar e a essência. **[Teste 3](../../codigo/README.pt.md)** para medir os ml por volta.

### A torre de baixo

Em 3D: [veja estes cabos no guia](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=pt#passo-andar).

1. Descubra o polo do ímã que aciona o sensor hall, com 5 V, **antes de colar**. Cole os dois ímãs com esse mesmo polo para fora, rentes ao disco da lâmina, e o sensor no rebaixo da torre, com a face marcada para o disco. Ponha um plugue de 3 vias no sensor.
2. Prenda os dois motores na torre por cima, com os fios para o centro: oito M3 × 8 escareados, rentes à face. Cada motor termina num plugue de 4 vias.
3. Encaixe a lâmina no eixo do motor da ponta até o fundo e trave com o M3 sem cabeça. No outro motor, aperte o pinhão até ficar a 4,7 mm da face.
4. Deslize a placa do andar nos trilhos do pescoço, sem parafuso. Aparafuse o pescoço na torre com quatro M3 × 10 escareados.
5. Plugue os cabos:
   - **Cabo de ligação**, 40 cm, plugue nas duas pontas: de ENTRA até a placa principal, pelo centro da torre.
   - **Cabo de espera**, 20 cm: de SAI até o alto do pescoço, com um soquete na ponta. É ali que entra o andar de cima, ou a chave do topo.
   - O motor da bomba e o sensor, na mesma placa. O cabo do motor da torre desce pelo centro. **[Teste 4](../../codigo/README.pt.md)**.
6. Cole a chave de zero no rebaixo da frente da mesa, com a alavanca para cima e a ponta dela para o lado da bomba 1. Passe os fios, de 40 cm, pelo furo ao lado e só então clique as pontas no plugue.
7. Prepare o sensor infravermelho antes de montar, porque depois o trimpot fica escondido:
   - Corte 9 cm de fita isolante preta com 11 mm de largura e enrole no miolo da roda da bucha, por dentro dos dentes.
   - Entorte as duas lâmpadas do HW-201 até ficarem em pé na placa, lado a lado, e os três pinos para o mesmo lado.
   - Faça um cabo de 3 fios e 40 cm, com o plugue SENSOR na ponta. Para regular, ligue só o VCC em 3V3 e o GND.
   - Segure o módulo a 10 mm da roda. A luz dele tem de acender no dente e apagar no vão. Deixe o trimpot no meio entre o ponto em que o dente apaga e o ponto em que o vão acende.
8. Passe pouca graxa na pista e no mancal. Passe os dois cabos pelo mancal e desça a torre com o braço longe da frente, girando até os dentes casarem.
9. A bucha tem uma fenda: abrace os cabos com ela, por baixo, e suba. Os plugues não precisam sair. Aperte dois M3 × 8, um de cada lado do pescoço. A torre deve girar com um dedo e parar no batente dos dois lados da frente, sem tocar a casca.

### O andar de baixo

Em 3D: [veja estes cabos no guia](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=pt#passo-ir).

1. Rosqueie três pinos-guia embaixo da base, com a mão ou com uma moeda. O quarto furo, atrás e à esquerda, fica vazio: ali embaixo passa a rede.
2. Cole a chave da casca no apoio da frente, alavanca para cima. Desça o HW-201 em pé nos dois trilhos da frente do poço, com as lâmpadas em cima e viradas para o centro.
3. Desça os cabos SENSOR, ZERO e CASCA pela abertura ao lado da janela grande, junto com os dois da torre. O maior plugue passa inteiro.
4. **Teste antes das bombas.** Ponha a mesa na base, com a chave de zero para a frente e três M3 × 16. Deixe o andar ao lado do rodapé e ligue os plugues. Use o USB com a capinha dos 5 V fora. Faça os **[testes 5, 6 e 10](../../codigo/README.pt.md)**, tire da parede e solte a mesa.
5. Desça as bombas com a fenda alinhada **de lado para o centro**. Deite cada tubo SAI numa raia dos pentes do piso, até a porta da frente, metade por cada lado. Cada bomba desce num trilho da borda e num pino do fundo, sem parafuso.
6. Alinhe a lâmina e todas as fendas de lado para o centro. Desça a mesa com a chave de zero para a frente e aperte três M3 × 16, girando a torre para alcançá-los.
7. Gire a torre com a mão: a lâmina atravessa as dez fendas sem raspar.
8. Deixe a torre no meio da volta e prenda os cinco cabos com uma abraçadeira no furo ao lado da abertura. Assim eles torcem só dentro do pescoço oco, e não raspam no telhado da fonte.
9. Vista a casca de cima para baixo, com a concha para a frente e os tubos ENTRA saindo pelos arcos. Aperte cada um no seu trilho, com o dedo. Dois M3 × 8 escareados, um de cada lado, perto da borda de baixo.
10. **Tire da tomada.** Com o andar em pé ao lado do rodapé, ligue os cinco plugues pelo nome: ANDARES, TORRE, SENSOR, ZERO e CASCA. Nenhum entra ao contrário. O FRASCOS vem da leitora e já está ligado. Deite a sobra dos cabos sobre a placa. Fio solto na frente das lâmpadas engana o sensor.
11. Desça o andar com os três pinos nos copos do rodapé: o telhado da fonte entra na janela da base. Aperte dois M3 × 8 por fora, um de cada lado.
12. Junte as pontas dos tubos com fita, passe o feixe pelo bico e ponha cada tubo num furo da ponteira, com 3 mm para fora. Ela só encaixa, sem cola.
13. Encha cada folha com 5 mm de água por uma hora. Se pingar, imprima com mais paredes. As de baixo ficam na mesa: empurre a lingueta para baixo do rodapé. O cabo de força sai atrás, entre dois frascos.

### Outro andar

Em 3D: [veja estes cabos no guia](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=pt#passo-cima).

O corpo é igual ao de baixo, com três diferenças: a torre leva só o motor da ponta, não há chave de zero nem sensor infravermelho, e no lugar da bucha entra o **eixo com garra**.

1. Rosqueie os quatro pinos-guia embaixo da base.
2. Passe o cabo chato pelo eixo com garra ainda sem o plugue de baixo, e então prense o plugue. É o único que se prensa com a peça no lugar.
3. Ponha um poste no olho de cada folha de baixo: de 170 mm no primeiro andar, porque ele nasce na mesa, e de 142 mm nos outros. As folhas de cima apoiam neles e no topo da casca de baixo.
4. **Tire da tomada.** Tire o lago e solte o plugue da chave do topo. Com ajuda, uma pessoa segura o andar novo e a outra liga o cabo dele nesse mesmo soquete.
5. Desça com os quatro pinos nos copos. Ele para 6 mm acima. Pelo furo do topo, gire a garra com a mão até ela cair no lugar. Só há uma posição. Se travar, não force: a lâmina está torta.
6. Aperte dois M3 × 8 escareados por fora, um de cada lado, logo abaixo da junta. Eles entram na canaleta dos pinos e seguram o andar.
7. Passe os tubos do andar novo pela abertura de trás do bambu, até a ponteira. Com etiquetas, ligue também o cabo de 10 vias: ele sai da leitora pelo corte na frente do rodapé e sobe por dentro do bambu. A leitora deste andar fica em pé, no berço do poço.
8. Em [ajustes.h](../../codigo/libraries/DrinkAi/src/ajustes.h), mude `ANDARES`. **[Teste 8](../../codigo/README.pt.md)**.

**Para levantar a máquina,** tire os frascos e o copo e segure pelo rodapé, com as duas mãos. Nunca pelas folhas.

### O topo

Em 3D: [veja estes cabos no guia](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=pt#passo-topo).

1. Encaixe o broto no alto do bambu. Com três andares, vai antes um gomo de 138 mm.
2. Solde dois fios de 12 cm na microchave, em C e NO. Na outra ponta de cada fio, prense um contato solto do kit JST e cubra com termorretrátil. Eles entram nos pinos 8 (LAÇO) e 9 (EN) do soquete que ficou livre no último pescoço. Esses pinos ficam em diagonal, por isso um plugue de 2 vias não serve. O suporte encaixa em dois furos, sem parafuso. Sem o lago, os motores devem ficar desligados.
3. Rosqueie cinco pinos-guia embaixo do lago, com a mão: quatro na borda e um no centro, que aperta a chave. Cole as pedras.
4. Feche com dois M3 × 8 por fora, como entre os andares.
5. Fure cada tampa de frasco: 4 mm para o tubo e 1,5 mm para o ar. Etiquete, encha e enfie o tubo até o fundo.

#### Para olhar por dentro

Sem o lago, a chave do topo abre e a máquina para. Ela existe para ninguém pôr a mão na lâmina girando nem ligar a máquina aberta. Quer ver funcionando? Use o [grampo de olhar](../9-sem-rodape/3d/stl/grampo-olhar.stl), da versão 9, que serve aqui também:

1. Tire o lago e encaixe o grampo nos dois furos do suporte do topo. Ele segura a chave apertada.
2. Olhe, mas não ponha a mão. O que fica descoberto é 12 V e peça girando. Prenda o cabelo e tire criança de perto.
3. Tire o grampo para fechar. A alça dele passa da altura do lago, então a máquina não fecha com ele esquecido lá.

### A tampa de luzes (opcional)

Em 3D: [veja estes cabos no guia](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=pt#passo-fita). Vale para um ou dois andares, com a tampa [Vaga-lumes](../../3d/tampas/README.pt.md) no lugar do lago.

1. **Fita:** corte 20 LEDs. No começo dela, solde três fios de 25 cm e o capacitor de 100 µF, com a listra no GND. Os fios terminam numa metade do plugue de 3 vias.
2. Cole a fita em pé na parede de dentro do sulco, com as luzes para fora. O primeiro LED fica ao lado da entrada dos fios. Deite os fios, o capacitor e o plugue nas covas, e encaixe a areia branca por cima.
3. **Rabicho:** três fios flexíveis de 10 cm na outra metade do plugue. No de 5 V vão o PTC e o diodo, com a listra para a tampa. No de dados vai o resistor de 330 Ω. Na outra ponta, um contato solto em cada fio.
4. **Tire da tomada.** No soquete de espera, encaixe o GND no pino 6, o 5 V no 7 e os dados no 11. Confira com o multímetro: um pino errado pode levar 12 V para a fita e para o ESP32.
5. Una o plugue, feche a tampa e gire a torre com a mão, de ponta a ponta. O rabicho não pode esticar.
6. Em [ajustes.h](../../codigo/libraries/DrinkAi/src/ajustes.h), mude `LUZES` para 1. **[Teste 12](../../codigo/README.pt.md)**.

### As etiquetas dos frascos (opcional)

Em 3D: [veja estes cabos no guia](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=pt#passo-etiqueta).

1. Cole fita de cobre nas duas linguetas de cada leitor, com um pingo de solda de 0,7 mm na ponta. Solde os fios, cubra com cola quente e ponha um plugue de 3 vias por folha.
2. Encaixe o leitor nos dois furos rasos da folha, com os fios na canaleta. As linguetas devem ceder e voltar.
3. Em cada etiqueta, deite o resistor na cova e passe as pernas pelos furos. Cole os dois anéis de fita de cobre por baixo e solde uma perna em cada um. Meça entre os anéis.
4. Cole a etiqueta sob o frasco com fita dupla-face, bem no centro.
5. Escreva os seus sabores em [Etiquetas.h](../../codigo/libraries/DrinkAi/src/Etiquetas.h) e faça o **[teste 11](../../codigo/README.pt.md)**.

Mantenha os contatos secos. Molhado ou sujo, o leitor avisa que não reconheceu o frasco, e a máquina não usa aquela bomba.

### Antes de beber

Lave tudo com água morna e detergente neutro, enxágue bem e faça o **[teste 7](../../codigo/README.pt.md)** só com água. No primeiro andar, a primeira dose só enche a mangueira: ficam nela de 2,5 a 3,1 ml.

- **Só aroma alimentar.** Use aroma líquido próprio para bebidas, na dose do rótulo. Óleo essencial não serve: não se mistura com água e pode fazer mal.
- **Limpeza.** Passe água morna com detergente pelas mangueiras e enxágue a cada troca de sabor, e também antes de deixar a máquina parada. Viu mancha escura ou sentiu cheiro estranho? Jogue o líquido fora e troque a mangueira.
- **Validade.** Vale a do rótulo do aroma, contada de quando você abriu. Escreva a data no frasco.
