// Teste 9: a máquina toda, com receitas. Troque os nomes e as quantidades pelas suas.
// Comandos: o número da receita, "encher", "encher 3", "lavar", "montagem" e "z". p e Enter para no meio.
// Ele lembra quais tubos já estão cheios, mesmo desligado da tomada: com o tubo vazio, até 3 ml da dose não chegariam ao copo.
#include <DrinkAi.h>
#include <Preferences.h>
using namespace drinkai;

struct Parte { int andar, bomba; float ml; };          // andar 1 a 3, bomba 1 a 10
struct Receita { const char *nome; Parte partes[4]; };  // até 4 essências

const Receita RECEITAS[] = {
  {"Limao", {{1, 1, 4}}},
  {"Limao com hortela", {{1, 1, 3}, {1, 2, 1}}},
  {"Frutas vermelhas", {{1, 3, 3}, {1, 4, 2}}},
};
const int QUANTAS = sizeof(RECEITAS) / sizeof(RECEITAS[0]);
const float LAVAR_ML = 20;

void menu() {
  Serial.println("\nPonha o copo e escolha:");
  for (int i = 0; i < QUANTAS; i++) Serial.printf("  %d  %s\n", i + 1, RECEITAS[i].nome);
  Serial.println("  encher    enche todos os tubos (encher 3: so os da posicao 3)\n  lavar     passa agua em todas as bombas\n  montagem  deixa pronta para por ou tirar um andar\n  z         alinha e zera de novo");
}

// Um bit por bomba: o tubo dela está cheio de essência até o copo?
Preferences memoria;
uint16_t cheio[3];
void lembra(int andar, int bomba, bool sim) {
  uint16_t &c = cheio[andar]; const uint16_t novo = sim ? c | 1 << (bomba - 1) : c & ~(1 << (bomba - 1));
  if (novo != c) { c = novo; memoria.putBytes("cheio", cheio, sizeof cheio); }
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
// De uma posição até outra, todos os andares. Depois de encher, o tubo fica marcado como cheio; depois de lavar, como vazio.
bool todas(float quanto, bool essencia, int de = 1, int ate = BOMBAS) {
  for (int b = de; b <= ate; b++) {
    float ml[ANDARES]; for (float &m : ml) m = quanto;
    Serial.printf("Posicao %d de %d\n", b, BOMBAS);
    for (int a = 0; a < ANDARES; a++) lembra(a, b, false);
    if (!(vaiPara(b) && dosa(ml))) return false;
    for (int a = 0; a < ANDARES; a++) lembra(a, b, essencia);
  }
  return true;
}
bool existe(const Receita &r) {
  for (const Parte &p : r.partes) if (p.bomba && p.andar > ANDARES) { Serial.printf("Esta receita usa o andar %d, e ANDARES esta em %d.\n", p.andar, ANDARES); return false; }
  for (const Parte &p : r.partes) if (p.bomba && !(cheio[p.andar - 1] >> (p.bomba - 1) & 1)) { Serial.printf("O tubo da bomba %d, andar %d, esta vazio. Ponha outro copo e escreva: encher %d\n", p.bomba, p.andar, p.bomba); return false; }
  return true;
}

void setup() {
  Serial.begin(115200);
  delay(500);
  drinkai::prepara();
  memoria.begin("drinkai");
  memoria.getBytes("cheio", cheio, sizeof cheio);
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
  else if (s == "encher") diz(todas(TUBO_ML, true), "Tubos cheios. Jogue fora o que caiu no copo.");
  else if (s.startsWith("encher ")) {
    const int b = s.substring(7).toInt();
    if (b < 1 || b > BOMBAS) Serial.println("Assim: encher 3");
    else diz(todas(TUBO_ML, true, b, b), "Tubo cheio. Jogue fora o que caiu no copo.");
  }
  else if (s == "lavar") diz(todas(LAVAR_ML, false), "Lavado. Repita com agua limpa. Antes da proxima bebida, escreva encher.");
  else if (s == "montagem") diz(alinhaTodas() && zera() && vaiPara(1), "Pode tirar da tomada e mexer nos andares.");
  else if (n >= 1 && n <= QUANTAS) { if (existe(RECEITAS[n - 1])) { const bool certo = prepara(RECEITAS[n - 1]); if (certo) luzes::muda(luzes::PRONTO); diz(certo, "Pronto, pode beber."); } }
  else Serial.println("Nao entendi.");
  desliga();
  menu();
}
