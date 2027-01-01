// Teste 3: uma bomba na bancada, para medir quantos ml saem por volta.
// Ligue como no teste 2: STEP no 19, DIR no 18. Encaixe a lâmina do motor na fenda da bomba.
// Na placa principal, os mesmos dois jumpers do teste 2: no plugue CASCA e entre LAÇO e EN.
// Escreva quantas voltas quer e aperte Enter. Número negativo gira ao contrário. p e Enter para no meio.
//
// Para medir: ponha um copo na balança, encha o tubo, zere a balança e peça 20 voltas de água.
// Divida os gramas por 20 e ponha o resultado em ML_POR_VOLTA, no ajustes.h.
#include <DrinkAi.h>
using namespace drinkai;

void setup() {
  Serial.begin(115200);
  delay(500);
  prepara();
  vigiando = lacoFechado();   // com o driver sozinho na bancada não há laço para vigiar
  Serial.println(vigiando ? "\nLaco fechado: motor liberado." : "\nLaco aberto. Driver sozinho na bancada: tudo certo. Na placa principal: faltam os dois jumpers, e o motor nao gira.");
  Serial.println("\n== Teste 3: bomba ==\nQuantas voltas? (exemplo: 20)");
}

void loop() {
  const float voltas = linha().toFloat();
  if (voltas == 0 || fabs(voltas) > 200) { Serial.println("Escreva um numero de voltas, ate 200."); return; }
  const long n = lround(fabs(voltas) * VOLTA);
  digitalWrite(TORRE_DIR, (voltas > 0) != (bool)BOMBA_INVERTE);
  parou = false;
  digitalWrite(LACO, LOW);    // liga o driver, se o EN dele estiver no laço
  delay(5);
  const uint32_t t = millis();
  const bool foi = pulsos(&TORRE_STEP, &n, 1, BOMBA_RPM);
  desliga();
  if (!foi) { diz(false, ""); return; }
  Serial.printf("Foram %.1f voltas em %.1f s. Pesou quanto? Divida os gramas por %.1f.\n", fabs(voltas), (millis() - t) / 1000.0, fabs(voltas));
}
