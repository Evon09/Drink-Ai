[English](assembly.md) · **Português**

# Montagem da máquina de baixo custo

Abra o [modelo em 3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=8&lang=pt) ao lado e arraste “Separar as peças” para ver onde vai cada uma.

> [!WARNING]
> Nada disto foi impresso, montado nem ligado ainda, e o programa que escolhe o sabor não existe. Peça a alguém que entende de eletrônica para olhar a placa antes de ligar.

## Antes de começar

### Veja quanto vai gastar

- Comprando tudo: perto de € 76, com um rolo inteiro de filamento.
- Se já tem motor e driver: perto de € 60. Se também tem uma fonte de 12 V e 2 A com o mesmo plugue: perto de € 47.
- Preços de dezembro de 2026, sem frete, solda e fita-crepe. O filamento usado custa perto de € 10 do rolo.

### Meça as garrafas e o copo

- As oito garrafas devem ser iguais, de água ou refrigerante de 0,5 L.
- O aro serve em 66 mm de diâmetro. Se a sua for outra, mude “Diâmetro da garrafa” antes de imprimir.
- O copo pode ter até 14 cm de altura e 8 cm de largura.

### Imprima primeiro uma bomba

- Comece pelo prato, um rotor e quatro roletes.
- Monte com 30 cm de mangueira, como nos passos da bomba, e segure o rotor no lugar com a mão.
- Sopre numa ponta: não pode passar ar, com o rotor em qualquer posição.
- Passou ar: imprima roletes 0,2 mm maiores. Ficou duro de girar: 0,2 mm menores.
- Só depois imprima o resto.

### Confira a posição de cada impressão

- Tudo cabe na mesa de 220 × 220 mm. A maior é a base, com 20 cm.
- Os arquivos já saem deitados do jeito certo: não gire as peças.
- Antes de cada uma, veja na prévia do fatiador se ela encosta inteira na mesa.
- Roletes: em pé, camada de 0,12 mm, 100% cheios e com aba (brim) de 5 mm, porque são finos.

### Corte a placa perfurada

- De 70 × 90 mm para 52 × 75 mm.
- Prenda a placa na bancada, serre devagar entre duas fileiras de furos e lixe a borda.
- Use óculos e máscara: o pó de fibra de vidro irrita.

## Passo a passo

### 1. Solde os soquetes, o borne e os pinos

- Vá pela placa do desenho: soquetes do ESP32 à esquerda, do driver à direita, borne azul em cima.
- Solde também os pinos MOTOR e CHAVE e os dois pinos do jumper.
- Para os soquetes ficarem retos, encaixe o ESP32 e o driver enquanto solda só as pontas. Depois tire os dois.
- Escreva MOTOR, CHAVE e 12 V ao lado de cada um, e + e − no borne.

### 2. Solde o conversor e o capacitor

- O conversor fica deitado entre os soquetes do ESP32, embaixo dele. O seu pode ser maior que o do desenho: cabe até 22 mm de largura e 8 mm de altura.
- Capacitor: a faixa clara é o negativo. Perna positiva no lado do borne.
- Corte as pernas rentes.

### 3. Ligue os 12 V por baixo

- Fio grosso, por baixo da placa.
- Vermelho: borne + ao VMOT do driver, à perna + do capacitor e ao IN+ do conversor.
- Preto: borne − ao GND ao lado do VMOT, à perna − do capacitor e ao IN− do conversor.

### 4. Ligue os 5 V e o terra

- Vermelho: OUT+ do conversor ao VIN do ESP32, passando pelos dois pinos do jumper.
- Preto: OUT− ao GND do ESP32, e daí ao outro GND do driver, ao lado do FLT.
- Nunca use o cabo USB com o jumper no lugar.

### 5. Ligue os sinais do driver

- GPIO 19 → STEP. GPIO 18 → DIR. GPIO 4 → EN, para soltar o motor parado.
- 3V3 → RST, SLP e M2, os três juntos. M0, M1 e FLT ficam sem fio.
- Leia os nomes no seu driver: EN e VMOT ficam na mesma ponta.

### 6. Ligue os pinos MOTOR e CHAVE

