// Teste 10: sensor infravermelho da torre. Ele lê os doze dentes embaixo da torre, um em cada parada.
// Ligue um TCRT5000: LED por 220 Ω em 3V3, receptor no GPIO 36 com 10 kΩ para 3V3, as outras duas pernas no GND.
// Faça com a torre na base e SEM as bombas. Aperte m para medir: o teste diz o que escrever em ajustes.h.
#include <DrinkAi.h>
using namespace drinkai;

void mede() {
  Serial.println("Alinhando e zerando...");
  if (!alinhaTodas() || !zera()) { diz(false, ""); return; }
  // No meio de cada parada está o dente; no meio do caminho, o vão.
  int dente[BOMBAS], vao[BOMBAS - 1];
  andaTorre(TORRE_ZERO);
  for (int b = 0; b < BOMBAS; b++) {
    delay(80); dente[b] = irLe();
    if (b == BOMBAS - 1) break;
    andaTorre(VAGA / 2); delay(80); vao[b] = irLe();
    andaTorre(VAGA / 2);
  }
  if (!conferiu()) { diz(false, ""); return; }
  int dMin = 9999, dMax = 0, vMin = 9999, vMax = 0; long dS = 0, vS = 0;
  for (int v : dente) { dMin = min(dMin, v); dMax = max(dMax, v); dS += v; }
  for (int v : vao) { vMin = min(vMin, v); vMax = max(vMax, v); vS += v; }
  Serial.printf("Dentes: %d a %d mV. Vaos: %d a %d mV.\n", dMin, dMax, vMin, vMax);
  const int folga = max(vMin - dMax, dMin - vMax);
  if (folga < 300) { Serial.println("Diferenca pequena demais. Deixe o sensor mais perto dos dentes, ou pinte de preto o fundo dos vaos."); return; }
  // Segunda parte: com a torre recém-zerada, onde fica o meio de cada dente? Só dá certo depois de escrever os dois limites.
#if TORRE_SENSOR
  if (!zera()) { diz(false, ""); return; }
  long soma = 0;
  for (int b = 1; b < BOMBAS - 1; b++) {
    const long alvo = TORRE_ZERO + b * VAGA; long meio = 0;
    andaTorre(alvo - TORRE_FOLGA - torrePos); andaTorre(alvo - torrePos);
    if (!achaDente(meio)) { diz(false, ""); return; }
    Serial.printf("bomba %d: %ld\n", b + 1, meio - alvo); soma += meio - alvo;
  }
  Serial.printf("Os numeros acima tem de ser parecidos. Escreva #define IR_DESVIO %ld\n", soma / (BOMBAS - 2));
  conferiu();
  return;
#endif
  Serial.printf("Escreva em ajustes.h:\n#define TORRE_SENSOR 1\n#define IR_DENTE %ld\n#define IR_VAO %ld\nGrave de novo e aperte m outra vez para achar o IR_DESVIO.\n", dS / BOMBAS, vS / (BOMBAS - 1));
}

void setup() {
  Serial.begin(115200);
  delay(500);
  prepara();
  Serial.println("\n== Teste 10: sensor da torre ==\nTire as bombas antes. m mede. Um numero de 1 a 10 leva a torre ate la.");
}

void loop() {
  static uint32_t antes = 0;
  if (millis() - antes > 1000) { antes = millis(); Serial.printf("sensor: %d mV\n", irLe()); }
  if (!Serial.available()) return;
  const String s = linha();
  if (s == "m") { mede(); return; }
  if (!torreSabe && !(alinhaTodas() && zera())) { diz(false, ""); return; }
  // Com TORRE_SENSOR em 1, segure a torre com a mão no meio do caminho: ela tem de perceber e corrigir.
  diz(vaiPara(s.toInt()), "Chegou.");
}
