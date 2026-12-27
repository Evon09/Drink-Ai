// Pinos e movimentos do DrinkAi. Tudo aqui para o programa até o movimento acabar.
#pragma once
#include <Arduino.h>
#include "ajustes.h"

#if ANDARES < 1 || ANDARES > 3
#error "ANDARES tem de ser 1, 2 ou 3"
#endif

namespace drinkai {

// ---- Pinos ----
const int TORRE_STEP = 19, TORRE_DIR = 18;
const int BOMBA_STEP[3] = {26, 17, 16}, BOMBA_DIR = 25;
const int HALL[3] = {32, 35, 23};        // cada um com 10 kΩ para 3V3
const int ZERO = 33;                     // chave de zero, para o GND
const int IR = 36;                       // sensor da torre, com 10 kΩ para 3V3
const int LACO = 27;                     // passa pelas tampas e chega ao EN dos drivers

// ---- Contas ----
const long VOLTA = 200L * 16;            // micropassos de uma volta do motor, com M2 em nível alto
const long VAGA = VOLTA * 6 / 12;        // 30 graus da torre: redução de 6 e 12 posições por volta
const long CURSO = VAGA * (BOMBAS - 1);  // 270 graus

// ---- Situação ----
inline bool alinhada[3] = {false, false, false};
inline bool torreSabe = false;           // já passou pela chave de zero?
inline long torrePos = 0;                // micropassos a partir da chave de zero
inline const char *erro = "";

inline bool falha(const char *texto) { erro = texto; return false; }

// ---- Liga e desliga ----
// Com tudo fechado, o resistor de 4,7 kΩ do EN puxa este fio para cima. Aberto, ele cai.
inline bool lacoFechado() {
  pinMode(LACO, INPUT_PULLDOWN);
  delay(3);
  return digitalRead(LACO) == HIGH;
}
inline void desliga() { pinMode(LACO, INPUT); }
inline void esquece() { torreSabe = false; for (bool &a : alinhada) a = false; }
inline bool liga() {
  if (!lacoFechado()) { esquece(); return falha("Tampa aberta ou conector solto: os motores ficam desligados."); }
  digitalWrite(LACO, LOW);
  pinMode(LACO, OUTPUT);
  delay(5);
  return true;
}
// Chame depois de mover: se abriram no meio, a posição se perdeu.
inline bool conferiu() {
  if (lacoFechado()) { digitalWrite(LACO, LOW); pinMode(LACO, OUTPUT); return true; }
  esquece();
  return falha("Abriram a maquina no meio do movimento. Alinhe e zere de novo.");
}

inline void prepara() {
  pinMode(TORRE_STEP, OUTPUT); pinMode(TORRE_DIR, OUTPUT); pinMode(BOMBA_DIR, OUTPUT);
  for (int a = 0; a < 3; a++) { pinMode(BOMBA_STEP[a], OUTPUT); digitalWrite(BOMBA_STEP[a], LOW); }
  for (int a = 0; a < 3; a++) pinMode(HALL[a], INPUT);
  digitalWrite(TORRE_STEP, LOW);
  pinMode(ZERO, INPUT_PULLUP);
  analogSetPinAttenuation(IR, ADC_11db);
  desliga();
}

// ---- Pulsos ----
inline void pulso(int pino, float rpm) {
  digitalWrite(pino, HIGH); delayMicroseconds(4); digitalWrite(pino, LOW);
  delayMicroseconds((uint32_t)(60000000.0f / (rpm * VOLTA)) - 4);
}
// Move um ou mais motores juntos, com rampa. Cada um para quando chega na conta dele.
inline void pulsos(const int *pinos, const long *quantos, int n, float rpm) {
  long total = 0;
  for (int k = 0; k < n; k++) total = max(total, quantos[k]);
  const long rampa = max(1L, min(total / 2, VOLTA / 4));
  long embalo = 0;   // sobe um por pulso: assim nenhum motor dá tranco quando o outro para antes
  for (long i = 0; i < total; i++) {
    long resta = rampa;
    for (int k = 0; k < n; k++) if (i < quantos[k]) resta = min(resta, quantos[k] - 1 - i);
    embalo = min(embalo + 1, resta);
    const float v = rpm * (0.25f + 0.75f * embalo / rampa);
    for (int k = 0; k < n; k++) if (i < quantos[k]) digitalWrite(pinos[k], HIGH);
    delayMicroseconds(4);
    for (int k = 0; k < n; k++) digitalWrite(pinos[k], LOW);
    delayMicroseconds((uint32_t)(60000000.0f / (v * VOLTA)) - 4);
  }
}
inline void sentidoTorre(bool vai) { digitalWrite(TORRE_DIR, vai != (bool)TORRE_INVERTE); delayMicroseconds(5); }
inline void sentidoBomba(bool vai) { digitalWrite(BOMBA_DIR, vai != (bool)BOMBA_INVERTE); delayMicroseconds(5); }

// ---- Lâmina ----
inline bool noIma(int andar) { return digitalRead(HALL[andar]) == HALL_ATIVO; }
// Gira devagar até achar as duas bordas do ímã e volta para o meio: lâmina na fenda.
inline bool alinha(int andar) {
  const float devagar = 12;
  alinhada[andar] = false;
  if (!liga()) return false;
  sentidoBomba(true);
  long n = 0, largura = 0;
  while (noIma(andar)) { pulso(BOMBA_STEP[andar], devagar); if (++n > VOLTA / 2) return falha("O sensor hall nunca solta. Confira o resistor e o polo do ima."); }
  n = 0;
  while (!noIma(andar)) { pulso(BOMBA_STEP[andar], devagar); if (++n > VOLTA * 12 / 10) return falha("O sensor hall nao viu o ima em 1,2 volta."); }
  while (noIma(andar)) { pulso(BOMBA_STEP[andar], devagar); if (++largura > VOLTA / 4) return falha("Sinal do ima largo demais. Confira o sensor."); }
  sentidoBomba(false);
  for (long i = 0; i < largura / 2; i++) pulso(BOMBA_STEP[andar], devagar);
  sentidoBomba(true);
  alinhada[andar] = noIma(andar);
  return alinhada[andar] ? conferiu() : falha("A lamina nao parou no ima.");
}
inline bool todasAlinhadas() { for (int a = 0; a < ANDARES; a++) if (!alinhada[a]) return false; return true; }
inline bool alinhaTodas() { for (int a = 0; a < ANDARES; a++) if (!alinha(a)) return false; return true; }

// ---- Torre ----
inline bool noZero() { return digitalRead(ZERO) == LOW; }
inline void andaTorre(long n) {
  if (!n) return;
  const long q = labs(n);
  sentidoTorre(n > 0); pulsos(&TORRE_STEP, &q, 1, TORRE_RPM); torrePos += n;
}
// O sensor vê um dente da coroa em cada parada e um vão entre duas. Ele não evita perder passo: descobre e corrige.
inline int irLe() { int s = 0; for (int i = 0; i < 4; i++) s += analogReadMilliVolts(IR); return s / 4; }
// Com folga entre os dois limites, para o ruído não contar um dente duas vezes.
inline bool irDente(bool antes) {
  const long v = irLe(), faixa = (long)IR_VAO - IR_DENTE, meio = ((long)IR_VAO + IR_DENTE) / 2;
  const long corte = meio + (antes == (faixa > 0) ? 1 : -1) * labs(faixa) / 8;
  return faixa > 0 ? v < corte : v > corte;
}
// Anda devagar até a borda do dente. Devolve quantos micropassos andou, ou -1 se passou do limite.
inline long ateBorda(bool vai, bool quer, long limite) {
  sentidoTorre(vai);
  bool d = !quer;
  for (long n = 0; n <= limite; n++) {
    d = irDente(d);
    if (d == quer) { torrePos += vai ? n : -n; return n; }
    if (!vai && noZero()) { torrePos -= n; return -1; }     // chegou na chave: nunca passa dela
    pulso(TORRE_STEP, 15);
  }
  torrePos += vai ? limite : -limite;
  return -1;
}
// Acha o meio do dente que está em cima do sensor, em micropassos.
inline bool achaDente(long &meio) {
  if (!irDente(false)) {                                   // caiu no vão: volta até o dente anterior
    if (ateBorda(false, true, VAGA) < 0) return falha("O sensor da torre nao acha nenhum dente. Confira a distancia e os limites IR.");
  }
  if (ateBorda(false, false, VAGA) < 0) return falha("O sensor da torre ve dente o tempo todo. Repita o teste 10.");
  andaTorre(-TORRE_FOLGA);                                 // folga dos dentes: as duas bordas sao lidas indo para a frente
  if (ateBorda(true, true, VAGA) < 0) return falha("O dente sumiu. Confira o sensor da torre.");
  const long a = torrePos;
  if (ateBorda(true, false, VAGA) < 0) return falha("O dente nao termina. Repita o teste 10.");
  meio = (a + torrePos) / 2;
  return true;
}
// Só anda com todas as lâminas alinhadas: fora da fenda, elas quebrariam as bombas.
inline bool zera() {
  const float devagar = 20;
  torreSabe = false;
  if (!todasAlinhadas()) return falha("Alinhe as laminas antes de girar a torre.");
  if (!liga()) return false;
  sentidoTorre(true);
  for (long n = 0; noZero(); n++) { pulso(TORRE_STEP, devagar); if (n > VAGA) return falha("A chave de zero nao solta."); }
  sentidoTorre(false);
  for (long n = 0; !noZero(); n++) { pulso(TORRE_STEP, devagar); if (n > CURSO + VAGA) return falha("A chave de zero nao apareceu. Confira TORRE_INVERTE."); }
  if (!conferiu()) return false;
  torrePos = 0; torreSabe = true;
  return true;
}
// Anda contando os dentes que passam pelo sensor. Dentes de menos: o motor perdeu passo no caminho.
inline long andaContando(long n) {
  if (!n) return 0;
  sentidoTorre(n > 0);
  bool d = irDente(true); long dentes = 0;
  const long q = labs(n), rampa = max(1L, min(q / 2, VOLTA / 4));
  uint32_t proximo = micros();
  for (long i = 0; i < q; i++) {
    digitalWrite(TORRE_STEP, HIGH); delayMicroseconds(4); digitalWrite(TORRE_STEP, LOW);
    if (i % 8 == 0) { const bool v = irDente(d); if (v && !d) dentes++; d = v; }
    const float v = TORRE_RPM * (0.25f + 0.75f * min(rampa, min(i, q - 1 - i)) / rampa);
    proximo += (uint32_t)(60000000.0f / (v * VOLTA));
    const int32_t falta = (int32_t)(proximo - micros());
    if (falta > 0) delayMicroseconds(falta); else proximo = micros();   // a leitura demorou: nunca acelera para compensar
  }
  torrePos += n;
  return dentes;
}
// bomba: 1 a 10. Chega sempre pelo mesmo lado.
inline bool vaiPara(int bomba) {
  if (bomba < 1 || bomba > BOMBAS) return falha("As bombas vao de 1 a 10.");
  if (!todasAlinhadas() || !torreSabe) return falha("Alinhe e zere antes.");
  if (!liga()) return false;
  const long alvo = TORRE_ZERO + (bomba - 1) * VAGA;
#if TORRE_SENSOR
  if (bomba == 1) {                                        // no começo do curso quem confere é a chave de zero
    if (torrePos != alvo) { if (!zera()) return false; andaTorre(alvo); }
    return conferiu();
  }
  for (int tentativa = 0; tentativa < 2; tentativa++) {
    if (torrePos < TORRE_ZERO) andaTorre(TORRE_ZERO - torrePos);   // sai da chave de zero e fica em cima do dente 1
    const long vagas = labs(lround((float)(alvo - torrePos) / VAGA));
    const long dentes = andaContando(alvo - torrePos);
    if (!vagas) return conferiu();
    long meio = 0;
    if (!achaDente(meio)) {
      if (tentativa || !conferiu() || !zera()) { torreSabe = false; return false; }
      continue;
    }
    const long certo = meio - IR_DESVIO, erroPassos = certo - alvo;
    if (dentes == vagas && labs(erroPassos) < VAGA / 3) {
      if (labs(erroPassos) > 60) Serial.printf("Sensor: a torre estava %ld micropassos fora. Corrigido.\n", erroPassos);
      andaTorre(certo - TORRE_FOLGA - torrePos);
      andaTorre(certo - torrePos);
      torrePos = alvo;
      return conferiu();
    }
    Serial.printf("Sensor: contei %ld dentes e esperava %ld. Zerando a torre de novo.\n", dentes, vagas);
    if (!conferiu() || !zera()) return false;
  }
  torreSabe = false;
  return falha("A torre perdeu passo duas vezes seguidas. Veja se algo esta prendendo.");
#else
  if (alvo < torrePos) andaTorre(max(0L, alvo - TORRE_FOLGA) - torrePos);
  andaTorre(alvo - torrePos);
  return conferiu();
#endif
}

// ---- Dose ----
// ml[andar], todos na mesma posição da torre. Arredonda para meia volta, para a lâmina acabar na fenda.
// Devolve em ml[] o que de fato saiu, pela conta de ML_POR_VOLTA.
inline bool dosa(float *ml) {
  if (!torreSabe) return falha("Zere a torre antes.");
  int pinos[ANDARES]; long quantos[ANDARES]; int n = 0;
  for (int a = 0; a < ANDARES; a++) {
    const long meias = lround(max(0.0f, ml[a]) / ML_POR_VOLTA * 2);
    ml[a] = meias * ML_POR_VOLTA / 2;
    if (meias) { if (!alinhada[a]) return falha("Alinhe as laminas antes."); pinos[n] = BOMBA_STEP[a]; quantos[n++] = meias * VOLTA / 2 + LAMINA_FOLGA; }
  }
  if (!n) return true;
  if (!liga()) return false;
  sentidoBomba(true);
  pulsos(pinos, quantos, n, BOMBA_RPM);
  delay(150);
  sentidoBomba(false);
  for (int k = 0; k < n; k++) quantos[k] = LAMINA_FOLGA;
  pulsos(pinos, quantos, n, 12);
  sentidoBomba(true);
  for (int a = 0; a < ANDARES; a++) if (ml[a] > 0 && !noIma(a)) { alinhada[a] = false; return falha("O motor perdeu passo: a lamina saiu do lugar."); }
  return conferiu();
}

// ---- Monitor serial ----
inline String linha() {   // espera a pessoa digitar e apertar Enter
  String s;
  for (;;) {
    while (Serial.available()) { const char c = Serial.read(); if (c == '\n' || c == '\r') { s.trim(); if (s.length()) return s; } else s += c; }
    delay(10);
  }
}
inline void diz(bool certo, const char *texto) { if (certo) Serial.println(texto); else Serial.printf("ERRO: %s\n", erro); }

}  // namespace drinkai
