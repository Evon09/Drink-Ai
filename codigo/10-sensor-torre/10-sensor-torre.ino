// Teste 10: sensor infravermelho da torre. Ele lê a roda de seis dentes da bucha, embaixo da mesa.
// Ligue o módulo HW-201: VCC em 3V3 (nunca em 5 V), GND no GND e OUT no GPIO 36. Não vai resistor.
// Antes de montar: aponte o módulo para a roda, a 10 mm. A luz dele tem de acender no dente e apagar no vão.
// Deixe o trimpot no meio entre o ponto em que o dente apaga e o ponto em que o vão acende.
// As tampas estão fora: ponha um jumper no plugue CASCA e outro entre LAÇO e EN no soquete de espera.
// Faça com a torre na base e SEM as bombas. Aperte m para medir: o teste diz o que escrever em ajustes.h.
#include <DrinkAi.h>
using namespace drinkai;

void mede() {
  Serial.println("Alinhando e zerando...");
  if (!alinhaTodas() || !zera()) { diz(false, ""); return; }
  if (!andaTorre(TORRE_ZERO)) { diz(false, ""); return; }
  delay(100);
  const bool comeco = irDente(false);          // na bomba 1 tem de haver um dente na frente
  long onde[20];
  const long trocas = andaLendo(CURSO + 80, 20, false, onde, 20);   // passa um pouco da bomba 10, sem chegar no batente
  if (!conferiu()) { diz(false, ""); return; }
  Serial.printf("Trocas de sinal: %ld. O certo sao %d.\n", trocas, BOMBAS - 1);
  if (trocas == 0) {
    Serial.println(comeco ? "Ele ve dente o tempo todo: gire o trimpot para ver mais perto, e confira a fita preta no miolo da roda."
                          : "Ele ve vao o tempo todo: gire o trimpot para ver mais longe, e confira se as lampadas apontam para a roda.");
    return;
  }
  if (trocas != BOMBAS - 1) { Serial.println("Contagem errada. Mexa um pouco no trimpot, afaste os fios das lampadas e aperte m de novo."); return; }
  if (!comeco) {
    Serial.printf("O sinal deste modulo e ao contrario. Troque para #define IR_DENTE %s, grave e aperte m de novo.\n", IR_DENTE == LOW ? "HIGH" : "LOW");
    return;
  }
  long soma[2] = {0, 0}, menor[2] = {9999, 9999}, maior[2] = {-9999, -9999}; int quantas[2] = {0, 0};
  for (int b = 2; b <= BOMBAS; b++) {
    const long antes = TORRE_ZERO + (b - 1) * VAGA - onde[b - 2]; const int k = paradaNoDente(b);
    Serial.printf("bomba %d: troca para %s %ld micropassos antes\n", b, k ? "dente" : "vao", antes);
    soma[k] += antes; quantas[k]++; menor[k] = min(menor[k], antes); maior[k] = max(maior[k], antes);
  }
  if (min(menor[0], menor[1]) < 60 || max(maior[0], maior[1]) > 760) {
    Serial.println("A troca esta longe do lugar. Vao pequeno: alcance demais. Dente pequeno: alcance de menos. Ajuste o trimpot e aperte m de novo.");
    return;
  }
  if (max(maior[0] - menor[0], maior[1] - menor[1]) > 120) { Serial.println("As trocas variam demais. Veja se a torre roda sem prender e se a roda esta limpa."); return; }
  Serial.printf("Escreva em ajustes.h e grave de novo:\n#define TORRE_SENSOR 1\n#define IR_ANTES_DENTE %ld\n#define IR_ANTES_VAO %ld\n", soma[1] / quantas[1], soma[0] / quantas[0]);
}

void setup() {
  Serial.begin(115200);
  delay(500);
  prepara();
  Serial.println("\n== Teste 10: sensor da torre ==\nTire as bombas antes. m mede. Um numero de 1 a 10 leva a torre ate la.");
}

void loop() {
  static uint32_t antes = 0;
  if (millis() - antes > 1000) { antes = millis(); Serial.println(irDente(false) ? "sensor: dente" : "sensor: vao"); }
  if (!Serial.available()) return;
  const String s = linha();
  if (s == "m") { mede(); desliga(); return; }
  if (!torreSabe && !(alinhaTodas() && zera())) { diz(false, ""); return; }
  // Com TORRE_SENSOR em 1, segure a torre com a mão no meio do caminho: ela tem de perceber e corrigir.
  diz(vaiPara(s.toInt()), "Chegou.");
  desliga();
}
