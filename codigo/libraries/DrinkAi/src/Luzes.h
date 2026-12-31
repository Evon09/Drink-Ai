// Luzes da tampa Vaga-lumes, opcionais: 20 LEDs WS2812B, dois em cima de cada bomba.
// Não gasta pino novo: o STEP do próximo andar sobe até o alto da torre sem uso, e vira o fio de dados.
// A luz anda num núcleo do ESP32 e os motores no outro, para ela nunca atrasar um passo.
#pragma once
#include <Arduino.h>
#include "ajustes.h"

#if LUZES && ANDARES > 2
#error "Com 3 andares o cabo fica cheio e nao sobra fio para as luzes. Ponha LUZES em 0."
#endif

namespace luzes {

enum Modo : uint8_t { APAGADA, ESPERA, SEGUE, SERVE, PRONTO, ERRO, FESTA, BRANCO };
const int LEDS = 2 * BOMBAS;

#if LUZES
const uint32_t COR[2][BOMBAS] = {LUZES_CORES_1, LUZES_CORES_2};

// Escrito pelo programa, lido pela tarefa da luz.
inline volatile Modo modo = APAGADA;
inline volatile int bomba = 0;                 // 0 a 9
inline volatile uint8_t quais = 1;             // andares que estão servindo: 1, 2, ou 3 para os dois
inline volatile uint32_t desde = 0;            // quando o modo começou
inline int pino = -1;
inline const long *torre = nullptr;            // posição da torre, em micropassos
inline long zero = 0, vaga = 1;

struct Tinta { float r, g, b; };
inline Tinta quadro[LEDS];

inline Tinta tinta(uint32_t c, float f) { return {(c >> 16 & 255) * f, (c >> 8 & 255) * f, (c & 255) * f}; }
inline void soma(int led, Tinta t) {
  if (led < 0 || led >= LEDS) return;
  Tinta &q = quadro[LUZES_INVERTE ? LEDS - 1 - led : led];
  q.r = min(255.0f, q.r + t.r); q.g = min(255.0f, q.g + t.g); q.b = min(255.0f, q.b + t.b);
}
inline uint32_t roda(float x) {                // x de 0 a 1 dá a volta no arco-íris
  float c[3];
  for (int i = 0; i < 3; i++) { const float h = fmodf(x + i / 3.0f, 1) * 6; c[i] = constrain(fabsf(h - 3) - 1, 0.0f, 1.0f); }
  return (uint32_t)(c[0] * 255) << 16 | (uint32_t)(c[1] * 255) << 8 | (uint32_t)(c[2] * 255);
}
inline float onda(float s, float periodo) { return 0.5f - 0.5f * cosf(s * 2 * PI / periodo); }   // 0 a 1, começa apagada

inline void desenha(float s) {                 // s: segundos desde que o modo começou
  for (Tinta &q : quadro) q = {0, 0, 0};
  const int b = bomba;
  if (modo == ESPERA) for (int i = 0; i < LEDS; i++) soma(i, tinta(0x20C8E0, 0.06f + 0.16f * onda(s + i * 0.12f, 6)));
  if (modo == SEGUE) {                         // um rastro em cima da torre; a bomba de destino pulsa fraca
    const float onde = torre ? (*torre - zero) / (float)vaga : b;
    for (int i = 0; i < LEDS; i++) { const float d = max(0.0f, 1 - fabsf((i - 0.5f) / 2 - onde) / 0.9f); soma(i, tinta(COR[0][b], d * d)); }
    for (int i = 0; i < 2; i++) soma(2 * b + i, tinta(COR[0][b], 0.08f + 0.2f * onda(s, 1)));
  }
  if (modo == SERVE) {                         // a bomba acesa, e gotas de luz indo pela beira até o bico
    const int lado = b < BOMBAS / 2 ? -1 : 1;
    for (int i = 0; i < 2; i++) {              // com dois andares, um LED para cada um
      const int andar = quais == 3 ? i : quais == 2 ? 1 : 0;
      soma(2 * b + i, tinta(COR[andar][b], 0.75f + 0.25f * onda(s, 1.2f)));
    }
    for (int i = 2 * b + (lado > 0 ? 2 : -1), n = 0; i >= 0 && i < LEDS; i += lado, n++) {
      const float f = fmodf(s * 5 - n + LEDS, 5);
      if (f < 1 && s * 5 > n) soma(i, tinta(COR[quais == 2 ? 1 : 0][b], 0.4f * (1 - f)));
    }
  }
  if (modo == PRONTO) for (int i = 0; i < LEDS; i++) soma(i, tinta(COR[quais == 2 ? 1 : 0][b], 0.7f * constrain(s * 3 - abs(i / 2 - b) * 0.25f, 0.0f, 1.0f) * constrain(4 - s, 0.0f, 1.0f)));
  if (modo == ERRO) for (int i = 0; i < LEDS; i++) soma(i, tinta(0xFF1400, 0.08f + 0.4f * onda(s, 2)));
  if (modo == BRANCO) for (int i = 0; i < LEDS; i++) soma(i, tinta(0xFFFFFF, 1));   // o maior gasto que o freio deixa: para medir a tensão
  if (modo == FESTA) for (int i = 0; i < LEDS; i++) soma(i, tinta(roda(fmodf(i / (float)LEDS + s / 6, 1)), 0.8f));
}

// Cada cor gasta até 20 mA no máximo, e cada LED perto de 1 mA parado. Se passar de LUZES_MAX_MA, tudo escurece junto.
inline float freio() {
  float total = 0;
  for (const Tinta &q : quadro) total += q.r + q.g + q.b;
  const float f = LUZES_BRILHO / 255.0f, ma = total * f * 20 / 255, cabe = LUZES_MAX_MA - LEDS;
  return ma > cabe ? f * cabe / ma : f;
}
inline void manda() {
  static rmt_data_t sinal[LEDS * 24];
  const float f = freio(); int n = 0;
  for (const Tinta &q : quadro) for (const float c : {q.g, q.r, q.b}) {   // o WS2812B recebe verde, vermelho e azul
    const uint8_t v = (uint8_t)(c * f + 0.5f);
    for (int k = 7; k >= 0; k--) { const bool um = v >> k & 1; rmt_data_t &d = sinal[n++]; d.level0 = 1; d.duration0 = um ? 8 : 4; d.level1 = 0; d.duration1 = um ? 4 : 8; }
  }
  rmtWrite(pino, sinal, n, 50);
}
inline void tarefa(void *) {
  if (!rmtInit(pino, RMT_TX_MODE, RMT_MEM_NUM_BLOCKS_1, 10000000)) { Serial.println("Luzes: o pino nao iniciou."); vTaskDelete(nullptr); }
  for (;;) {
    const float s = (millis() - desde) / 1000.0f;
    if (modo == PRONTO && s > 4) { modo = ESPERA; desde = millis(); continue; }
    desenha(s); manda();
    delay(25);
  }
}

inline void muda(Modo m) { if (modo != m) { modo = m; desde = millis(); } }
inline void prepara(int p, const long *posicao, long z, long v) {
  if (pino >= 0) return;
  pino = p; torre = posicao; zero = z; vaga = v; muda(ESPERA);
  xTaskCreatePinnedToCore(tarefa, "luzes", 4096, nullptr, 1, nullptr, 0);
}
inline void segue(int b) { bomba = constrain(b, 1, BOMBAS) - 1; quais = 1; muda(SEGUE); }
inline void serve(int b, uint8_t andares) { bomba = constrain(b, 1, BOMBAS) - 1; quais = andares; muda(SERVE); }
#else
inline void muda(Modo) {}
inline void prepara(int, const long *, long, long) {}
inline void segue(int) {}
inline void serve(int, uint8_t) {}
#endif

}  // namespace luzes
