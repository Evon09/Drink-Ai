// Teste 7: um andar completo, só com água. Escreva a bomba e os ml: "3 5" é a bomba 3 com 5 ml. p e Enter para no meio.
// A primeira dose de cada bomba enche o tubo: até 3 ml não chegam ao copo. Peça "3 4" uma vez antes de medir.
#include <DrinkAi.h>
using namespace drinkai;

void setup() {
  Serial.begin(115200);
  delay(500);
  prepara();
  Serial.println("\n== Teste 7: um andar ==\nPonha um copo. Escreva z para comecar.");
}

void loop() {
  const String s = linha();
  if (s == "z") { diz(alinhaTodas() && zera(), "Pronto. Escreva a bomba e os ml, como: 3 5"); desliga(); return; }
  int bomba = 0; float quer = 0;
  if (sscanf(s.c_str(), "%d %f", &bomba, &quer) != 2 || quer <= 0 || quer > 50) { Serial.println("Assim: 3 5  (bomba 3, 5 ml, ate 50)"); return; }
  float ml[ANDARES] = {quer};
  if (vaiPara(bomba) && dosa(ml)) Serial.printf("Bomba %d: %.2f ml pela conta. Pese e compare.\n", bomba, ml[0]);
  else diz(false, "");
  desliga();
}
