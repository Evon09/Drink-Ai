// Teste 3: uma bomba na bancada, para medir quantos ml saem por volta.
// Ligue como no teste 2: STEP no 19, DIR no 18. Encaixe a lâmina do motor na fenda da bomba.
// Escreva quantas voltas quer e aperte Enter. Número negativo gira ao contrário.
//
// Para medir: ponha um copo na balança, encha o tubo, zere a balança e peça 20 voltas de água.
// Divida os gramas por 20 e ponha o resultado em ML_POR_VOLTA, no ajustes.h.
#include <DrinkAi.h>
using namespace drinkai;

void setup() {
  Serial.begin(115200);
  delay(500);
  pinMode(TORRE_STEP, OUTPUT);
  pinMode(TORRE_DIR, OUTPUT);
  Serial.println("\n== Teste 3: bomba ==\nQuantas voltas? (exemplo: 20)");
}

void loop() {
  const float voltas = linha().toFloat();
  if (voltas == 0 || fabs(voltas) > 200) { Serial.println("Escreva um numero de voltas, ate 200."); return; }
  const long n = lround(fabs(voltas) * VOLTA);
  digitalWrite(TORRE_DIR, (voltas > 0) != (bool)BOMBA_INVERTE);
  delay(5);
  const uint32_t t = millis();
  pulsos(&TORRE_STEP, &n, 1, BOMBA_RPM);
  Serial.printf("Foram %.1f voltas em %.1f s. Pesou quanto? Divida os gramas por %.1f.\n", fabs(voltas), (millis() - t) / 1000.0, fabs(voltas));
}
