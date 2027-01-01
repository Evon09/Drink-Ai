// Teste 8: dois ou três andares ao mesmo tempo, só com água. Ponha ANDARES em 2 ou 3 no ajustes.h.
// Escreva a posição e os ml de cada andar: "3 5 2" é a posição 3, 5 ml no andar 1 e 2 ml no andar 2. p e Enter para no meio.
#include <DrinkAi.h>
using namespace drinkai;

void setup() {
  Serial.begin(115200);
  delay(500);
  prepara();
  Serial.printf("\n== Teste 8: %d andar(es) ==\n", ANDARES);
  if (ANDARES < 2) Serial.println("AVISO: ANDARES esta em 1. Mude no ajustes.h.");
  Serial.println("Ponha um copo. Escreva z para comecar.");
}

void loop() {
  const String s = linha();
  if (s == "z") { diz(alinhaTodas() && zera(), "Pronto. Escreva a posicao e os ml de cada andar, como: 3 5 2"); desliga(); return; }
  int vaga = 0; float q[3] = {0, 0, 0}, ml[ANDARES];
  if (sscanf(s.c_str(), "%d %f %f %f", &vaga, &q[0], &q[1], &q[2]) < 2) { Serial.println("Assim: 3 5 2"); return; }
  for (int a = 0; a < ANDARES; a++) ml[a] = constrain(q[a], 0.0f, 50.0f);
  if (vaiPara(vaga) && dosa(ml)) for (int a = 0; a < ANDARES; a++) Serial.printf("Andar %d: %.2f ml pela conta\n", a + 1, ml[a]);
  else diz(false, "");
  desliga();
}
