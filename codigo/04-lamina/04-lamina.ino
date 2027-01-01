// Teste 4: motor da bomba do andar 1 com os dois ímãs e o sensor hall.
// Ligue: STEP no 26, DIR no 25, sensor no 32 com 10 kΩ para 3V3, EN no 27 com 4,7 kΩ para 3V3.
// Com a torre na bancada as tampas não existem: ponha um jumper no plugue CASCA e outro entre LAÇO e EN no soquete de espera.
// Faça com a torre fora da máquina. Certo: a lâmina para sempre na mesma posição.
#include <DrinkAi.h>
using namespace drinkai;

void setup() {
  Serial.begin(115200);
  delay(500);
  prepara();
  Serial.println("\n== Teste 4: lamina e sensor ==\nAperte Enter com qualquer letra para alinhar.");
}

void loop() {
  static uint32_t antes = 0;
  if (millis() - antes > 500) { antes = millis(); Serial.println(noIma(0) ? "sensor: IMA" : "sensor: nada"); }
  if (!Serial.available()) return;
  linha();
  diz(alinha(0), "Alinhada. Marque a posicao com caneta e repita: tem de parar no mesmo lugar.");
  desliga();
  delay(1500);
}
