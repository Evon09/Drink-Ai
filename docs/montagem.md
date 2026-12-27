[English](assembly.md) · **Português**

# Montagem

> [!WARNING]
> Este projeto ainda não foi montado nem testado. Siga com calma, confira cada medida e peça para alguém que entende de eletrônica olhar o circuito antes de ligar.

A lista de compras está em [projeto.md](projeto.md). Para ver onde cada peça fica, use o [modelo 3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=pt): ele separa as peças e mostra o nome de cada uma.

## Antes de imprimir tudo

1. **Escolha quantos andares.** O de baixo funciona sozinho, com o lago por cima. Comece por ele.
2. **Meça os motores e os frascos.** O corpo do motor pode ter até 43 mm. O modelo supõe eixo de 22 mm: com outro tamanho, a lâmina e o pinhão precisam mudar. O frasco pode ter até 62 mm de diâmetro e 128 mm de altura com a tampa.
3. **Confira a mesa.** Base e casca têm 216 mm e cabem em 220 × 220 mm, mas sem aba (brim). Imprima só a primeira camada da base e veja se ela não sai da mesa.
4. **Imprima uma bomba e uma junta.** Uma bomba completa, um pino-guia, um pescoço e um eixo com garra. Se a bomba puxar água e a garra encaixar sem forçar, imprima o resto.

As configurações de cada peça estão em [3d](../3d/README.pt.md).

## Uma bomba

1. Aperte o rolamento 608 no corpo da bomba, até o fundo. Ele deve girar livre.
2. Encaixe a porca M3 no fundo da fenda do acoplador e passe o eixo dele pelo rolamento, por trás da bomba.
3. Ponha os quatro roletes entre os dois discos do rotor. Aperte os 4 M3 × 16 escareados devagar e pare enquanto cada rolete ainda gira solto.
4. Alinhe as faces planas do eixo com o furo do rotor e aperte o M3 × 30 do centro na porca.
5. Corte 1 m de tubo, sem emendas (1,2 m para um terceiro andar). Deixe 35 cm do lado ENTRA, no rasgo da borda. Gire o rotor com a mão e deite o tubo na pista. O outro lado sai pelo rasgo comprido da tampa, sem vinco.
6. Feche a tampa com três M3 × 10.
7. Mergulhe a ponta ENTRA em água e gire no sentido da seta. A água tem de sair por SAI. Se não puxar, imprima roletes 0,2 mm maiores. Se ficar duro, 0,2 mm menores.

Faça as outras do mesmo jeito e marque cada tubo SAI com o andar e a essência. **[Teste 3](../codigo/README.pt.md)** para medir os ml por volta.

## A torre de baixo

1. Prenda os dois motores por cima, com os fios para o centro: oito M3 × 8 escareados, rentes à face.
2. Descubra o polo do ímã que aciona o sensor hall, com 5 V, **antes de colar**. Cole os dois ímãs com esse mesmo polo para fora, rentes ao disco da lâmina, e o sensor no rebaixo da torre, com a face marcada para o disco.
3. Encaixe a lâmina no eixo do motor da ponta até o fundo e trave com o M3 sem cabeça. No outro motor, aperte o pinhão até ficar a 4,7 mm da face.
4. Regule a corrente dos drivers fora da máquina, com 12 V e os motores desligados deles: 0,50 V no trimpot. **[Teste 2](../codigo/README.pt.md)**.
5. Ponha o driver da bomba em cima do calço, na torre, com quatro M3 × 8. Solde o motor, o sensor e o capacitor de 100 µF. **[Teste 4](../codigo/README.pt.md)**.
6. Aparafuse o pescoço com quatro M3 × 8 escareados, com a janela virada para o driver.
7. Cole a chave de zero no rebaixo da frente da mesa, alavanca para cima, e passe os fios pelo furo ao lado.
8. Passe pouca graxa na pista e no mancal. Desça a torre girando até os dentes casarem. Suba a bucha por baixo da mesa e aperte quatro M3 × 8 de lado, no pescoço. A torre deve girar com um dedo.
9. Passe o chicote pela bucha, sem os plugues: 4 fios do motor da torre e 12 do barramento. Deixe um laço frouxo no poço, porque os fios torcem 270°.

