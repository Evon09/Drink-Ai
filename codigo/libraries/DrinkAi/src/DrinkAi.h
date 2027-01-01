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
inline long meioIma[3] = {0, 0, 0};      // micropassos da borda do ímã até o meio, medidos ao alinhar
inline bool torreSabe = false;           // já passou pela chave de zero?
inline long torrePos = 0;                // micropassos a partir da chave de zero
inline const char *erro = "";

// ---- Liga e desliga ----
// O pino do laço só sabe puxar para baixo ou soltar. Em baixo: motores ligados, se as tampas estiverem fechadas.
// Solto, com tudo fechado, o resistor do EN leva o fio para cima. Aberto, ele fica em baixo.
inline bool parou = false;               // o último movimento foi interrompido?
inline bool vigiando = true;             // o teste 3 desliga, se o driver estiver sozinho na bancada
inline void desliga() { digitalWrite(LACO, HIGH); }
inline void esquece() { torreSabe = false; for (bool &a : alinhada) a = false; }
inline bool falha(const char *texto) { erro = texto; desliga(); luzes::muda(luzes::ERRO); return false; }   // todo erro solta os motores
inline bool lacoFechado() { desliga(); delay(3); return digitalRead(LACO) == HIGH; }
inline bool liga() {
  parou = false;
  if (!lacoFechado()) { esquece(); return falha("Tampa aberta ou conector solto: os motores ficam desligados."); }
  digitalWrite(LACO, LOW);
  delay(5);
  return true;
}
// Chame a cada pulso. A cada 32 solta o laço por 8 microssegundos, só para ler: os motores nem sentem.
// Três leituras abertas seguidas, uns 30 ms, e tudo para. Fechar a tampa não faz os motores voltarem: é preciso mandar de novo.
// Escrever p e Enter no monitor também para.
inline bool vigia() {
  static uint8_t conta = 0, abertas = 0;
  if (parou) return false;
  if (++conta % 32) return true;
  while (Serial.available()) { const char c = Serial.read(); if (c == 'p' || c == 'P') { parou = true; esquece(); return falha("Parado a pedido. Alinhe e zere de novo."); } }
  if (!vigiando) return true;
  digitalWrite(LACO, HIGH); delayMicroseconds(8);
  const bool fechado = digitalRead(LACO) == HIGH;
  digitalWrite(LACO, LOW); delayMicroseconds(2);
  abertas = fechado ? 0 : abertas + 1;
  if (abertas < 3) return true;
  abertas = 0; parou = true; esquece();
  return falha("Abriram a maquina no meio do movimento. Feche, e depois alinhe e zere de novo.");
}
// Chame depois de mover: se abriram no meio, a posição se perdeu.
inline bool conferiu() {
  if (parou) return false;
  if (lacoFechado()) { digitalWrite(LACO, LOW); return true; }
  esquece();
  return falha("Abriram a maquina no meio do movimento. Feche, e depois alinhe e zere de novo.");
}

inline void prepara() {
  // O laço nasce solto, com os motores desligados: primeiro entrada, depois o nível, só então saída.
  pinMode(LACO, INPUT_PULLDOWN); digitalWrite(LACO, HIGH); pinMode(LACO, OUTPUT_OPEN_DRAIN | PULLDOWN);
  pinMode(TORRE_STEP, OUTPUT); pinMode(TORRE_DIR, OUTPUT); pinMode(BOMBA_DIR, OUTPUT);
  for (int a = 0; a < 3; a++) { pinMode(BOMBA_STEP[a], OUTPUT); digitalWrite(BOMBA_STEP[a], LOW); }
  for (int a = 0; a < 3; a++) pinMode(HALL[a], INPUT);
  digitalWrite(TORRE_STEP, LOW);
  pinMode(ZERO, INPUT_PULLUP);
  pinMode(IR, INPUT);
  if (LUZES) luzes::prepara(BOMBA_STEP[ANDARES % 3], &torrePos, TORRE_ZERO, VAGA);   // o STEP do andar que não existe leva os dados da fita
}

