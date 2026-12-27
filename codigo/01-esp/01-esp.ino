// Teste 1: só o ESP32, sem nada ligado nele.
// Certo: o LED azul da placa pisca e o monitor serial mostra o chip.
// Placa: ESP32 Dev Module. Monitor em 115200.

const int LED = 2;  // em algumas placas não existe LED no GPIO 2: nesse caso, olhe só o monitor

void setup() {
  Serial.begin(115200);
  delay(500);
  pinMode(LED, OUTPUT);
  Serial.println("\n== Teste 1: ESP32 ==");
  Serial.printf("Chip %s, %d nucleos, %lu MHz\n", ESP.getChipModel(), ESP.getChipCores(), (unsigned long)ESP.getCpuFreqMHz());
  if (ESP.getPsramSize() > 0) Serial.println("AVISO: esta placa parece ser WROVER. Os GPIO 16 e 17 podem estar ocupados, e o andar 2 usa o 17.");
  Serial.println("TUDO CERTO. Pode ir para o teste 2.");
}

void loop() {
  digitalWrite(LED, !digitalRead(LED));
  delay(500);
}
