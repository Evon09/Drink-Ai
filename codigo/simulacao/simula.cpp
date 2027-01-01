// Testa a biblioteca DrinkAi no computador, sem placa: faz de conta que existem a torre, a lâmina, os ímãs, as chaves e a tampa.
// Quebra coisas de propósito (motor morto, passo perdido, tampa aberta no meio) e mostra se o programa percebe.
// É só conta: não substitui o teste na máquina.
// Na pasta codigo/simulacao, com o g++:
//   g++ -std=c++17 -O2 -I. -I../libraries/DrinkAi/src simula.cpp -o simula && ./simula
#include "Arduino.h"
#include <random>
Ser Serial;
// ---- mundo fisico ----
double T=0; int modo_[64], nivel[64];
bool tampa=true;                      // true = fechada
double abreEm=-1, fechaEm=-1;
long torreReal=0;                     // micropassos reais a partir da chave de zero
long lam[3]={0,0,0};                  // angulo real da lamina, 0 mod 1600 = alinhada
double slot[3]; long JANELA=130;      // meia janela do ima, em micropassos
bool motorMorto[3]={0,0,0}; bool torreMorta=false;
std::function<bool()> perdeTorre=[]{return false;}, perdeBomba=[]{return false;};
int cicloT=0, cicloB=0; long giros=0;
const int TS=19,TD=18,BS[3]={26,17,16},BD=25,H[3]={32,35,23},Z=33,IRP=36,L=27;
double folgaVaga=53;                  // folga lamina/fenda em micropassos
double piorTorto=0; long foraCentro=0; double maxFora=0;
void tick(double us){ T+=us; if(abreEm>=0&&T>=abreEm){tampa=false;abreEm=-1;} if(fechaEm>=0&&T>=fechaEm){tampa=true;fechaEm=-1;} }
bool en(){ return tampa && (modo_[L]&3)==3 && nivel[L]==0; }
long desvio(int a){ long r=((lam[a]%1600)+1600)%1600; return r>800?r-1600:r; }
void pinMode(int p,int m){modo_[p]=m; tick(1);}
void digitalWrite(int p,int v){ tick(.2); int antes=nivel[p]; nivel[p]=v; if(!(v&&!antes)) return;
  if(p==TS&&en()&&!torreMorta){ if(cicloT>0){cicloT--;return;} if(perdeTorre()){cicloT=63;return;} torreReal+=nivel[TD]?1:-1; if(torreReal<-100)torreReal=-100; if(torreReal>64+14400+163)torreReal=64+14400+163; for(int a=0;a<1;a++) piorTorto=std::max(piorTorto,(double)labs(desvio(a))); }
  for(int a=0;a<3;a++) if(p==BS[a]&&en()&&!motorMorto[a]){ if(cicloB>0){cicloB--;return;} if(perdeBomba()){cicloB=63;return;} lam[a]+=nivel[BD]?1:-1; giros++;
     double d=lam[a]-slot[a]; if(d>folgaVaga)slot[a]=lam[a]-folgaVaga; if(d<-folgaVaga)slot[a]=lam[a]+folgaVaga;
     double f=(torreReal-64)/1600.0; double c=fabs(f-round(f))*1600; maxFora=std::max(maxFora,c); }
}
int digitalRead(int p){ tick(.2);
  if(p==L) return (modo_[L]&3)==3 && nivel[L]==0 ? 0 : tampa;
  if(p==Z) return torreReal<=0?LOW:HIGH;
  for(int a=0;a<3;a++) if(p==H[a]) return labs(desvio(a))<=JANELA?LOW:HIGH;
  if(p==IRP){ // dente nas impares: troca p/ dente 440 antes, p/ vao 270 antes
    bool d=true; for(int b=2;b<=12;b++){ long e=64+(b-1)*1600L-((b%2)?440:270); if(torreReal>=e) d=(b%2); } return d?LOW:HIGH; }
  return 0; }
