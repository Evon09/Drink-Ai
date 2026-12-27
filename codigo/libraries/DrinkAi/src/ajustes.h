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
#define TORRE_ZERO 0              // micropassos entre a chave de zero e a bomba 1. Ache com o teste 6
#define TORRE_FOLGA 200           // passa um pouco e volta, para a folga dos dentes não contar

// ---- Bombas ----
#define BOMBA_INVERTE 0           // 1 se a água sair pelo lado ENTRA
#define BOMBA_RPM 60              // mais rápido dá mais ml por minuto, mas o motor pode perder passo
#define LAMINA_FOLGA 30           // micropassos que a lâmina volta no fim, para ficar solta na fenda

// ---- Sensor hall ----
#define HALL_ATIVO LOW            // o A3144 vai para LOW perto do ímã
