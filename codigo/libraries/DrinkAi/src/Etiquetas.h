// Etiquetas dos frascos, opcionais. Cada frasco tem um resistor embaixo, e o valor diz o sabor.
// Um CD74HC4067 por andar. As saídas SIG vão juntas no GPIO 34, com UM resistor de 10 kΩ para 3V3.
#pragma once
#include <Arduino.h>

namespace etiquetas {

const int S[4] = {13, 14, 21, 22}, SIG = 34;
const int EN[3] = {4, 5, 15};                 // um por andar, com 10 kΩ para 3V3. LOW liga
const float R_FIXO = 10000;                   // o resistor para 3V3. Meça o seu e corrija
const int CODIGOS = 12;
const float OHMS[CODIGOS] = {680, 1000, 1500, 2200, 3300, 4700, 6800, 10000, 15000, 22000, 33000, 47000};
// Troque pelos seus sabores, na mesma ordem dos resistores.
const char *const SABOR[CODIGOS] = {"limao", "menta", "gengibre", "morango", "maracuja", "coco", "hibisco", "baunilha", "pepino", "pimenta", "canela", "laranja"};

const int VAZIO = -1, DEFEITO = -2;

inline void prepara() {
  for (int p : EN) { digitalWrite(p, HIGH); pinMode(p, OUTPUT); }
  for (int p : S) pinMode(p, OUTPUT);
  analogSetPinAttenuation(SIG, ADC_11db);
}
// andar 0 a 2, vaga 0 a 9. Devolve milivolts.
inline int mede(int andar, int vaga) {
  for (int p : EN) digitalWrite(p, HIGH);     // nunca dois andares ligados ao mesmo tempo
  for (int i = 0; i < 4; i++) digitalWrite(S[i], (vaga >> i) & 1);
  digitalWrite(EN[andar], LOW);
  delay(2);
  long soma = 0;
  for (int i = 0; i < 16; i++) soma += analogReadMilliVolts(SIG);
  digitalWrite(EN[andar], HIGH);
  return soma / 16;
}
inline float esperado(int codigo) { return 3300.0f * OHMS[codigo] / (OHMS[codigo] + R_FIXO); }
// 0 a 11: o sabor. VAZIO: sem frasco. DEFEITO: curto, molhado ou mau contato.
inline int codigo(int mv) {
  if (mv > 2900) return VAZIO;
  int melhor = DEFEITO; float menor = 1e9;
  for (int c = 0; c < CODIGOS; c++) {
    const float d = fabsf(mv - esperado(c));
    float vizinho = 1e9;                      // aceita até 40% da distância para o código mais próximo
    if (c) vizinho = min(vizinho, esperado(c) - esperado(c - 1));
    if (c < CODIGOS - 1) vizinho = min(vizinho, esperado(c + 1) - esperado(c));
    if (d < menor && d < vizinho * 0.4f) { menor = d; melhor = c; }
  }
  return melhor;
}
// Só vale com três leituras iguais: o frasco pode estar sendo encaixado.
inline int le(int andar, int vaga) {
  const int a = codigo(mede(andar, vaga));
  for (int i = 0; i < 2; i++) { delay(20); if (codigo(mede(andar, vaga)) != a) return DEFEITO; }
  return a;
}

}  // namespace etiquetas
