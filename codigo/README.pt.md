[English](README.md) · **Português**

# Códigos de teste

Um código para cada etapa da montagem, do ESP32 sozinho até a máquina completa. Ligue uma coisa, grave o teste dela, e só siga quando der certo. O resultado aparece no monitor serial.

> [!WARNING]
> Todos compilam, mas não rodaram na máquina montada. A biblioteca também passou por uma [simulação no computador](simulacao/simula.cpp). Se algo não bater com a tabela, abra uma [issue](https://github.com/Evon09/Drink-Ai/issues).

## Preparar o Arduino IDE

1. Baixe este repositório em **Code > Download ZIP** e descompacte.
2. Em **File > Preferences > Sketchbook location**, escolha a pasta `codigo`. Anote o caminho antigo para voltar depois. Assim ele acha os testes e a biblioteca `DrinkAi`.
3. Em **Tools > Board > Boards Manager**, procure `esp32` e instale o da **Espressif Systems**. Os testes foram compilados na versão 3.3.7.
4. Em **Tools > Board**, escolha **ESP32 Dev Module**.

Abra o teste em **File > Sketchbook**, clique em **Upload** e abra o **Serial Monitor** em **115200**, com **New Line**. Se não gravar, segure BOOT até começar.

> [!IMPORTANT]
> Não ligue o cabo USB com a fonte de 12 V na tomada: o conversor e o USB brigariam pelos 5 V. Para testar com os motores, tire o jumper dos 5 V da placa principal.

## As tampas cortam os motores

O fio que liga os drivers (EN) passa pela chave da casca e pela chave do topo. Com uma delas aberta, nenhum motor gira: é para ninguém encostar na lâmina girando, e vale mesmo se o programa travar. Na bancada, sem casca e sem lago, feche o caminho com dois jumpers:

| Onde | Testes |
|---|---|
| No plugue **CASCA** da placa principal | 2, 3, 4, 6 e 10 |
| Entre **LAÇO** e **EN**, as vias 8 e 9: no plugue ANDARES da placa principal, ou no soquete de espera do alto do pescoço, se o cabo já estiver ligado | 2, 3, 4, 6 e 10 |

Tire os dois ao montar a casca e o lago. Com a máquina pronta, para olhar por dentro com ela funcionando, use o [grampo de olhar](../3d/README.pt.md) no lugar do lago.

Em qualquer teste, escreva `p` e Enter para parar no meio.

## Os testes

| Teste | O que ligar | Tem de acontecer | Se der errado |
|---|---|---|---|
| [01-esp](01-esp/01-esp.ino) | Só o ESP32 | O LED pisca e o monitor mostra o chip | Sem LED no GPIO 2: siga, algumas placas não têm |
| [02-motor](02-motor/02-motor.ino) | Um DRV8825 e um motor: STEP 19, DIR 18, RST e SLP em 3V3 | Uma volta para cada lado, sem tremer | Nem se mexe na placa principal: faltam os dois jumpers. Treme: pares do motor trocados. Perde força: trimpot em 0,50 V |
| [03-bomba](03-bomba/03-bomba.ino) | O mesmo, com a lâmina encaixada numa bomba e uma balança | 20 voltas dão perto de 5 g de água | Não puxa: roletes 0,2 mm maiores. Escreva o valor em `ML_POR_VOLTA` |
| [04-lamina](04-lamina/04-lamina.ino) | Driver e sensor do andar 1, com a torre na bancada | A lâmina para sempre na mesma posição | "Tampa aberta": faltam os dois jumpers. "Não viu o ímã": polo trocado ou resistor de 10 kΩ |
| [05-chaves](05-chaves/05-chaves.ino) | As chaves e o laço das tampas | Abrir uma tampa mostra "ABERTO" | Sempre aberto: resistor de 4,7 kΩ do EN, ou chave no contato errado |
| [06-torre](06-torre/06-torre.ino) | A torre na base, **sem as bombas** | Vai de 1 a 10 e para reta em cada vaga | Foge da chave: `TORRE_INVERTE`. Para torta: `TORRE_ZERO` |
| [07-um-andar](07-um-andar/07-um-andar.ino) | Um andar completo, com água | `3 5` dá 5 ml da bomba 3. A primeira dose enche o tubo e sai menor | Dose errada: repita o teste 3. "Não girou" ou "perdeu passo": bomba dura demais ou driver fraco |
| [08-dois-andares](08-dois-andares/08-dois-andares.ino) | O segundo andar, com `ANDARES` em 2 | Duas essências caem ao mesmo tempo | Só um gira: cabo ANDARES mal prensado, ou STEP A e STEP B trocados na placa do andar |
| [09-maquina-completa](09-maquina-completa/09-maquina-completa.ino) | Tudo | Escreva `encher` uma vez, escolha a receita no monitor e beba | Volte ao teste da parte que falhou |
| [10-sensor-torre](10-sensor-torre/10-sensor-torre.ino) | O sensor infravermelho, com a torre na base e **sem as bombas**. Faça logo depois do teste 6 | Ele diz os números para pôr em `ajustes.h`, e a torre acha o lugar nas dez paradas | Trocas a mais ou a menos: ajuste o trimpot do HW-201, ou tire os fios da frente dele |
| [11-etiquetas](11-etiquetas/11-etiquetas.ino) | A leitora e um frasco com etiqueta (opcional) | O monitor diz o sabor ao pôr o frasco, e "sem frasco" ao tirar | Sempre "sem frasco": lingueta sem tocar o cobre. Defeito: curto ou molhado |
| [12-luzes](12-luzes/12-luzes.ino) | A tampa Vaga-lumes, com `LUZES` em 1 (opcional) | `4` acende a pedrinha da bomba 4, e `passeio` faz a luz andar em volta | Nada acende: diodo ao contrário ou contato no pino errado. Só a primeira: fita ao contrário. Conta ao contrário: `LUZES_INVERTE` |

## Ajustes

Tudo que muda de uma máquina para outra está em [ajustes.h](libraries/DrinkAi/src/ajustes.h): número de andares, ml por volta, velocidades e o ajuste do zero. Mude uma vez e vale para todos os testes.

## Como a máquina se move

- **Ao ligar, ela não sabe onde a lâmina está.** Por isso alinha a lâmina de cada andar pelo sensor hall, e só depois gira a torre até a chave de zero. A torre não gira com uma lâmina torta.
- **De uma bomba para a vizinha** são 30°, ou 1600 micropassos. Ela chega sempre pelo mesmo lado, para a folga dos dentes não contar.
- **A dose anda de meia em meia volta** da bomba, perto de 0,125 ml, para a lâmina acabar na fenda.
- **Ao alinhar, a bomba que está embaixo da lâmina gira um pouco.** Deixe um copo na bandeja.
- **Se abrirem a tampa no meio**, os motores perdem a força na hora. O programa percebe em cerca de 30 ms e para de contar. Fechar a tampa não faz nada andar sozinho: é preciso mandar alinhar e zerar de novo.
- **A dose é conferida.** Os dois ímãs da lâmina passam pelo sensor a cada volta. Se não passarem na hora certa, o programa diz que a dose não saiu, em vez de fingir que serviu.
- **O tubo vazio engole a primeira dose**, até 3 ml. Por isso o teste 9 lembra quais tubos já estão cheios e pede `encher` antes.

## O sensor da torre

Ele vem desligado. Passe no teste 10, escreva os números que ele mostrar e mude `TORRE_SENSOR` para 1. A partir daí a torre conta as trocas do sinal, usa a última antes de cada bomba para se corrigir e, se perder a conta, volta ao zero e tenta de novo. Se falhar duas vezes, ela para e avisa.

Na simulação, com passos perdidos de propósito, a torre sem sensor errou boa parte das paradas. Com o sensor ela chegou certo ou parou com aviso. Numa placa de verdade isso ainda não foi testado.

## As luzes da tampa

São opcionais, da tampa [Vaga-lumes](../3d/tampas/README.pt.md), e vêm desligadas. Monte pelo [guia 3D](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=pt#passo-fita), mude `LUZES` para 1 e faça o teste 12. A partir daí os testes 7, 8 e 9 acendem a pedrinha da bomba escolhida.

| Em `ajustes.h` | Para que serve |
|---|---|
| `LUZES_CORES_1` e `LUZES_CORES_2` | A cor de cada bomba, nos andares 1 e 2. Ponha a do sabor que está nela |
| `LUZES_BRILHO` | De 0 a 255 |
| `LUZES_MAX_MA` | Limite de corrente da fita. Deixe em 250: o cabo e o conversor não foram pensados para mais |
| `LUZES_INVERTE` | 1 se a bomba 1 acender no lugar da 10 |

No teste 12, escreva `1` a `10`, `passeio`, `branco`, `festa`, `erro` ou `apaga`. Com `branco`, meça a tensão na fita: de 3,7 a 4,3 V.

- **Só com um ou dois andares.** As luzes usam o fio de STEP do andar que não existe: GPIO 17 com um andar, GPIO 16 com dois. Com três, o programa nem compila e explica o motivo.
- **Ao ligar**, elas podem piscar em cores soltas por um instante, até o programa assumir.

Numa simulação no computador, cada bomba acendeu a pedrinha certa, com um e com dois andares. Numa fita de verdade isso ainda não foi testado.

## O que falta

O teste 9 é simples de propósito: as receitas ficam no código e a escolha é pelo monitor serial. O [aplicativo](https://evon09.github.io/Drink-Ai/docs/app.html?lang=pt) já tem as telas, mas ainda não conversa com a máquina.