- MOTOR, vista pelo lado das peças, da esquerda para a direita: B2, B1, A1, A2 do driver. Por baixo, a ordem fica espelhada.
- CHAVE: um pino no GPIO 33, o outro no GND do ESP32.

### 7. Solde a tomada e confira a polaridade

- 25 cm de fio na tomada: vermelho no pino do centro, preto no de fora. Cubra com fita isolante.
- Com as pontas soltas e afastadas, ligue a fonte e meça: vermelho no positivo do multímetro deve dar +12 V. Se der −12 V, não use essa fonte assim.
- Desligue da tomada. Só então aperte no borne: vermelho no +, preto no −. Trocado, o capacitor pode estourar.

### 8. Confira a placa e acerte 5,0 V

- Ainda sem ESP32 e sem driver, com óculos e com o jumper no lugar.
- Com o multímetro em continuidade: borne + e − não podem apitar juntos, nem VIN e GND.
- Ligue os 12 V no borne e gire o trimpot do conversor até ler 5,0 V no VIN. Se ler 0 V, pare e procure o defeito, sem girar mais.
- Desligue da tomada.

### 9. Encaixe o ESP32 e o driver

- Sempre com a fonte fora da tomada.
- ESP32: antena para o lado do driver, pino VIN no soquete dos 5 V.
- Driver: VMOT no soquete dos 12 V vermelho. Ao contrário ele queima.
- Cole o dissipador no chip, sem tocar nos pinos.

### 10. Regule a corrente do driver

- Motor desligado, 12 V ligados.
- Meça entre o trimpot do driver e o GND. Gire devagar até 0,50 V: cerca de 1 A.
- Quente demais, o motor pode amolecer o plástico em volta, porque fica fechado. Só suba se ele perder força bombeando, e nunca passe de 0,60 V.
- Desligue da tomada.

### 11. Teste o motor na bancada

- O eixo já vem no motor.
- No teste 02-motor, da pasta codigo do projeto DrinkAi, troque PINO_EN de -1 para 4. Sem isso o motor fica ligado sem parar e esquenta.
- Grave pelo USB, com a fonte fora da tomada e sem o jumper. A tomada USB fica escondida depois de montar.
- Ache os pares: dois fios que apitam no multímetro são uma bobina. Uma vai em B2 e B1, a outra em A1 e A2.
- Tire o USB, ponha o jumper e só então ligue a fonte: uma volta para cada lado. Se só tremer, tire a fonte da tomada e troque os pares.
- Deixe o jumper no lugar.

### 12. Ponha os roletes nos rotores

- Rotor de cabeça para baixo, quatro roletes em cada um.
- Um tico de vaselina em cada pino: o rolete gira leve e não cai ao virar.
- Limpe o que escorrer, porque vaselina incha a mangueira.
- Rolete preso? Lixe o pino de leve.

### 13. Parafuse o prato na coluna

- Coluna em pé, com a gruta do copo para a frente.
- O poço de parafuso sozinho fica atrás.
- Três parafusos, por cima. Eles abrem rosca no plástico: pare assim que encostar.

### 14. Corte e numere as mangueiras

- Use só silicone de grau alimentício.
- 1, 2 e 3: 60 cm. 4, 5 e 7: 55 cm. 6: 50 cm. 8: 45 cm.
- Ímpares ficam à direita e pares à esquerda, contando de trás para a frente.
- Corte reto e ponha fita com o número perto de cada ponta.

### 15. Passe as mangueiras pelo prato

- Uma por pista, na ordem do desenho.
- Desça a ponta pelo furo ao lado da pista. Por baixo da coluna, puxe até o bico e empurre para fora: deixe 3 mm à mostra.
- 1, 4 e 5 vão na fileira de cima dos bicos. 6, 2, 3 e 7, na de baixo. A 8 desce reta, à esquerda.
- Deite o resto na pista, sem torcer, e prenda na borda entre os dois dentes.

### 16. Encaixe os oito rotores

- Ponto da cabeça para fora.
- Gire de um lado para o outro enquanto empurra, até a aba encostar no prato.
- O tubo deve ficar inteiro atrás dos roletes, sem dobra.

### 17. Teste cada bomba com um sopro

- Segure o rotor no lugar e sopre na mangueira: não pode passar ar.
- Dê uma volta no rotor com a mão e sopre de novo.
- Passou ar? Veja se o tubo subiu na pista antes de trocar os roletes.
- Deixe todos os pontos para fora no fim.

