[English](README.md) · **Português**

# Códigos de teste

Um código para cada etapa da montagem, do ESP32 sozinho até a máquina completa. Ligue uma coisa, grave o teste dela, e só siga quando der certo. O resultado aparece no monitor serial.

> [!WARNING]
> Todos compilam, mas não rodaram na máquina montada. O teste 2 é o mesmo programa que já existia para o motor. Se algo não bater com a tabela, abra uma [issue](https://github.com/Evon09/Drink-Ai/issues).

## Preparar o Arduino IDE

1. Baixe este repositório em **Code > Download ZIP** e descompacte.
2. Em **File > Preferences > Sketchbook location**, escolha a pasta `codigo`. Anote o caminho antigo para voltar depois. Assim ele acha os testes e a biblioteca `DrinkAi`.
3. Em **Tools > Board > Boards Manager**, procure `esp32` e instale o da **Espressif Systems**. Os testes foram compilados na versão 3.3.7.
4. Em **Tools > Board**, escolha **ESP32 Dev Module**.

Abra o teste em **File > Sketchbook**, clique em **Upload** e abra o **Serial Monitor** em **115200**, com **New Line**. Se não gravar, segure BOOT até começar.

> [!IMPORTANT]
> Não ligue o cabo USB com a fonte de 12 V na tomada: o conversor e o USB brigariam pelos 5 V. Para testar com os motores, tire o jumper dos 5 V da placa principal.

## Os testes

| Teste | O que ligar | Tem de acontecer | Se der errado |
|---|---|---|---|
| [01-esp](01-esp/01-esp.ino) | Só o ESP32 | O LED pisca e o monitor mostra o chip | Sem LED no GPIO 2: siga, algumas placas não têm |
| [02-motor](02-motor/02-motor.ino) | Um DRV8825 e um motor: STEP 19, DIR 18, RST e SLP em 3V3 | Uma volta para cada lado, sem tremer | Treme: pares do motor trocados. Perde força: trimpot em 0,50 V |
| [03-bomba](03-bomba/03-bomba.ino) | O mesmo, com a lâmina encaixada numa bomba e uma balança | 20 voltas dão perto de 5 g de água | Não puxa: roletes 0,2 mm maiores. Escreva o valor em `ML_POR_VOLTA` |
| [04-lamina](04-lamina/04-lamina.ino) | Driver e sensor do andar 1, com a torre na bancada | A lâmina para sempre na mesma posição | "Não viu o ímã": polo trocado ou resistor de 10 kΩ |
| [05-chaves](05-chaves/05-chaves.ino) | As chaves e o laço das tampas | Abrir uma tampa mostra "ABERTO" | Sempre aberto: resistor de 4,7 kΩ do EN, ou chave no contato errado |
| [06-torre](06-torre/06-torre.ino) | A torre na base, **sem as bombas** | Vai de 1 a 10 e para reta em cada vaga | Foge da chave: `TORRE_INVERTE`. Para torta: `TORRE_ZERO` |
| [07-um-andar](07-um-andar/07-um-andar.ino) | Um andar completo, com água | `3 5` dá 5 ml da bomba 3 | Dose errada: repita o teste 3. "Perdeu passo": bomba dura demais |
| [08-dois-andares](08-dois-andares/08-dois-andares.ino) | O segundo andar, com `ANDARES` em 2 | Duas essências caem ao mesmo tempo | Só um gira: cabo ANDARES mal prensado, ou STEP A e STEP B trocados na placa do andar |
| [09-maquina-completa](09-maquina-completa/09-maquina-completa.ino) | Tudo | Escolha a receita no monitor e beba | Volte ao teste da parte que falhou |
| [10-sensor-torre](10-sensor-torre/10-sensor-torre.ino) | O sensor infravermelho, com a torre na base e **sem as bombas**. Faça logo depois do teste 6 | Ele diz os números para pôr em `ajustes.h`, e a torre acha o lugar nas dez paradas | Trocas a mais ou a menos: ajuste o trimpot do HW-201, ou tire os fios da frente dele |
| [11-etiquetas](11-etiquetas/11-etiquetas.ino) | A leitora e um frasco com etiqueta (opcional) | O monitor diz o sabor ao pôr o frasco, e "sem frasco" ao tirar | Sempre "sem frasco": lingueta sem tocar o cobre. Defeito: curto ou molhado |

Enquanto a chave do topo não existe, ponha um jumper entre LAÇO e EN no soquete de espera, no alto do pescoço, nos testes 4 a 6. Tire esse jumper quando montar o lago.

## Ajustes

Tudo que muda de uma máquina para outra está em [ajustes.h](libraries/DrinkAi/src/ajustes.h): número de andares, ml por volta, velocidades e o ajuste do zero. Mude uma vez e vale para todos os testes.

## Como a máquina se move

- **Ao ligar, ela não sabe onde a lâmina está.** Por isso alinha a lâmina de cada andar pelo sensor hall, e só depois gira a torre até a chave de zero. A torre não gira com uma lâmina torta.
- **De uma bomba para a vizinha** são 30°, ou 1600 micropassos. Ela chega sempre pelo mesmo lado, para a folga dos dentes não contar.
- **A dose anda de meia em meia volta** da bomba, perto de 0,125 ml, para a lâmina acabar na fenda.
- **Ao alinhar, a bomba que está embaixo da lâmina gira um pouco.** Deixe um copo na bandeja.
- **Se abrirem a tampa no meio**, os motores devem parar, e o programa pede para alinhar e zerar de novo.

## O sensor da torre

Ele vem desligado. Passe no teste 10, escreva os números que ele mostrar e mude `TORRE_SENSOR` para 1. A partir daí a torre conta as trocas do sinal, usa a última antes de cada bomba para se corrigir e, se perder a conta, volta ao zero e tenta de novo. Se falhar duas vezes, ela para e avisa.

Numa simulação no computador, com passos perdidos de propósito, a torre sem sensor errou boa parte das paradas. Com o sensor ela chegou certo ou parou com aviso. Numa placa de verdade isso ainda não foi testado.

## O que falta

O teste 9 é simples de propósito: as receitas ficam no código e a escolha é pelo monitor serial. O [aplicativo](https://evon09.github.io/Drink-Ai/docs/app.html?lang=pt) já tem as telas, mas ainda não conversa com a máquina.
