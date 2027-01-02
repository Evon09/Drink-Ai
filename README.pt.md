<p align="right"><a href="README.md">English</a> · <b>Português</b></p>

<h1 align="center">DrinkAi</h1>

<p align="center">Um jardinzinho que põe sabor na <b>água com gás</b>.<br>Bombas impressas em 3D, poucos motores e andares que empilham.</p>

<p align="center">
  <a href="https://evon09.github.io/Drink-Ai/?lang=pt"><b>Site</b></a> ·
  <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=pt"><b>Modelo 3D e VR</b></a> ·
  <a href="https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=pt"><b>Guia 3D do circuito</b></a> ·
  <a href="https://evon09.github.io/Drink-Ai/docs/app.html?lang=pt"><b>Aplicativo</b></a> ·
  <a href="https://evon09.github.io/Drink-Ai/versoes/?lang=pt"><b>Versões</b></a>
</p>

<p align="center">
  <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=pt"><img src="docs/img/explode.gif" width="500" alt="A máquina gira enquanto as peças se separam e voltam para o lugar. Clique para abrir em 3D"></a>
</p>

Cada essência fica num frasco de 250 ml com a sua própria bomba impressa. Em vez de um motor por bomba, uma torre gira no meio do andar, para em cima da bomba escolhida e solta alguns ml no copo. Precisa de mais sabores? Imprima outro andar e ponha em cima.