## A base

1. Prenda a bandeja do copo por baixo, com dois M3 × 10 escareados, e cole os seis pés.
2. Encaixe o gomo na bandeja e o bico no gomo, com quatro M3 × 8 escareados por junta. Com um andar só, use o gomo também: sem ele não cabe um copo.
3. Fixe a placa no poço com quatro M3 × 6 e passe o rabicho de 12 V pelo furo do fundo.
4. Cole a chave da casca no apoio da frente, alavanca para cima.
5. Ligue os fios como no [esquema](projeto.md#ligações). **[Teste 5](../codigo/README.pt.md)**.
6. Ponha a mesa na base, ainda sem as bombas, com a chave de zero para a frente e três M3 × 16. Faça o **[teste 6](../codigo/README.pt.md)**, tire da tomada e solte a mesa.
7. Desça as bombas com a fenda alinhada **de lado para o centro**. Os tubos SAI correm por baixo delas até a porta da frente, metade por cada lado. Prenda cada bomba com um M3 × 8 escareado, por fora.
8. Alinhe a lâmina e todas as fendas de lado para o centro. Desça a mesa com a chave de zero para a frente e aperte três M3 × 16, girando a torre para alcançá-los.
9. Junte as pontas dos tubos com fita, passe o feixe pelo bico e ponha cada tubo num furo da ponteira, com 3 mm para fora. Ela só encaixa, sem cola.
10. Gire a torre com a mão: a lâmina atravessa as dez fendas sem raspar.
11. Vista a casca de cima para baixo, com a concha para a frente e os tubos ENTRA saindo pelos arcos. Quatro M3 × 8 escareados, perto da borda de baixo.
12. Encha cada folha com 5 mm de água por uma hora. Se pingar, imprima com mais paredes. Depois encaixe a lingueta dela embaixo da base.

## Outro andar

O corpo é igual ao de baixo, com três diferenças: a torre leva só o motor da ponta, não há chave de zero, e no lugar da bucha entra o **eixo com garra**, com o chicote de 10 fios por dentro.

1. Parafuse os quatro pinos-guia embaixo da base, com um M3 × 20 em cada e o furinho lateral para fora.
2. Ponha um poste no olho de cada folha de baixo. As folhas de cima apoiam neles e no topo da casca de baixo.
3. **Tire da tomada.** Com ajuda, uma pessoa segura o andar e a outra liga o conector de 10 vias e passa os tubos pelo bico.
4. Desça com os quatro pinos nos copos. Ele para 6 mm acima. Pelo furo do topo, gire a garra com a mão até ela cair no lugar. Só há uma posição. Se travar, não force: a lâmina está torta.
5. Aperte quatro M3 × 10 escareados por fora, logo abaixo da junta.
6. Em [ajustes.h](../codigo/libraries/DrinkAi/src/ajustes.h), mude `ANDARES`. **[Teste 8](../codigo/README.pt.md)**.

## O topo

1. Encaixe o broto no alto do bambu.
2. Ponha a microchave no suporte do topo. Solde C no LAÇO e NO no EN do último plugue. Prenda no pescoço do último andar com dois M3 × 6. Sem o lago, os motores devem ficar desligados.
3. Parafuse cinco pinos-guia embaixo do lago, com M3 × 16: quatro na borda e um no centro, que aperta a chave. Cole as pedras.
4. Feche com quatro M3 × 10 por fora.
5. Fure cada tampa de frasco: 4 mm para o tubo e 1,5 mm para o ar. Etiquete, encha e enfie o tubo até o fundo.

Lave tudo com água morna e detergente neutro, enxágue bem e faça o **[teste 7](../codigo/README.pt.md)** só com água.
