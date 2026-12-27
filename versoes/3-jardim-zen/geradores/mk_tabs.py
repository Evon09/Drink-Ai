import json,math
def w(n,d): json.dump(d,open(f"project/{n}.tab.txt","w",encoding="utf-8",newline="\n"),ensure_ascii=False,indent=1)
old=json.load(open("fora/try_it.tab.txt",encoding="utf-8"))
cor=["#c98a00","#3aa655","#f08a24","#7b4fc4","#e3476b","#2f9fd0","#d9c21c","#8a4b2a","#5cc9a7","#b0002c"]
ess=[]
for j in range(10):
    a=math.radians(-45+30*j); x,y=141.2*math.cos(a),141.2*math.sin(a)
    ess.append({"tube":[[f"{x:.1f} mm",f"{y:.1f} mm",f"{z} mm"] for z in ("0","42","82")],"d":"57 mm","color":cor[j],"opacity":.75,"ghost":True})
gas=old["props"]["gas"]
d={"title":"Try it","about":"Dose essências num copo de água","show":"world","format":"4.160","physics":8,"result":"simulated","place":"kitchen",
"design":{"fixed":True,"hollow":["bambu"],"flexible":["motor_b"]},"joints":{"gira_torre":{"sound":"motor"},"gira":{"sound":"motor"}},
"props":{"copo":{"model":"tumbler","size":["66 mm","66 mm","112 mm"],"at":["bandeja",0,"-131 mm","6.3 mm"]},"gas":gas,
 "limao":{"model":"lemon","at":["105 mm","-215 mm",0]},"essencias":{"at":["design",0,0,0],"shapes":ess}},
"camera":{"from":["24 deg","24 deg"],"at":["design",0,"-20 mm","80 mm"],"span":"620 mm"},
"scenes":[
{"title":"Água com essência","duration":"13 s","expect":["copo on bandeja","volume of copo over 160 ml"],
 "inputs":["130 mm <= bambu.ponta <= 160 mm","nema17.corpo_c <= 43 mm"],
 "vessels":{"copo":{"volume":"160 ml","color":"#f2f8fa"}},
 "taps":{"limao_siciliano":{"at":["bandeja","-5 mm","-131 mm","147 mm"],"d":"2 mm","rate":"1.3 ml/s * a","color":cor[0]},"framboesa":{"at":["bandeja","5 mm","-131 mm","147 mm"],"d":"2 mm","rate":"1.3 ml/s * b","color":cor[4]}},
 "steps":[{"t":0,"for":"0.2 s","change":"frascos","opacity":.3}]+
 [{"t":"0.2 s","for":"0.8 s","change":p,"opacity":o} for p,o in (("casca",.22),("lago",.22))]+
 [{"t":"0.6 s","for":"1.4 s","drive":"gira_torre","to":0,"button":"Preparar a bebida"},
 {"t":"2.2 s","for":"3 s","drive":"gira","to":"-360 deg"},{"t":"2.6 s","for":"0.1 s","set":"a","to":1},{"t":"5 s","for":"0.1 s","set":"a","to":0},
 {"t":"5.4 s","for":"2.2 s","drive":"gira_torre","to":"120 deg"},
 {"t":"7.8 s","for":"3 s","drive":"gira","to":"-720 deg"},{"t":"8.2 s","for":"0.1 s","set":"b","to":1},{"t":"10.6 s","for":"0.1 s","set":"b","to":0}]},
{"title":"Por dentro","duration":"11 s","place":"workbench","expect":["joint of gira_torre over 200 deg"],"inputs":[],
 "props":{"copo":None,"gas":None,"limao":None,"essencias":None},
 "camera":{"from":["20 deg","42 deg"],"at":["design",0,0,"60 mm"],"span":"330 mm"},
 "steps":[{"t":0,"for":"0.6 s","change":p,"opacity":0} for p in ("casca","lago","pedra_a","pedra_b","pedra_c","pedra_d","frascos","tampas_f")]+
 [{"t":"1 s","for":"2.4 s","drive":"gira_torre","to":"270 deg","button":"Dar a volta"},{"t":"3.8 s","for":"2 s","drive":"gira_torre","to":"210 deg","button":"Ir até a bomba"},
 {"t":"6.2 s","for":"3 s","drive":"gira","to":"-360 deg","button":"Girar a bomba"}]}]}