### 18. Solde e encaixe a chave

- Corte dois fios de 35 cm. Solde um em C e outro em NO, e cubra com fita isolante.
- Na outra ponta, emende o cabinho com plugue de 2 vias.
- Passe os fios pelo furo da vaga e aperte a chave no lugar, com a alavanca para cima.

### 19. Pendure o motor na tampa

- Motor embaixo, eixo saindo pelo meio da tampa.
- Conector do motor virado para trás, no lado oposto à gruta.
- Quatro parafusos por cima. A cabeça deve ficar rente, para o braço passar.

### 20. Encaixe a tampa com o motor

- Desça o cabo do motor primeiro, pelo vão quadrado.
- Cada cabeça de rotor entra no seu furo, e a chave, na janela dela.
- Aperte a borda junto de cada gancho até os quatro clicarem.
- Gire cada cabeça: a fenda deve continuar os trilhos da tampa, com o ponto para fora.

### 21. Prenda a tomada na coluna

- Fonte fora da tomada. Solte os fios do borne.
- Passe os fios por trás da coluna, depois a tomada.
- Por dentro, enfie a porca pelos fios e aperte.

### 22. Desça a placa nos trilhos da base

- Confira se o jumper está no lugar.
- Peças viradas para o lado do copo, borne para cima.
- Ela entra na ranhura e fica em pé, sem parafuso.

### 23. Ligue os três cabos

- Deite a máquina de lado sobre um pano, com a base ao lado.
- MOTOR: plugue de 4 vias, na ordem que funcionou no teste.
- CHAVE: plugue de 2 vias, em qualquer posição.
- 12 V: vermelho no + do borne, preto no −. Puxe de leve para conferir.
- Prenda os cabos longe do motor, que esquenta.

### 24. Feche a base por baixo

- O murinho da base entra por dentro da gruta e centra a coluna.
- Veja se nenhum fio ou mangueira ficou preso na borda.
- Três parafusos, por baixo. Pare assim que encostar.

### 25. Ponha o braço na catraca

- Máquina em pé, fora da tomada.
- O anel grande vai em volta do eixo, e o pequeno, em cima de uma bomba.
- Visto de cima, empurre o braço no sentido horário: ele estala a cada bomba. No outro sentido, ele trava.
- Veja se as duas linguetas voltam sozinhas. Se não, passe uma lâmina fina nas fendas.

### 26. Encaixe a lua no braço

- Desça a lua no anel pequeno, com o desenho para cima.
- Gire até os dois pinos caírem na fenda do rotor.
- Um tico de vaselina em cada pino ajuda.

### 27. Aperte o sol no eixo do motor

- Alinhe a parte chata do furo com a do eixo.
- Case os dentes com os da lua e empurre reto, com a mão.
- Frouxo: imprima com “Furo do eixo” 0,1 mm menor. Não entra: 0,1 mm maior. Não bata.

### 28. Confira os dois sentidos com a mão

- Fora da tomada, gire o sol devagar.
- Horário: o braço anda para a próxima bomba.
- Anti-horário: o braço fica parado, a lua gira e a bomba embaixo dela gira junto.
- Se o braço voltar, veja se as duas linguetas se movem livres, sem rebarba.

### 29. Feche a cobertura

- Ela tapa as engrenagens. Desça reto e gire devagar até as quatro travas caírem nos recortes da borda da tampa.
- Gire mais um pouco no sentido horário, até o clique.
- Para abrir: fonte fora da tomada, gire no sentido contrário e levante reto. Não subiu? Feche, ligue e tire da tomada enquanto ela bombeia.
- Não desce? A lua parou entre dois sabores. Fora da tomada, gire o sol no sentido horário até o braço estalar e volte até ele travar.
- A máquina não para sozinha sem a cobertura. Com ela fora, nunca ligue a fonte.

### 30. Fure as oito tampinhas

- Use óculos. Ponha a tampinha num pedaço de madeira e prenda com grampo, fora da garrafa.
- Um furo de 4 mm no centro, para a mangueira, e um de 1 mm ao lado, para o ar entrar.
- Sem o furo de ar, a garrafa murcha e a dose diminui. Tire as rebarbas e lave.

