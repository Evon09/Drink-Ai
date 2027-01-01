// Ajustes do DrinkAi. Mude aqui e todos os testes passam a usar.
#pragma once

// ---- Máquina ----
#define ANDARES 1                 // 1 a 3. Conte só os andares montados
#define BOMBAS 10                 // vagas por andar, sempre 10

// ---- Dose ----
#define ML_POR_VOLTA 0.25         // estimativa. Meça com o teste 3 e troque
#define DOSE_MAXIMA 50            // ml por bomba em um pedido. Acima disso o programa recusa
#define TUBO_ML 3.5               // o que cabe no tubo mais longo, do frasco até o copo, com um pouco de sobra

// ---- Torre ----
#define TORRE_INVERTE 0           // 1 se a torre fugir da chave de zero
#define TORRE_RPM 60              // velocidade do motor. A torre gira 6 vezes mais devagar
#define TORRE_ZERO 64             // micropassos da chave de zero até a bomba 1. 64 é a conta do desenho: ache o seu com o teste 6
#define TORRE_FOLGA 200           // passa um pouco e volta, para a folga dos dentes não contar

// ---- Sensor infravermelho da torre (módulo HW-201, OUT no GPIO 36) ----
#define TORRE_SENSOR 0            // 1 depois de passar no teste 10. Com 0 a torre conta só os passos
#define IR_DENTE LOW              // sinal com um dente na frente. LOW nos módulos mais comuns; o teste 10 confere
#define IR_ANTES_DENTE 440        // micropassos entre a troca para dente e a parada (bombas ímpares). O teste 10 mede
#define IR_ANTES_VAO 270          // micropassos entre a troca para vão e a parada (bombas pares). O teste 10 mede

// ---- Bombas ----
#define BOMBA_INVERTE 0           // 1 se a água sair pelo lado ENTRA
#define BOMBA_RPM 60              // mais rápido dá mais ml por minuto, mas o motor pode perder passo
#define LAMINA_FOLGA 50           // micropassos que a lâmina volta no fim, para ficar solta no meio da fenda

// ---- Sensor hall ----
#define HALL_ATIVO LOW            // o A3144 vai para LOW perto do ímã

// ---- Luzes da tampa Vaga-lumes, opcionais. Veja o teste 12 ----
#define LUZES 0                   // 1 com a tampa de luz montada. Só com 1 ou 2 andares
#define LUZES_BRILHO 90           // 0 a 255
#define LUZES_MAX_MA 250          // corrente que a fita pode gastar, com folga para o diodo e o cabo
#define LUZES_INVERTE 0           // 1 se a bomba 1 acender no lugar da 10
// Uma cor para cada bomba, da 1 à 10: use a cor do sabor que está nela. Vermelho, verde e azul, de 00 a FF cada.
#define LUZES_CORES_1 {0xFF2030, 0xFF6000, 0xFFB000, 0x80FF00, 0x00FF50, 0x00D0FF, 0x0050FF, 0x6020FF, 0xFF20D0, 0xFF9050}   // andar 1
#define LUZES_CORES_2 {0xFF2030, 0xFF6000, 0xFFB000, 0x80FF00, 0x00FF50, 0x00D0FF, 0x0050FF, 0x6020FF, 0xFF20D0, 0xFF9050}   // andar 2