w("try_it",d)
def st(t,n,m=None,show=None):
    r={"title":t,"note":n}
    if m: r["moves"]=m
    if show: r["show"]=show
    return r
def ad(p,on,f,by=None,wi=None,glue=False):
    r={"add":p,"on":on,"from":f}
    if by: r["by"]=by
    if wi: r["with"]=wi
    if glue: r["glue"]=True
    return r
sc=dict(by="screw",wi="hex_key")
B="bomba[0]."
dr=lambda a:[round(math.cos(math.radians(a)),4),round(math.sin(math.radians(a)),4),0]
steps=[
st("Encaixe o rolamento na bomba","Aperte o 608 até o fundo, com o polegar.\nEle deve girar livre.",[{"on":B+"corpo","up":"-z"},ad(B+"rolamento",B+"corpo","-z","press","hand")]),
st("Ponha a porca e o acoplador","Encaixe a porca M3 no fundo da fenda.\nPasse o eixo pelo rolamento, por trás da bomba.",[ad(B+"porca",B+"acoplador","+z"),ad(B+"acoplador",B+"rolamento","+z")]),
st("Monte o rotor com quatro roletes","Ponha os roletes entre os dois discos.\nAperte os 4 M3 × 16 escareados devagar.\nPare enquanto cada rolete ainda gira solto.",[{"on":B+"rotor","up":"-z"},ad(B+"roletes",B+"rotor","-z"),ad(B+"disco",B+"rotor","-z"),ad(B+"pinos",B+"disco","-z",**sc)]),
st("Prenda o rotor no acoplador","Alinhe as faces planas do eixo com o furo.\nAperte o M3 × 30 do centro na porca.",[ad(B+"rotor",B+"acoplador","-z"),ad(B+"aperto",B+"disco","-z",**sc)]),
st("Passe o tubo em volta do rotor","Corte 1 m de tubo, sem emendas.\nDeixe 35 cm do lado ENTRA e prenda-o no rasgo da borda.\nGire o rotor com a mão e deite o tubo na pista.\nO outro lado sai pelo rasgo comprido da tampa, descendo inclinado, sem vinco.",show=[B+"corpo"]),
st("Feche e teste a bomba","Aperte os três M3 × 10 da tampa.\nMergulhe a ponta ENTRA em água e gire no sentido da seta: a água sai por SAI.\nSe não puxar, imprima roletes 0,2 mm maiores. Se ficar duro, 0,2 mm menores.",[ad(B+"tampa",B+"corpo","-z"),ad(B+"fecho",B+"tampa","-z",**sc)]),
st("Monte e marque as outras bombas","Repita em cada bomba. Todas são iguais e giram no mesmo sentido.\nDá para começar com menos e completar depois.\nMarque cada tubo SAI com o nome da essência.",show=[B+"corpo"]),
st("Prenda os motores na torre","Vire a torre de cabeça para baixo.\nOs dois motores entram por cima, com o fio voltado para o centro.\nAperte oito M3 × 8 escareados, rentes à face.",[{"on":"torre","up":"-z"},ad("motor_t","torre","+z"),ad("motor_b","torre","+z"),ad("m_mt","torre","-z",**sc),ad("m_mb","torre","-z",**sc)]),
st("Cole o sensor e os ímãs","Ache o polo que aciona o sensor hall, com 5 V, antes de colar.\nCole os dois ímãs com esse MESMO polo para fora, rentes ao disco da lâmina.\nCole o sensor no rebaixo da torre, com a face marcada para o disco.",[ad("hall","torre","-z",glue=True),ad("imas","lamina","+z",glue=True)]),
st("Ponha a lâmina e o pinhão","Encaixe a lâmina no eixo do motor da ponta até o fundo.\nTrave com o M3 sem cabeça na face plana do eixo.\nAperte o pinhão no outro motor até a face ficar a uns 4,7 mm do motor.",[ad("lamina","motor_b","-z"),ad("pinhao","motor_t","-z","press","hand")]),
st("Prepare a mesa da torre","Solde dois fios de 30 cm em cada microchave, em C e NO.\nCole uma no rebaixo da frente, alavanca para cima.\nPasse os fios pelo furo pequeno ao lado.",[{"on":"mesa","up":"+z"},ad("chave_z","mesa","+z",glue=True)]),
st("Encaixe a torre na mesa","Passe pouca graxa na pista e no mancal.\nDesça a torre reta, girando até os dentes casarem.\nEmpurre a trava em C de lado, no canal do mancal.\nA torre deve girar com um dedo, sem balançar.",[ad("torre","mesa","+z"),ad("trava","mesa",[.2588,-.9659,0],"snap")]),
st("Passe os fios pelo mancal oco","Os 8 fios dos motores e os 3 do sensor descem pelo furo do meio. Passe-os sem os plugues.\nDeixe um laço frouxo em cima: eles torcem 270°.\nGire a torre de ponta a ponta: nada pode repuxar.",show=["torre"]),
st("Solde a placa de controle","Torre: STEP no GPIO 19 e DIR no 18.\nBomba: STEP no GPIO 26 e DIR no 25.\nNos dois DRV8825: RST, SLP e M2 em 3V3 (1/16 de passo).\nPonha 100 µF entre VMOT e GND, junto de cada driver. Una todos os GND.",[{"on":"placa","up":"+z"}]),
st("Regule a corrente dos drivers","Faça isto com os motores fora da placa.\nCom 12 V, meça entre o trimpot e o GND: ajuste 0,50 V, cerca de 1,0 A.\nMais corrente aquece o motor e pode amolecer o PETG.\nTire da tomada antes de seguir.",show=["placa"]),
st("Fixe a placa no poço seco","Use quatro M3 × 6 mm.\nPasse o rabicho de 12 V pelo furo do fundo e prenda-o por dentro com uma abraçadeira.",[{"on":"base","up":"+z"},ad("placa","base","+z"),ad("m_placa","placa","+z",**sc)]),
st("Cole a chave da casca","Cole a segunda microchave no apoio da frente, alavanca para cima.\nPasse os fios por cima da borda da mesa até o outro furo pequeno.",[ad("chave_c","base","+z",glue=True)]),
st("Ligue os fios da placa","12 V vão a VMOT e ao conversor; os 5 V dele vão ao VIN do ESP32.\nChave de zero: GPIO 33 e GND.\nSensor hall: 5 V, GND e saída no GPIO 32, com 10 kΩ para 3V3.\nChave da casca: entre o GPIO 27 e os pinos EN, com 10 kΩ de EN para 3V3.\nSem a casca, os drivers devem desligar.",show=["placa"]),
st("Feche o poço com a mesa","Alinhe antes todas as fendas e a lâmina, de lado para o centro.\nDesça a mesa sobre o poço, com a chave de zero para a frente.\nAperte três M3 × 16 mm.\nA lâmina entra na fenda da bomba que estiver embaixo.\nDepois, para trocar uma bomba, só gire a torre para longe dela.",[ad("mesa","base","+z"),ad("m_mesa","mesa","+z",**sc)]),
st("Prenda a bandeja do copo","Vire o conjunto e use dois M3 × 10 escareados.\nCole os seis pés.",[{"on":"base","up":"-z"},ad("bandeja","base","-z"),ad("m_band","bandeja","-z",**sc),ad("pe","base","-z",glue=True)]),
st("Aparafuse o bambu","Dois M3 × 16 mm por baixo da bandeja.\nEle fica encostado na concha, com a abertura para dentro.",[ad("bambu","bandeja","+z"),ad("m_bambu","bandeja","-z",**sc),{"on":"base","up":"+z"}]),
st("Desça as bombas em roda","Desça cada uma reta, com a fenda para cima.\nO tubo SAI corre por baixo das bombas até a porta da frente.\nMetade vai por cada lado, cinco tubos empilhados.\nO tubo ENTRA encaixa no rasgo da borda.",[ad("bomba","base","+z")]),
st("Prenda cada bomba com um M3","Um M3 × 8 escareado por bomba, por fora da borda.\nA cabeça tem de ficar rente, para a casca descer.",[ad(f"m_fixa[{i}]","base",dr(-45+30*i),**sc) for i in range(10)]),
st("Leve os tubos até a ponteira","Suba os dez tubos por dentro do bambu.\nPasse cada um num furo da ponteira e deixe 3 mm para fora.\nEncaixe a ponteira e fixe com uma gota de cola quente por fora.",[dict(ad("ponteira","bambu","-y",glue=True),slide=[0,0,"-20 mm"])]),
st("Teste a volta da torre","Confira se todas as fendas seguem alinhadas.\nGire a torre com a mão: a lâmina atravessa as dez fendas sem raspar.",show=["torre"]),
st("Cole o lago e as pedras","Cole o lago na casca com cola em TODA a área: colados, os dois ficam bem mais rígidos.\nEmpilhe e cole três pedras; elas são o puxador.\nPedras de verdade também servem.",[ad("lago","casca","+z",glue=True),ad("pedra_a","lago","+z",glue=True),ad("pedra_b","pedra_a","+z",glue=True),ad("pedra_c","pedra_b","+z",glue=True),ad("pedra_d","lago","+z",glue=True)]),
st("Vista a casca","Desça reto, com a concha atrás do bambu.\nOs tubos ENTRA saem pelos arcos de baixo.\nNo fim do curso ela aperta a chave de segurança.\nPara abrir: tire da tomada e puxe pelas pedras.",[ad("casca","base","+z")]),
st("Teste e encaixe as folhas","Encha cada folha com 5 mm de água por uma hora. Se pingar, imprima com mais paredes.\nEmpurre a lingueta para baixo da base.\nO rabicho de 12 V sai entre duas folhas.",[ad(f"folha[{i}]","base",dr(-30+60*i)) for i in range(5)]),
st("Encha e encaixe os frascos","Fure cada tampa: 4 mm para o tubo e 1,5 mm para o ar.\nEtiquete, encha com até 250 ml e enfie o tubo até o fundo.\nGuarde longe do sol e lave a cada troca.",[ad("frascos","folha[0]","+z"),ad("tampas_f","frascos[0]","+z")]),
st("Programe a ordem de partida","Ao ligar, ou quando a casca voltar, nesta ordem:\n1. Não mova a torre. Gire só o motor da bomba, devagar.\n2. Ache as duas bordas do sinal do hall e pare no meio: lâmina alinhada.\n3. Só então leve a torre, devagar, até a chave de zero, na frente.\nSem sinal em 1,2 volta, pare tudo e mostre erro.",show=["hall"]),
st("Acerte os movimentos no programa","A chave de zero fica na frente; meça uma vez quantos passos há dela até a primeira bomba.\nDepois, cada bomba fica 30° adiante: 4000 micropassos a cada três bombas.\nCalcule sempre a partir do zero, para não somar erro.\nMeia volta da bomba são 1600 micropassos. Passe um pouco e volte, para a lâmina ficar solta na fenda.\nNunca cruze a frente: o curso é de 270°.",show=["torre"]),
st("Lave e calibre cada bomba","Passe água morna com detergente neutro e enxágue bem.\nDose 20 voltas de água num copo sobre a balança.\nDivida os gramas por 20: são os ml por volta dessa bomba.\nEspere algo perto de 0,25 ml. É estimativa: use o valor medido.",show=[B+"tampa"])]
def fil(c,p): return {"name":"Filamento {material} "+c,"parts":[x+".part" for x in p],"note":"Cerca de {parts.mass as mass}, sem contar perdas. Compre 20% a mais.","inputs":["material = PETG"]}
buy=[fil("branco",["base","casca","mesa_torre","pedra","bomba_tampa","rolete"]),fil("azul-água translúcido",["lago","bandeja","bomba_corpo","torre","pinhao","lamina","trava","acoplador","rotor","rotor_tampa"]),fil("verde-folha",["folha","bambu","ponteira"]),
{"name":"Tubo de silicone alimentício 2 × 4 mm","note":"12 m: cerca de 1 m por bomba, mais sobra para testes."},
{"name":"Parafuso sem cabeça M3 × 5 mm","count":1,"note":"Trava a lâmina no eixo do motor."},
{"name":"Fonte 12 V 5 A, plugue 5,5 × 2,1 mm","count":1},{"name":"Rabicho com jack fêmea 5,5 × 2,1 mm","count":1,"note":"Fio de até 3,5 mm, para passar sob a base."},
{"name":"Conversor buck 12 V para 5 V, 1 A ou mais","count":1,"note":"Alimenta o ESP32."},{"name":"Capacitor eletrolítico 100 µF, 35 V","count":2,"note":"Um junto de cada DRV8825."},
{"name":"Resistor 10 kΩ","count":2,"note":"Um no EN dos drivers, outro no sensor hall."},{"name":"Fio fino de silicone 26 AWG e termorretrátil","note":"Cerca de 5 m, em cores."},
{"name":"Cola para PETG, cola instantânea e cola quente"},{"name":"Graxa branca de PTFE ou lítio","note":"Só na pista, no mancal e na coroa da torre."},{"name":"Etiquetas à prova d'água"}]
ix={x["title"]:x for x in steps}
def mv(names,before):
    global steps
    ms=[ix[n] for n in names]; steps=[x for x in steps if x not in ms]
    k=steps.index(ix[before]); steps[k:k]=ms
