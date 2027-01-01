// Teste 5: a chave de zero e o laço das tampas. Nenhum motor gira.
// O caminho é um só: GPIO 27, chave da casca, chave do topo, EN dos drivers. Ele só fecha com as duas apertadas.
// Certo: abrir qualquer tampa, ou soltar um conector, muda "fechado" para "ABERTO".
#include <DrinkAi.h>
using namespace drinkai;

void setup() {
  Serial.begin(115200);
  delay(500);
  prepara();
  Serial.println("\n== Teste 5: chaves ==");
}

void loop() {
  static int antes = -1;
  const int agora = lacoFechado() * 2 + noZero();
  if (agora != antes) {
    antes = agora;
    Serial.printf("Laco das tampas: %s   Chave de zero: %s\n", agora & 2 ? "fechado" : "ABERTO", agora & 1 ? "apertada" : "solta");
  }
  desliga();
  delay(50);
}
