// Ajustes do DrinkAi. Mude aqui e todos os testes passam a usar.
#pragma once

// ---- Máquina ----
#define ANDARES 1                 // 1 a 3. Conte só os andares montados
#define BOMBAS 10                 // vagas por andar, sempre 10

// ---- Dose ----
#define ML_POR_VOLTA 0.25         // estimativa. Meça com o teste 3 e troque

// ---- Torre ----
#define TORRE_INVERTE 0           // 1 se a torre fugir da chave de zero
#define TORRE_RPM 60              // velocidade do motor. A torre gira 6 vezes mais devagar
#define TORRE_ZERO 64             // micropassos da chave de zero até a bomba 1. 64 é a conta do desenho: ache o seu com o teste 6
#define TORRE_FOLGA 200           // passa um pouco e volta, para a folga dos dentes não contar

// ---- Sensor infravermelho da torre (TCRT5000 no GPIO 36) ----
#define TORRE_SENSOR 0            // 1 depois de passar no teste 10. Com 0 a torre conta só os passos
#define IR_DENTE 800              // leitura em mV com o dente em cima. O teste 10 mostra
#define IR_VAO 2400               // leitura em mV no vão entre dois dentes. O teste 10 mostra
#define IR_DESVIO 0               // micropassos entre o meio do dente e a parada certa. O teste 10 mostra

// ---- Bombas ----
#define BOMBA_INVERTE 0           // 1 se a água sair pelo lado ENTRA
#define BOMBA_RPM 60              // mais rápido dá mais ml por minuto, mas o motor pode perder passo
#define LAMINA_FOLGA 30           // micropassos que a lâmina volta no fim, para ficar solta na fenda

// ---- Sensor hall ----
#define HALL_ATIVO LOW            // o A3144 vai para LOW perto do ímã
