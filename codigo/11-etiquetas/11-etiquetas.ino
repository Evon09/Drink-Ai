// Teste 11: etiquetas dos frascos, opcionais. Não mexe em nenhum motor.
// Ligue a plaquinha CD74HC4067: VCC em 3V3 (nunca 5 V), S0 a S3 em 13, 14, 21 e 22, EN do andar 1 no 4, SIG no 34 com 10 kΩ para 3V3.
// Ponha e tire um frasco: a linha da vaga tem de mudar.
#include <DrinkAi.h>
#include <Etiquetas.h>

void setup() {
  Serial.begin(115200);
  delay(500);
  drinkai::prepara();
  etiquetas::prepara();
  Serial.println("\n== Teste 11: etiquetas ==");
}

void loop() {
  static int antes[3][BOMBAS];
  static bool primeira = true;
  for (int a = 0; a < ANDARES; a++) for (int v = 0; v < BOMBAS; v++) {
    const int c = etiquetas::le(a, v);
    if (!primeira && c == antes[a][v]) continue;
    antes[a][v] = c;
    Serial.printf("Andar %d, bomba %2d: ", a + 1, v + 1);
    if (c == etiquetas::VAZIO) Serial.println("sem frasco");
    else if (c == etiquetas::DEFEITO) Serial.printf("nao reconheci (%d mV). Limpe os contatos e meca o resistor.\n", etiquetas::mede(a, v));
    else Serial.printf("%s, resistor de %.0f ohms\n", etiquetas::SABOR[c], etiquetas::OHMS[c]);
  }
  primeira = false;
  delay(300);
}
