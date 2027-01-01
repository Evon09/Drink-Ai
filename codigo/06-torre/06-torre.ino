// Teste 6: a torre, sem bombas montadas. Alinha as lâminas, acha o zero e vai até a bomba pedida.
// Escreva de 1 a 10. Escreva z para zerar de novo, ou +50 e -50 para andar um pouquinho.
// Se a lâmina parar torta em relação à fenda, some os pouquinhos e ponha em TORRE_ZERO.
// As tampas estão fora: ponha um jumper no plugue CASCA e outro entre LAÇO e EN no soquete de espera. Mão longe da torre.
// p e Enter para no meio. Entre um pedido e outro os motores ficam soltos.
#include <DrinkAi.h>
using namespace drinkai;

long ajuste = 0;

void comeca() {
  ajuste = 0;
  Serial.println("Alinhando e zerando...");
  diz(alinhaTodas() && zera(), "Pronto. Qual bomba, de 1 a 10?");
  desliga();
}

void setup() {
  Serial.begin(115200);
  delay(500);
  prepara();
  Serial.println("\n== Teste 6: torre ==\nTire as bombas antes. Aperte z e Enter para comecar.");
}

void loop() {
  const String s = linha();
  if (s == "z") return comeca();
  if (s[0] == '+' || s[0] == '-') {
    const long n = constrain(s.toInt(), -200, 200);
    if (!torreSabe) { Serial.println("Aperte z primeiro."); return; }
    if (torrePos + n < 0 || torrePos + n > TORRE_ZERO + CURSO + 150) { Serial.println("Passaria do fim do curso."); return; }
    if (!liga()) { diz(false, ""); return; }
    if (!andaTorre(n)) { diz(false, ""); return; }
    desliga();
    ajuste += n;
    Serial.printf("Somou %ld. TORRE_ZERO deve ser %ld.\n", ajuste, (long)TORRE_ZERO + ajuste);
    return;
  }
  ajuste = 0;
  diz(vaiPara(s.toInt()), "Chegou.");
  desliga();
}