### 31. Encaixe os aros na base

- Chegue cada aro pelo lado e desça a lingueta no rasgo da borda.
- São só encaixados: levante a máquina pela coluna, nunca pelos aros nem pela cobertura, e sem as garrafas.

### 32. Ponha as garrafas e as mangueiras

- Garrafa 1 atrás à direita, 2 atrás à esquerda, e assim até a 7 e a 8 na frente.
- Passe cada mangueira pela tampinha de mesmo número, até o fundo da garrafa.
- Encha só até a linha em volta da coluna, a 145 mm da mesa. Mais que isso, o líquido pode descer sozinho para o copo.
- Para tirar uma garrafa, levante até sair do aro e puxe para fora.
- Escreva o sabor em cada garrafa, para ninguém beber a essência pura.
- Comece só com água, meia garrafa em cada uma.

### 33. Faça o primeiro teste com água

- Cobertura fechada, copo no lugar, teste 02-motor gravado. Só então ponha a fonte na tomada.
- Num sentido o braço estala a cada bomba, oito por volta. No outro, a máquina bombeia onde parou.
- Teste por no máximo 5 minutos e deixe esfriar: o motor fica fechado e a coluna amolece com calor. Se a coluna ou a tampa esquentar, pare e baixe a corrente do driver.
- A primeira volta depois de ligar é com DIR = HIGH: anote o que ela fez.
- Tire a fonte da tomada, abra a cobertura e procure pingos em cada bomba. Seque bem e feche antes de ligar de novo.
- Não há botão de desligar e o teste não para sozinho: fique por perto e tire a fonte da tomada quando acabar.

### 34. Anote os números para o programa

- O programa completo desta máquina ainda não existe. O teste só prova a mecânica.
- Um sabor adiante: 45 graus, ou 400 micropassos.
- No fim, passe mais 15 graus (133 micropassos) e volte os mesmos 15. É na volta que a lingueta trava no dente: passando menos, o braço pode voltar para o sabor anterior.
- A chave fecha quando o braço passa atrás, à direita. A parada seguinte é a garrafa 3. Depois vêm 5, 7, 8, 6, 4, 2 e 1, no sentido horário visto de cima.
- Solte o motor (EN, GPIO 4) sempre que a máquina parar.

### 35. Meça a dose de cada bomba

- O teste 02-motor não serve aqui: ele não escolhe o sabor. Faça com a mão, com a fonte fora da tomada e sem a cobertura.
- Gire o sol no sentido horário até a bomba que quer medir. No sentido anti-horário, ela bombeia.
- Encha a mangueira até pingar. Zere a balança com um copinho.
- Gire 30 voltas no sentido anti-horário e pese: 1 g de água é 1 ml.
- Pela conta, saem perto de 5 ml. Use o seu número, não o da conta.
- Repita nas oito, porque cada uma sai um pouco diferente.

### 36. Lave tudo antes de beber

- Passe água morna com detergente neutro por todas as mangueiras, depois muita água limpa. Enquanto não há programa, gire o sol com a mão, com a fonte fora da tomada.
- Olhe as mangueiras todo mês, pelo lado de fora e nas bombas. Troque na primeira rachadura ou pingo: elas passam perto da placa.
- Lave de novo a cada troca de essência e ao menos uma vez por semana. Parou uns dias? Jogue fora a primeira dose e lave: a essência fica parada na mangueira.
- Só a mangueira e a garrafa devem tocar a bebida. Siga a dose do rótulo: 5 ml pode ser demais para uma concentrada.
- A cobertura sai para lavar, com a fonte fora da tomada. Use água morna e a mão: na lava-louça ela entorta.
- Limpe respingos na tampa logo e seque antes de fechar.

### 37. Tire um rotor nesta ordem

1. Fonte fora da tomada e copo embaixo dos bicos.
2. Desrosque a tampinha e tire a mangueira de dentro da garrafa.
3. Abra a cobertura e puxe o sol, a lua e o braço para cima.
4. Solte os quatro ganchos, levante a tampa com o motor e só então puxe o rotor.

- Com o nível abaixo da linha da coluna, devem cair só uns pingos. Acima dela, a garrafa pode escorrer para o copo.