void delay(uint32_t m){tick(m*1000.0);} void delayMicroseconds(uint32_t u){tick(u);} uint32_t micros(){return (uint32_t)(uint64_t)T;} uint32_t millis(){return (uint32_t)(uint64_t)(T/1000);}
#include "DrinkAi.h"
using namespace drinkai;
std::mt19937 rng(7);
void limpa(){ T=0; tampa=true; abreEm=fechaEm=-1; torreReal=3000; for(int a=0;a<3;a++){lam[a]=rng()%1600;slot[a]=lam[a];motorMorto[a]=false;} torreMorta=false; perdeTorre=[]{return false;}; perdeBomba=[]{return false;}; cicloT=cicloB=0; esquece(); erro=""; torreReal=64+1600*(rng()%10); piorTorto=0; maxFora=0; prepara(); }
bool z(){ return alinhaTodas()&&zera(); }
#define R(x) ((x)?"true":"false")
int main(){
  printf("ANDARES=%d TORRE_SENSOR=%d\n",ANDARES,TORRE_SENSOR);
  // A normal
  { int ruim=0,n=0; double pior=0; for(int t=0;t<20;t++){ limpa(); if(!z()){printf("z falhou: %s\n",erro);continue;} for(int k=0;k<8;k++){ int b=1+rng()%10; bool ok=vaiPara(b); n++; long e=torreReal-(64+(b-1)*1600L); if(!ok||labs(e)>2){ruim++; } pior=std::max(pior,(double)labs(e)); float ml[3]={2,1,0.5}; if(!dosa(ml)) {ruim++;printf("dosa: %s\n",erro);} for(int a=0;a<ANDARES;a++) if(labs(desvio(a))>1) ruim++; } }
    printf("A normal: %d movimentos, ruins %d, pior erro torre %.0f, lamina torta ao girar max %.0f\n",n,ruim,pior,piorTorto); }
  // B motor da bomba morto
  { limpa(); z(); vaiPara(3); motorMorto[0]=true; giros=0; float ml[3]={5,0,0}; double t0=T; bool r=dosa(ml); printf("B motor desligado/travado no andar 1, pediu 5 ml: dosa()=%s, diz %.2f ml, giros reais %ld, %.1f s\n",R(r),ml[0],giros,(T-t0)/1e6); }
  // C perde passo na dose, k ciclos de 64
  for(int k: {1,2,3,5,12,13,24,25,26,50}){ limpa(); z(); vaiPara(3); int falta=k; long cont=0; perdeBomba=[&]{ if(cont++>3000&&falta>0){falta--;return true;} return false; }; float ml[3]={5,0,0}; giros=0; bool r=dosa(ml); printf("C perdeu %2d x 64 micropassos: dosa()=%s, lamina torta %ld (folga da fenda ~53), ml reais ~%.2f  %s\n",k,R(r),desvio(0),5-k*64/3200.*.25,r?"":erro); }
  // D abre a tampa no meio e deixa aberta
  { limpa(); z(); vaiPara(3); float ml[3]={20,0,0}; abreEm=T+5e6; double t0=T; bool r=dosa(ml); printf("D abriu aos 5 s de uma dose de 20 ml: dosa()=%s depois de %.0f s: \"%s\"  torreSabe=%d\n",R(r),(T-t0)/1e6,erro,torreSabe); }
  // E abre e fecha
  { int passou=0,N=400; for(int i=0;i<N;i++){ limpa(); z(); vaiPara(3); float ml[3]={5,0,0}; abreEm=T+3e6+rng()%4000000; fechaEm=abreEm+5e5+rng()%3000000; if(dosa(ml))passou++; } printf("E abriu e fechou no meio da dose (%d vezes): dosa()=true em %d (%.0f%%)\n",N,passou,100.*passou/N); }
  // F abre e fecha com a torre andando
  { limpa(); z(); abreEm=T+1e6; fechaEm=T+1.8e6; bool r=vaiPara(8); printf("F abriu e fechou com a torre indo para a 8: vaiPara()=%s, torre real na posicao %.2f  %s\n",R(r),1+(torreReal-64)/1600.,erro); }
  // F2 parado: abre, gira com a mao, fecha
  { limpa(); z(); vaiPara(3); desliga(); tampa=false; torreReal+=900; T+=2e5; if(vigiando&&torreSabe&&!lacoFechado()) esquece(); tampa=true; bool r=vaiPara(5); printf("F2 parado, abriu, torre girou 900 na mao, fechou, pediu a 5: vaiPara()=%s, real %.2f  %s\n",R(r),1+(torreReal-64)/1600.,erro); }
  // G abre com a torre andando, fecha, z
  { limpa(); z(); abreEm=T+1.0e6; bool r=vaiPara(8); printf("G abriu e ficou aberta: vaiPara()=%s \"%s\", torre parou em %.2f, lamina alinhada=%d\n",R(r),erro,1+(torreReal-64)/1600.,(int)noIma(0)); tampa=true; maxFora=0; giros=0; r=z(); printf("   fechou e pediu z: %s; a lamina girou %ld micropassos com a torre a %.0f micropassos (%.1f mm) do centro de uma bomba\n",R(r),giros,maxFora,maxFora/1600*30*PI/180*82); }
  // H depois do zero, novo alinhamento
  { limpa(); z(); maxFora=0; giros=0; alinha(0); printf("H z logo depois de z: lamina gira %ld micropassos com a torre a %.0f micropassos (%.2f mm) da bomba 1\n",giros,maxFora,82*sin(maxFora/1600*30*PI/180)); }
  // I folga depois de alinhar e depois de dosar
  for(long j:{90L,130L,180L}){ JANELA=j; limpa(); z(); double d1=lam[0]-slot[0]; double s1=slot[0]-round(slot[0]/1600)*1600; vaiPara(3); slot[0]=round(slot[0]/1600)*1600; float ml[3]={1,0,0}; dosa(ml); double d2=lam[0]-slot[0]; printf("I meia janela %ld: depois de alinha(): lamina-fenda=%.0f (limite +-53), fenda torta %.0f | depois de dosa(): %.0f\n",j,d1,s1,d2); } JANELA=130;
  // J um ima so
  // K Monte Carlo torre com passo perdido
  { int N=3000,certo=0,errado=0,avisou=0,errGrande=0; double pior=0; for(int i=0;i<N;i++){ limpa(); z(); int b0=1+rng()%10,b=1+rng()%10; if(!vaiPara(b0)) continue; double p=(1+rng()%6)/20000.0; std::uniform_real_distribution<double>u(0,1); perdeTorre=[&]{return u(rng)<p;}; bool r=vaiPara(b); long e=labs(torreReal-(64+(b-1)*1600L)); if(!r)avisou++; else if(e<=53)certo++; else {errado++; if(e>427)errGrande++; pior=std::max(pior,(double)e);} }
    printf("K torre perdendo passo: certo(<=1 grau) %d, true mas fora %d (fora >8 graus: %d, pior %.1f graus), avisou %d\n",certo,errado,errGrande,pior/53.33,avisou); }
  // L entradas ruins
  { limpa(); z(); vaiPara(3); float ml[3]={0.05,0,0}; bool r=dosa(ml); printf("L 0,05 ml: %s, sai %.3f\n",R(r),ml[0]); double t0=T; float g[3]={400,0,0}; r=dosa(g); printf("L 400 ml: %s, diz %.0f ml, %.0f min\n",R(r),g[0],(T-t0)/6e7); t0=T; for(int b=1;b<=10;b++){vaiPara(b); float q[3]={20,20,20}; dosa(q);} printf("L lavar: %.0f ml no mesmo copo, %.1f min\n",20.*10*ANDARES,(T-t0)/6e7); }
}