// ---- Pulsos ----
inline void pulso(int pino, float rpm) {
  digitalWrite(pino, HIGH); delayMicroseconds(4); digitalWrite(pino, LOW);
  delayMicroseconds((uint32_t)(60000000.0f / (rpm * VOLTA)) - 4);
}
// Move um ou mais motores juntos, com rampa. Cada um para quando chega na conta dele.
// cada(i) roda a cada pulso e responde se pode continuar. Devolve false se algo mandou parar.
template <class F> inline bool pulsos(const int *pinos, const long *quantos, int n, float rpm, F cada) {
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
    if (!cada(i) || !vigia()) return false;
    delayMicroseconds((uint32_t)(60000000.0f / (v * VOLTA)) - 4);
  }
  return true;
}
inline bool pulsos(const int *pinos, const long *quantos, int n, float rpm) { return pulsos(pinos, quantos, n, rpm, [](long) { return true; }); }
inline void sentidoTorre(bool vai) { digitalWrite(TORRE_DIR, vai != (bool)TORRE_INVERTE); delayMicroseconds(5); }
inline void sentidoBomba(bool vai) { digitalWrite(BOMBA_DIR, vai != (bool)BOMBA_INVERTE); delayMicroseconds(5); }

// ---- Lâmina ----
inline bool noIma(int andar) { return digitalRead(HALL[andar]) == HALL_ATIVO; }
// Acha as duas bordas do ímã, girando devagar e sempre para a frente, e volta para o meio: lâmina na fenda.
// Se já está em cima do ímã, só recua até a borda: gira poucos graus em vez de meia volta.
inline bool alinha(int andar) {
  const float devagar = 12;
  alinhada[andar] = false;
  if (!liga()) return false;
  long n = 0, largura = 0;
  sentidoBomba(false);
  while (noIma(andar)) { pulso(BOMBA_STEP[andar], devagar); if (!vigia()) return false; if (++n > VOLTA / 4) return falha("O sensor hall nunca solta. Confira o resistor e o polo do ima."); }
  if (n) for (int i = 0; i < 40; i++) pulso(BOMBA_STEP[andar], devagar);   // tira a folga do sensor antes de voltar
  sentidoBomba(true);
  n = 0;
  while (!noIma(andar)) { pulso(BOMBA_STEP[andar], devagar); if (!vigia()) return false; if (++n > VOLTA * 12 / 10) return falha("O sensor hall nao viu o ima em 1,2 volta. Motor parado, ima com o polo trocado ou sensor solto."); }
  while (noIma(andar)) { pulso(BOMBA_STEP[andar], devagar); if (!vigia()) return false; if (++largura > VOLTA / 4) return falha("Sinal do ima largo demais. Confira o sensor."); }
  sentidoBomba(false);
  for (long i = 0; i < largura / 2 + LAMINA_FOLGA; i++) { pulso(BOMBA_STEP[andar], devagar); if (!vigia()) return false; }
  sentidoBomba(true);
  for (long i = 0; i < LAMINA_FOLGA; i++) { pulso(BOMBA_STEP[andar], devagar); if (!vigia()) return false; }   // passa e volta: fica solta no meio da fenda
  if (!noIma(andar)) return falha("A lamina nao parou no ima.");
  alinhada[andar] = true; meioIma[andar] = largura / 2;
  return conferiu();
}
inline bool todasAlinhadas() { for (int a = 0; a < ANDARES; a++) if (!alinhada[a]) return false; return true; }
inline bool alinhaTodas() { for (int a = 0; a < ANDARES; a++) if (!alinha(a)) return false; return true; }

