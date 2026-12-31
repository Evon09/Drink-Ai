// Pinos e movimentos do DrinkAi. Tudo aqui para o programa até o movimento acabar.
#pragma once
#include <Arduino.h>
#include "ajustes.h"
#include "Luzes.h"

#if ANDARES < 1 || ANDARES > 3
#error "ANDARES tem de ser 1, 2 ou 3"
#endif

namespace drinkai {

// ---- Pinos ----
const int TORRE_STEP = 19, TORRE_DIR = 18;
const int BOMBA_STEP[3] = {26, 17, 16}, BOMBA_DIR = 25;
const int HALL[3] = {32, 35, 23};        // cada um com 10 kΩ para 3V3
const int ZERO = 33;                     // chave de zero, para o GND
const int IR = 36;                       // OUT do módulo HW-201, alimentado em 3V3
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

inline bool falha(const char *texto) { erro = texto; luzes::muda(luzes::ERRO); return false; }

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
  pinMode(IR, INPUT);
  desliga();
  if (LUZES) luzes::prepara(BOMBA_STEP[ANDARES % 3], &torrePos, TORRE_ZERO, VAGA);   // o STEP do andar que não existe leva os dados da fita
}

// ---- Pulsos ----
inline void pulso(int pino, float rpm) {
  digitalWrite(pino, HIGH); delayMicroseconds(4); digitalWrite(pino, LOW);
  delayMicroseconds((uint32_t)(60000000.0f / (rpm * VOLTA)) - 4);
}
// Move um ou mais motores juntos, com rampa. Cada um para quando chega na conta dele.
// Com pos, soma passo nela a cada pulso, para a luz saber onde a torre está no meio do caminho.
inline void pulsos(const int *pinos, const long *quantos, int n, float rpm, long *pos = nullptr, long passo = 1) {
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
    if (pos) *pos += passo;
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
  sentidoTorre(n > 0); pulsos(&TORRE_STEP, &q, 1, TORRE_RPM, &torrePos, n > 0 ? 1 : -1);
}
// O sensor olha a roda de seis dentes da bucha: o sinal troca um pouco antes de cada parada.
// Ele não evita perder passo: descobre e corrige.
// Cinco leituras iguais, para um ruído curto não valer. Se discordarem, fica o que era antes.
inline bool irDente(bool antes) {
  const int v = digitalRead(IR);
  for (int i = 0; i < 4; i++) { delayMicroseconds(15); if (digitalRead(IR) != v) return antes; }
  return v == IR_DENTE;
}
inline bool paradaNoDente(int bomba) { return bomba % 2 == 1; }     // dente nas ímpares, vão nas pares
inline long trocaDa(int bomba) {                                    // onde o sinal troca, chegando nesta bomba pela frente
  return TORRE_ZERO + (bomba - 1) * VAGA - (paradaNoDente(bomba) ? IR_ANTES_DENTE : IR_ANTES_VAO);
}
// Anda contando as trocas do sensor. Na borda o módulo pode piscar: só vale a troca que dura 40 micropassos.
// Com umaSo, para logo depois da primeira. Em onde[] ficam as posições, se couberem.
inline long andaLendo(long n, float rpm, bool umaSo = false, long *onde = nullptr, int cabem = 0) {
  if (!n) return 0;
  const long passo = n > 0 ? 1 : -1, q = labs(n), rampa = max(1L, min(q / 2, VOLTA / 4));
  sentidoTorre(n > 0);
  bool d = irDente(false); d = irDente(d);
  long trocas = 0, desde = 0; int seguidas = 0;
  uint32_t proximo = micros();
  for (long i = 0; i < q; i++) {
    if (n < 0 && noZero()) return -1;                               // chegou na chave: nunca passa dela
    digitalWrite(TORRE_STEP, HIGH); delayMicroseconds(4); digitalWrite(TORRE_STEP, LOW);
    torrePos += passo;
    if (i % 8 == 0) {
      if (irDente(d) == d) seguidas = 0;
      else {
        if (!seguidas) desde = torrePos;
        if (++seguidas == 5) {
          d = !d; seguidas = 0;
          if (onde && trocas < cabem) onde[trocas] = desde;
          trocas++;
          if (umaSo) return trocas;
        }
      }
    }
    const float v = rpm * (0.25f + 0.75f * min(rampa, min(i, q - 1 - i)) / rampa);
    proximo += (uint32_t)(60000000.0f / (v * VOLTA));
    const int32_t falta = (int32_t)(proximo - micros());
    if (falta > 0) delayMicroseconds(falta); else proximo = micros();   // a leitura demorou: nunca acelera para compensar
  }
  return trocas;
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
// bomba: 1 a 10. Chega sempre pelo mesmo lado.
inline bool vaiPara(int bomba) {
  if (bomba < 1 || bomba > BOMBAS) return falha("As bombas vao de 1 a 10.");
  if (!todasAlinhadas() || !torreSabe) return falha("Alinhe e zere antes.");
  if (!liga()) return false;
  const long alvo = TORRE_ZERO + (bomba - 1) * VAGA;
  luzes::segue(bomba);
#if TORRE_SENSOR
  if (bomba == 1) {                                        // no começo do curso quem confere é a chave de zero
    if (torrePos != alvo) { if (!zera()) return false; andaTorre(alvo); }
    return conferiu();
  }
  for (int tentativa = 0; tentativa < 2; tentativa++) {
    if (torrePos == alvo && irDente(!paradaNoDente(bomba)) == paradaNoDente(bomba)) return conferiu();
    if (torrePos < TORRE_ZERO) andaTorre(TORRE_ZERO - torrePos);   // sai da chave de zero e fica na bomba 1
    // 1. Vai depressa até um pouco antes da troca desta bomba, contando as trocas do caminho.
    const long borda = trocaDa(bomba), espera = borda - VAGA * 3 / 10;
    long previstas = 0;
    for (int b = 2; b <= BOMBAS; b++) if ((trocaDa(b) > torrePos) != (trocaDa(b) > espera)) previstas++;
    const long vistas = andaLendo(espera - torrePos, TORRE_RPM);
    // 2. Vai devagar até a troca desta bomba. Ela diz onde a torre está de verdade.
    long achei = 0;
    const bool antes = irDente(paradaNoDente(bomba));
    if (vistas == previstas && antes != paradaNoDente(bomba) && andaLendo(borda + VAGA / 4 - torrePos, 20, true, &achei, 1) == 1) {
      const long fora = achei - borda;
      if (labs(fora) > 60) Serial.printf("Sensor: a torre estava %ld micropassos fora. Corrigido.\n", fora);
      torrePos -= fora;
      andaLendo(max(0L, alvo - torrePos), 20);                     // 3. Os últimos 8 graus, devagar.
      if (torrePos > alvo) { andaTorre(alvo - TORRE_FOLGA - torrePos); andaTorre(alvo - torrePos); }
      if (irDente(!paradaNoDente(bomba)) == paradaNoDente(bomba)) return conferiu();
    }
    Serial.printf("Sensor: a torre nao chegou onde devia (trocas: %ld de %ld). Zerando de novo.\n", vistas, previstas);
    if (!conferiu() || !zera()) return false;
  }
  torreSabe = false;
  return falha("A torre se perdeu duas vezes seguidas. Veja se algo prende, ou repita o teste 10.");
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
  int pinos[ANDARES]; long quantos[ANDARES]; int n = 0; uint8_t quais = 0;
  for (int a = 0; a < ANDARES; a++) {
    const long meias = lround(max(0.0f, ml[a]) / ML_POR_VOLTA * 2);
    ml[a] = meias * ML_POR_VOLTA / 2;
    if (meias) { if (!alinhada[a]) return falha("Alinhe as laminas antes."); quais |= 1 << a; pinos[n] = BOMBA_STEP[a]; quantos[n++] = meias * VOLTA / 2 + LAMINA_FOLGA; }
  }
  if (!n) return true;
  if (!liga()) return false;
  luzes::serve(lround((torrePos - TORRE_ZERO) / (float)VAGA) + 1, quais);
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
