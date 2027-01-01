// Teste 2: um motor NEMA17 com um DRV8825. Serve para testar o motor e regular o driver.
// ESP32 + DRV8825, nos mesmos pinos do driver da torre.
// Gira 1 volta para um lado, pausa, 1 volta para o outro, e repete.
//
// Ligacao:
//   GPIO19 -> STEP      GPIO18 -> DIR      EN -> GPIO27, ou solto com o driver sozinho na bancada
//   3V3    -> RST e SLP (os dois; sem isso o driver fica dormindo)
//   GND do ESP32 -> GND logico do DRV8825 (terra comum com a fonte do motor)
//   VMOT/GND -> fonte do motor (8,2 a 45 V), com capacitor de 100 uF ou mais
//   M2 -> 3V3, M0 e M1 soltos = 1/16 de passo (mais suave e silencioso)
//
// Na placa principal do DrinkAi o EN passa pelas tampas. Sem elas o motor nao gira, e isso esta certo.
// Para testar so a placa, feche o caminho com dois jumpers: um no plugue CASCA e outro entre LACO e EN (vias 8 e 9) do plugue ANDARES.
// Tire os dois depois.

const int PINO_STEP = 19;
const int PINO_DIR  = 18;
const int PINO_EN   = 27;  // na placa principal, GPIO 27. Com o EN solto na bancada, este pino nao faz falta

const int PASSOS_POR_VOLTA = 200;  // motor de 1,8 grau
const int MICROPASSO       = 16;   // M2 no 3V3, M0 e M1 soltos = 1/16

const float RPM_INICIAL = 20;
const float RPM_MAXIMA  = 60;
const unsigned long PAUSA_MS = 2000;

const long PASSOS_VOLTA = (long)PASSOS_POR_VOLTA * MICROPASSO;

void ligarDriver(bool ligado) {
  if (PINO_EN >= 0) digitalWrite(PINO_EN, ligado ? LOW : HIGH);
}

void girar(long passos, bool sentido) {
  digitalWrite(PINO_DIR, sentido ? HIGH : LOW);
  ligarDriver(true);
  delay(5);

  // Acelera no primeiro quarto do movimento e freia no ultimo
  const long rampa = max(1L, passos / 4);

  for (long i = 0; i < passos; i++) {
    long distancia = min(i, passos - 1 - i);
    float fator = min(1.0f, (float)distancia / rampa);
    float rpm = RPM_INICIAL + (RPM_MAXIMA - RPM_INICIAL) * fator;
    unsigned long periodoUs = 60000000.0f / (rpm * PASSOS_VOLTA);

    digitalWrite(PINO_STEP, HIGH);
    delayMicroseconds(5);  // o DRV8825 exige no minimo 1,9 us
    digitalWrite(PINO_STEP, LOW);
    delayMicroseconds(periodoUs - 5);
  }

  delay(50);
  ligarDriver(false);  // com EN ligado, solta o motor na pausa para nao esquentar
}

void setup() {
  if (PINO_EN >= 0) pinMode(PINO_EN, OUTPUT);
  ligarDriver(false);
  pinMode(PINO_STEP, OUTPUT);
  pinMode(PINO_DIR, OUTPUT);
  digitalWrite(PINO_STEP, LOW);

  Serial.begin(115200);
  delay(1000);
  Serial.println();
  Serial.printf("Teste DRV8825: STEP=%d DIR=%d EN=%d\n", PINO_STEP, PINO_DIR, PINO_EN);
  Serial.println("O motor comeca em 3 segundos...");
  delay(3000);
}

void loop() {
  Serial.println("Girando 1 volta (DIR = HIGH)");
  girar(PASSOS_VOLTA, true);
  delay(PAUSA_MS);

  Serial.println("Girando 1 volta (DIR = LOW)");
  girar(PASSOS_VOLTA, false);
  delay(PAUSA_MS);
}