> [!WARNING]
> **Projeto em andamento.** O desenho, o circuito e os [códigos de teste](codigo/README.pt.md) estão prontos, mas esta máquina ainda não foi impressa nem montada, e quase nenhum código rodou numa placa de verdade. Uma bomba da primeira versão já foi impressa e puxou água. A deste modelo ainda falta testar. [Ajuda é bem-vinda](#procura-se-ajuda).

## Como funciona

| A torre escolhe | A bomba dosa | Os andares empilham |
|---|---|---|
| ![Dez bombas em volta da torre](docs/img/por-dentro.png) | ![Bomba peristáltica desmontada](docs/img/bomba.png) | ![O andar de cima sendo erguido](docs/img/andares.png) |
| Ela gira até a lâmina do motor alinhar com a fenda de uma bomba. | Os roletes apertam um tubo de silicone, e a essência só encosta no tubo. | As torres se engatam por uma garra, então um motor só gira todas. |

### Um andar primeiro, outro depois

<p align="center"><a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?andares&lang=pt"><img src="docs/img/segundo-andar.gif" width="420" alt="A tampa sobe, o segundo andar desce sobre o primeiro e a tampa volta"></a></p>

Tire a tampa, desça o andar novo, ligue um conector, passe os tubos e devolva a tampa. O cabo sobe pelo meio da torre, e cada andar é ligado do mesmo jeito.

## O que ela tem

- **1 a 10 essências por andar**, em até três andares
- **Um motor por andar**, mais um que gira todas as torres
- **Um sensor infravermelho na torre**, que percebe passo perdido e corrige antes de dosar
- **Etiquetas nos frascos**, opcionais: um resistor embaixo de cada um diz à máquina qual sabor está ali
- **Trilhos e canaletas** para os tubos e os fios
- **Fonte do lado de fora**, numa caixinha impressa. Para a máquina só vai um cabo de 12 V, com plugue redondo. Copo e frascos ficam direto na mesa. Prefere tudo numa peça só? Há a [versão com a fonte dentro](#fonte-fora-ou-dentro)
- **Circuito modular:** placas, motores e sensores se ligam por plugues, sem solda dentro da máquina
- **Um ESP32** e drivers DRV8825 comuns
- **Sem trilho nem rolamento especial:** só um 608 por bomba
- **Só 29 parafusos no primeiro andar**, com os quatro da caixa da fonte, e 18 em cada andar a mais. As bombas fecham com encaixes
- **Impressa em PETG** numa Ender 3, uma cor por peça
- **Um laço de segurança** que deve parar os motores quando a tampa abre, e um **grampo de olhar** para ver a torre girando sem a tampa

Um andar com 10 bombas sai por **cerca de 206 €** comprando tudo, em pacotes fechados e sem o frete. O filamento é quase um terço disso, porque são quatro rolos, um por cor. Os preços são de 28/12/2026, e alguns são estimativas. Dá para começar com duas ou três bombas: a página [Materiais](https://evon09.github.io/Drink-Ai/docs/materiais.html?lang=pt) refaz a conta para o seu tamanho e baixa a lista de compras em planilha, com os links das lojas.

| Dois andares | Um andar só | Costas |
|---|---|---|
| ![Máquina de dois andares](docs/img/maquina.png) | ![Um andar só](docs/img/um-andar.png) | ![Costas da máquina](docs/img/costas.png) |

## Fonte fora ou dentro

É a mesma máquina em duas versões. Escolha uma antes de imprimir:

| Fonte fora (a atual) | Fonte dentro |
|---|---|
| <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=9&lang=pt"><img src="versoes/9-sem-rodape/foto.png" width="380" alt="Máquina de dois andares com a fonte numa caixa ao lado"></a> | <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&lang=pt"><img src="versoes/7-jardim-em-andares/foto.png" width="380" alt="Máquina de dois andares com a fonte no rodapé"></a> |
| Os 230 V ficam numa caixinha, longe dos frascos. A máquina é 28 mm mais baixa. | Uma peça só na bancada, com a fonte num rodapé. Aceita copo de até 160 mm. |
| [3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=9&lang=pt) · [Cabos](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=fora&lang=pt) · [Compras](https://evon09.github.io/Drink-Ai/docs/materiais.html?fonte=fora&lang=pt) · [Montagem](docs/montagem.md) | [3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&lang=pt) · [Cabos](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=pt) · [Compras](https://evon09.github.io/Drink-Ai/docs/materiais.html?fonte=dentro&lang=pt) · [Montagem](versoes/7-jardim-em-andares/README.pt.md) |

Na dúvida, prefira a de fora: se um frasco vazar, a água cai longe dos 230 V.

## Suas cores, sua tampa

<p align="center"><a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?cores=pb&lang=pt"><img src="docs/img/cores.png" width="760" alt="A máquina em quatro paletas: original, preto e branco, sakura e madeira"></a></p>

O [modelo 3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=pt) tem oito paletas prontas, com uma em preto e branco, e deixa você escolher as suas. Cada peça usa uma cor só, então qualquer paleta sai numa impressora comum, com um rolo por cor.

<p align="center"><a href="3d/tampas/README.pt.md"><img src="docs/img/tampas.png" width="760" alt="Nove tampas: dunas, bolhas, carpas, lótus, ondas, colinas, kumiko, nuvens e vaga-lumes"></a></p>

E a tampa de cima troca: são [nove desenhos](3d/tampas/README.pt.md) sem as pedras. Os enfeites são peças separadas, presas por parafusos impressos, sem cola.

A nona, [Vaga-lumes](https://evon09.github.io/Drink-Ai/docs/modelo.html?tampa=vagalumes&lang=pt), é opcional e acende: uma fita de LED ilumina a pedrinha em cima da bomba que está servindo, na cor do sabor. Ela usa fios que já sobem pela torre e serve com um ou dois andares.

## Quer gastar menos?

<img src="versoes/8-baixo-custo/foto.png" align="right" width="260" alt="Máquina redonda com oito garrafas em volta">

A [versão de baixo custo](versoes/8-baixo-custo/README.pt.md) serve oito sabores com **um motor só**, garrafas de água reaproveitadas e um rolo de filamento. Comprando tudo, sai por **cerca de 76 €**. Ela não empilha, e o programa que escolhe o sabor ainda não existe.

[Girar em 3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=8&lang=pt) · [Montagem passo a passo](versoes/8-baixo-custo/montagem.md)

<br clear="right">

## O aplicativo

<p align="center"><a href="https://evon09.github.io/Drink-Ai/docs/app.html?lang=pt"><img src="docs/img/app.png" width="720" alt="Três telas do aplicativo: início, pedido de uma bebida sabor tacos e modo festa"></a></p>

Toque no [protótipo](https://evon09.github.io/Drink-Ai/docs/app.html?lang=pt) para experimentar. Ele ainda não conversa com a máquina.

- **Pedir:** escreva "quero uma bebida sabor tacos", e ele monta a mistura com o que há nos frascos
- **Sabores prontos** e **Manual**, com os ml de cada essência
- **Festa:** você diz quantos sabores, e ele sorteia
- **Frascos, limpeza, favoritos e ajustes**, em português e inglês

## As peças novas

| Sensor da torre | Etiqueta do frasco | Canaletas |
|---|---|---|
| ![A torre vista por baixo, com o sensor](docs/img/coroa.png) | ![Frasco, etiqueta, leitor e folha separados](docs/img/etiqueta.png) | ![Tubos e fios no piso da base](docs/img/canaletas.png) |
| Seis dentes e seis vãos. O sinal troca pouco antes de cada parada, e a torre se corrige. | O frasco encosta dois anéis de cobre no leitor. | Cada tubo tem a sua raia, e os fios das etiquetas têm um sulco. |

## No óculos VR

Abra o [Modelo 3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=pt) no navegador do próprio óculos e toque em **Entrar em VR**, ou em **Pôr na minha sala** para ver a máquina na sua bancada. Ela aparece em tamanho real, e dá para desmontar com as mãos.

## O circuito

<p align="center"><a href="https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=pt"><img src="docs/img/guia-3d.pt.gif" width="560" alt="Um fio de cada vez acende na placa, com o pino e o furo de cada ponta. Clique para abrir o guia"></a></p>

O [guia 3D](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=pt) mostra a montagem peça por peça e cabo por cabo, da placa perfurada vazia até a última conferida:

- **Passo a passo:** 42 passos, mais 15 se você quiser o segundo andar, as etiquetas dos frascos e a tampa de luzes. Começa em como cortar as placas, soldar os soquetes e prensar os plugues
- **Fio por fio:** a placa vira um mapa, com letras nas colunas e números nas linhas. Cada fio mostra o pino e o furo de onde sai e aonde chega, dos dois lados da placa. As trilhas e os jumpers aparecem furo por furo, no lado da solda
- **Peças:** o que é cada uma, para que serve e o que acontece se der errado
- **Fotos reais:** passe o mouse numa peça, ou toque nela, para ver como ela é de verdade
- **Ver funcionando:** escolha uma bomba e acompanhe os sinais até a dose sair
- **Esquema:** todos os fios numa página, também aqui embaixo

![Esquema das ligações](docs/ligacoes.svg)

Antes de ligar qualquer coisa:

- **Tire da tomada** para mexer nos plugues e para pôr ou tirar um andar.
- **Há 230 V na caixa da fonte.** Ela fica fechada com quatro parafusos, e o fio terra é obrigatório. Peça a um eletricista para conferir essa parte antes de ligar.
- **Regule os drivers** em 0,50 V antes de ligar os motores. Motor quente amolece o plástico.
- **Peça uma segunda opinião:** o circuito ainda não foi testado. Mostre para alguém que entende antes de ligar.

## Para montar a sua

| Quero... | Vá em |
|---|---|
| Saber o que comprar e quanto tubo cada sabor pede | [Materiais](https://evon09.github.io/Drink-Ai/docs/materiais.html?lang=pt) |
| Ver as peças, os pinos e os cuidados | [Peças e ligações](docs/projeto.md) |
| Montar passo a passo | [Montagem](docs/montagem.md) |
| Testar cada parte ao ligar | [Códigos de teste](codigo/README.pt.md) para o Arduino IDE |
| Imprimir | [3d](3d/README.pt.md): mesas prontas em `.3mf` e peças soltas em [3d/stl](3d/stl) |
| Reimprimir uma peça que quebrou | [Modelo 3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=pt): clique na peça e baixe só o arquivo dela |
| Experimentar as telas | [Aplicativo](https://evon09.github.io/Drink-Ai/docs/app.html?lang=pt) |
| Ligar os cabos passo a passo | [Guia 3D do circuito](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=pt) |
| Ver os outros desenhos | [Galeria](https://evon09.github.io/Drink-Ai/versoes/?lang=pt), ou a pasta [versoes](versoes/README.pt.md) |

**Comece por uma bomba.** Imprima a [bomba de teste](3d/uma-bomba-de-teste.3mf) e veja se ela puxa água antes de imprimir o resto.

O site também funciona sem internet: baixe tudo em **Code > Download ZIP** e dê dois cliques no `index.html`. Só o modo VR precisa do endereço da internet.

## O que falta

- [x] Desenhar as bombas, a torre e os andares
- [x] Desenhar o circuito
- [x] Escrever um [código de teste](codigo/README.pt.md) para cada etapa
- [x] Pôr o modelo em 3D e em VR
- [x] Desenhar as telas do aplicativo
- [x] Imprimir uma bomba da primeira versão e ver a água passar
- [ ] Imprimir uma bomba deste modelo e medir os ml por volta
- [ ] Imprimir e montar um andar
- [ ] Montar o segundo andar
- [ ] Testar o sensor da torre e as etiquetas de verdade
- [ ] Ligar o aplicativo à máquina e à IA

## Procura-se ajuda

Abra uma [issue](https://github.com/Evon09/Drink-Ai/issues) em português ou inglês. O que mais ajuda agora:

- **Bombas.** Imprimir uma e contar se ela puxa água, e quantos ml dá por volta.
- **Revisão do circuito.** Principalmente o laço das tampas, que corta o EN de todos os drivers.

## Como o desenho mudou

Clique numa versão para girar em 3D.

| <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=1&lang=pt"><img src="versoes/1-fuso-e-carrinho/foto.png" width="200" alt="Fuso e carrinho"></a><br>1. Fuso e carrinho | <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=2&lang=pt"><img src="versoes/2-casca-branca/foto.png" width="200" alt="Casca branca"></a><br>2. Casca branca | <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=3&lang=pt"><img src="versoes/3-jardim-zen/foto.png" width="200" alt="Jardim zen"></a><br>3. Jardim zen | <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=4&lang=pt"><img src="versoes/4-riacho/foto.png" width="200" alt="Riacho"></a><br>4. Riacho |
|---|---|---|---|
| <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=5&lang=pt"><img src="versoes/5-pedras-independentes/foto.png" width="200" alt="Pedras independentes"></a><br>5. Pedras independentes | <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=6&lang=pt"><img src="versoes/6-jardim-com-fuso/foto.png" width="200" alt="Jardim com fuso"></a><br>6. Jardim com fuso | <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&lang=pt"><img src="versoes/7-jardim-em-andares/foto.png" width="200" alt="Jardim em andares, fonte dentro"></a><br>7. Jardim em andares, fonte dentro | <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=8&lang=pt"><img src="versoes/8-baixo-custo/foto.png" width="200" alt="Baixo custo"></a><br>8. Baixo custo |
| <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=pt"><img src="versoes/9-sem-rodape/foto.png" width="200" alt="Jardim em andares, fonte fora (atual)"></a><br>9. Jardim em andares, fonte fora (atual) | | | |

As nove versões estão guardadas em [versoes](versoes/README.pt.md), com os arquivos de impressão.

## Licença

[MIT](LICENSE). Você pode usar, mudar e compartilhar o código, os arquivos 3D e o circuito, desde que mantenha o aviso de autoria.

Projeto pessoal, feito com a ajuda do Claude. O visualizador 3D usa o [three.js](https://threejs.org), de licença MIT.

As fotos dos componentes não estão na MIT. Cada uma tem o seu autor e a sua licença livre, listados em [docs/fotos.js](docs/fotos.js) e mostrados junto da foto no guia.
