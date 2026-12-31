// Teste 9: a máquina toda, com receitas. Troque os nomes e as quantidades pelas suas.
// Comandos: o número da receita, "encher", "lavar", "montagem" e "z".
#include <DrinkAi.h>
using namespace drinkai;

struct Parte { int andar, bomba; float ml; };          // andar 1 a 3, bomba 1 a 10
struct Receita { const char *nome; Parte partes[4]; };  // até 4 essências

const Receita RECEITAS[] = {
  {"Limao", {{1, 1, 4}}},
  {"Limao com hortela", {{1, 1, 3}, {1, 2, 1}}},
  {"Frutas vermelhas", {{1, 3, 3}, {1, 4, 2}}},
};
const int QUANTAS = sizeof(RECEITAS) / sizeof(RECEITAS[0]);
const float ENCHER_ML = 6;   // cerca do que cabe no tubo de uma bomba, do frasco até o copo
const float LAVAR_ML = 20;

void menu() {
  Serial.println("\nPonha o copo e escolha:");
  for (int i = 0; i < QUANTAS; i++) Serial.printf("  %d  %s\n", i + 1, RECEITAS[i].nome);
  Serial.println("  encher    enche os tubos\n  lavar     passa agua em todas as bombas\n  montagem  deixa pronta para por ou tirar um andar\n  z         alinha e zera de novo");
}

// Vai de posição em posição e junta os andares que usam a mesma, para acabar mais rápido
bool prepara(const Receita &r) {
  for (int b = 1; b <= BOMBAS; b++) {
    float ml[ANDARES] = {0}; bool tem = false;
    for (const Parte &p : r.partes) if (p.bomba == b && p.andar >= 1 && p.andar <= ANDARES) { ml[p.andar - 1] += p.ml; tem = true; }
    if (tem && !(vaiPara(b) && dosa(ml))) return false;
  }
  return true;
}
bool todas(float quanto) {
  for (int b = 1; b <= BOMBAS; b++) {
    float ml[ANDARES]; for (float &m : ml) m = quanto;
    Serial.printf("Posicao %d de %d\n", b, BOMBAS);
    if (!(vaiPara(b) && dosa(ml))) return false;
  }
  return true;
}
bool existe(const Receita &r) {
  for (const Parte &p : r.partes) if (p.bomba && p.andar > ANDARES) { Serial.printf("Esta receita usa o andar %d, e ANDARES esta em %d.\n", p.andar, ANDARES); return false; }
  return true;
}

void setup() {
  Serial.begin(115200);
  delay(500);
  drinkai::prepara();
  Serial.println("\n== DrinkAi ==\nAlinhando as laminas e zerando a torre...");
  diz(alinhaTodas() && zera(), "Pronto.");
  desliga();
  menu();
}

void loop() {
  const String s = linha();
  const int n = s.toInt();
  luzes::muda(luzes::ESPERA);   // com a tampa de luz: sai do vermelho, se o último pedido deu erro
  if (s == "z") diz(alinhaTodas() && zera(), "Pronto.");
  else if (s == "encher") diz(todas(ENCHER_ML), "Tubos cheios. Jogue fora o que caiu no copo.");
  else if (s == "lavar") diz(todas(LAVAR_ML), "Lavado. Repita com agua limpa.");
  else if (s == "montagem") diz(alinhaTodas() && zera() && vaiPara(1), "Pode tirar da tomada e mexer nos andares.");
  else if (n >= 1 && n <= QUANTAS) { if (existe(RECEITAS[n - 1])) { const bool certo = prepara(RECEITAS[n - 1]); if (certo) luzes::muda(luzes::PRONTO); diz(certo, "Pronto, pode beber."); } }
  else Serial.println("Nao entendi.");
  desliga();
  menu();
}