mv(["Prenda a bandeja do copo","Aparafuse o bambu","Desça as bombas em roda","Prenda cada bomba com um M3","Leve os tubos até a ponteira"],"Fixe a placa no poço seco")
w("build_it",{"title":"Build it","about":"Imprimir, comprar e montar","show":"build","format":"4.160","buy":buy,
"tools":["Impressora 3D com mesa de 220 × 220 mm","Chaves Allen de 1,5, 2 e 2,5 mm","Ferro de solda","Multímetro","Paquímetro","Tesoura","Balança de cozinha"],
"inputs":["8.6 mm <= rolete.d <= 9.4 mm","18.6 mm <= bomba_corpo.pista_r <= 19.2 mm","acoplador.fenda >= lamina.espessura + 1.4 mm","130 mm <= bambu.ponta <= 160 mm","nema17.corpo_c <= 43 mm"],
"before":[{"title":"Meça os motores antes de imprimir","note":"O modelo supõe corpo de {nema17.corpo_c as length} e eixo de {nema17.eixo_c as length}.\nCorpo maior: aumente a altura da casca na mesma medida.\nEixo diferente: ajuste a lâmina e o pinhão antes de imprimir."},
{"title":"Confira a mesa da impressora","note":"Base e casca têm 216 mm: cabem em 220 × 220 mm, mas sem aba (brim).\nImprima primeiro só a primeira camada da base e veja se ela não sai da mesa."},
{"title":"Imprima uma bomba de teste","note":"Imprima uma bomba completa: corpo, tampa, rotor, tampa do rotor, acoplador e quatro roletes.\nMonte pelos seis primeiros passos e teste com água.\nImprima o resto quando ela bombear bem."},
{"title":"Meça o frasco antes de imprimir","note":"A folha supõe frasco cilíndrico de 250 ml com até 62 mm de diâmetro.\nUse frasco próprio para alimentos."}],
"steps":steps})