// ---- Torre ----
inline bool noZero() { return digitalRead(ZERO) == LOW; }
inline bool andaTorre(long n) {
  if (!n) return true;
  const long q = labs(n), passo = n > 0 ? 1 : -1;
  sentidoTorre(n > 0);
  return pulsos(&TORRE_STEP, &q, 1, TORRE_RPM, [passo](long) { torrePos += passo; return true; });   // torrePos anda junto, para a luz saber onde a torre está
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
    if (!vigia()) return -1;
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
  for (long n = 0; noZero(); n++) { pulso(TORRE_STEP, devagar); if (!vigia()) return false; if (n > VAGA) return falha("A chave de zero nao solta."); }
  sentidoTorre(false);
  for (long n = 0; !noZero(); n++) { pulso(TORRE_STEP, devagar); if (!vigia()) return false; if (n > CURSO + VAGA) return falha("A chave de zero nao apareceu. Confira TORRE_INVERTE."); }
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
    if (torrePos != alvo) { if (!zera()) return false; if (!andaTorre(alvo)) return false; }
    return conferiu();
  }
  for (int tentativa = 0; tentativa < 2; tentativa++) {
    if (torrePos == alvo && irDente(!paradaNoDente(bomba)) == paradaNoDente(bomba)) return conferiu();
    if (torrePos < TORRE_ZERO && !andaTorre(TORRE_ZERO - torrePos)) return false;   // sai da chave de zero e fica na bomba 1
    // 1. Vai depressa até um pouco antes da troca desta bomba, contando as trocas do caminho.
    const long borda = trocaDa(bomba), espera = borda - VAGA * 3 / 10;
    long previstas = 0;
    for (int b = 2; b <= BOMBAS; b++) if ((trocaDa(b) > torrePos) != (trocaDa(b) > espera)) previstas++;
    const long vistas = andaLendo(espera - torrePos, TORRE_RPM);
    if (parou) return false;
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
    if (parou) return false;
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
// Os dois ímãs passam pelo sensor a cada volta. Se não passarem todos, o motor não girou como devia, e isso é erro, não dose.
inline bool dosa(float *ml) {
  if (!torreSabe) return falha("Zere a torre antes.");
  int pinos[ANDARES], de[ANDARES], n = 0; long quantos[ANDARES]; uint8_t quais = 0;
  for (int a = 0; a < ANDARES; a++) {
    if (!(ml[a] >= 0 && ml[a] <= DOSE_MAXIMA)) return falha("Dose fora do limite. Veja DOSE_MAXIMA no ajustes.h.");
    const long meias = lround(ml[a] / ML_POR_VOLTA * 2);
    if (ml[a] > 0 && !meias) return falha("Dose pequena demais: o minimo e meia volta da bomba.");
    ml[a] = meias * ML_POR_VOLTA / 2;
    if (meias) { if (!alinhada[a]) return falha("Alinhe as laminas antes."); quais |= 1 << a; pinos[n] = BOMBA_STEP[a]; de[n] = a; quantos[n++] = meias * VOLTA / 2 + LAMINA_FOLGA; }
  }
  if (!n) return true;
  if (!liga()) return false;
  luzes::serve(lround((torrePos - TORRE_ZERO) / (float)VAGA) + 1, quais);
  sentidoBomba(true);
  long passou[ANDARES] = {0}, fora[ANDARES] = {0}; int firme[ANDARES] = {0}; bool em[ANDARES];
  for (int k = 0; k < n; k++) { em[k] = true; alinhada[de[k]] = false; }   // até provar o contrário
  bool travou = false;
  const bool foi = pulsos(pinos, quantos, n, BOMBA_RPM, [&](long i) {
    if (i % 8) return true;
    for (int k = 0; k < n; k++) {
      if (noIma(de[k]) == em[k]) firme[k] = 0;
      else if (++firme[k] == 3) { em[k] = !em[k]; firme[k] = 0; if (em[k]) fora[k] = i - 16 - (++passou[k] * VOLTA / 2 - meioIma[de[k]]); }   // três leituras iguais, para um ruído não contar
      if (i < quantos[k] && i > (passou[k] + 1) * VOLTA / 2 + VOLTA / 4) travou = true;     // já era hora do próximo ímã
    }
    return !travou;
  });
  if (travou) return falha("O motor da bomba nao girou como devia. Essa dose nao conta: jogue fora e veja a bomba e o driver.");
  if (!foi) return false;
  delay(150);
  sentidoBomba(false);
  for (int k = 0; k < n; k++) quantos[k] = LAMINA_FOLGA;
  if (!pulsos(pinos, quantos, n, 12)) return false;
  sentidoBomba(true);
  for (int k = 0; k < n; k++) {
    const long meias = lround(ml[de[k]] / ML_POR_VOLTA * 2);
    if (passou[k] != meias || !noIma(de[k])) return falha("O motor perdeu passo: a dose saiu errada e a lamina saiu do lugar. Alinhe de novo.");
    alinhada[de[k]] = true;
  }
  if (!conferiu()) return false;
  // Ímã fora da hora por pouco: a dose vale, mas a lâmina ficou torta. Endireita antes de a torre sair daqui.
  for (int k = 0; k < n; k++) if (labs(fora[k]) > 40) {
    Serial.printf("Andar %d: o motor escorregou %ld micropassos. Alinhando de novo.\n", de[k] + 1, fora[k]);
    if (!alinha(de[k])) return false;
  }
  return true;
}

// ---- Monitor serial ----
inline String linha() {   // espera a pessoa digitar e apertar Enter. 2,5 e 2.5 valem o mesmo
  String s;
  for (;;) {
    while (Serial.available()) { const char c = Serial.read(); if (c == '\n' || c == '\r') { s.trim(); if (s.length()) return s; } else s += c == ',' ? '.' : c; }
    if (vigiando && torreSabe && !lacoFechado()) { esquece(); Serial.println("Abriram a maquina. Depois de fechar, alinhe e zere de novo."); }
    delay(10);
  }
}
inline void diz(bool certo, const char *texto) { if (certo) Serial.println(texto); else Serial.printf("ERRO: %s\n", erro); }

}  // namespace drinkai
