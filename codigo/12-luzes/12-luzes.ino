// Teste 12: a fita de LED da tampa Vaga-lumes, opcional. Não mexe em nenhum motor.
// Ponha LUZES em 1 no ajustes.h. A fita usa três pinos do soquete de espera, no alto da torre: 6 (GND), 7 (5 V) e 11 (dados).
// Ligue pela fonte de 12 V, com o cabo USB fora, ou pelo USB com o jumper dos 5 V fora e a fita desligada.
#include <DrinkAi.h>
using namespace drinkai;

void setup() {
  Serial.begin(115200);
  delay(500);
  prepara();
  Serial.printf("\n== Teste 12: luzes ==\nDados no GPIO %d, com %d andar(es)\n", BOMBA_STEP[ANDARES % 3], ANDARES);
  if (!LUZES) Serial.println("AVISO: LUZES esta em 0. Mude no ajustes.h.");
  Serial.println("Escreva: 1 a 10 acende a bomba, passeio segue uma torre de mentira, branco para medir os 5 V, festa, erro, apaga.");
}

void loop() {
  const String s = linha();
  const int n = s.toInt();
  if (n >= 1 && n <= BOMBAS) { luzes::serve(n, 1); Serial.printf("Bomba %d: os LEDs %d e %d\n", n, 2 * n - 1, 2 * n); }
  else if (s == "passeio") {
    for (int b : {10, 4, 7, 1}) {
      luzes::segue(b);
      const long alvo = TORRE_ZERO + (b - 1) * VAGA;
      while (torrePos != alvo) { torrePos += constrain(alvo - torrePos, -4L, 4L); delay(1); }
      luzes::serve(b, 1); delay(2500);
    }
    luzes::muda(luzes::PRONTO);
  }
  else if (s == "branco") { luzes::muda(luzes::BRANCO); Serial.println("Meca entre + e - da fita: de 3,7 a 4,3 V."); }
  else if (s == "festa") luzes::muda(luzes::FESTA);
  else if (s == "erro") luzes::muda(luzes::ERRO);
  else if (s == "apaga") luzes::muda(luzes::APAGADA);
  else Serial.println("Nao entendi.");
}
