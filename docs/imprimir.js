/* Que arquivo STL imprime cada peça do modelo 3D, por versão, e os ajustes de impressão da versão atual (iguais aos de 3d/README). */
const PASTAS = ["","1-fuso-e-carrinho","2-casca-branca","3-jardim-zen","4-riacho","5-pedras-independentes","6-jardim-com-fuso","7-jardim-em-andares","8-baixo-custo","9-sem-rodape"];
/* peça do modelo -> arquivos; [] vale para qualquer número */
const STL_DE = {
  1: {"base_motor":["base-motor-fuso"],"trilho[]":["trilho"],"fim_fuso":["fim-fuso"],"carrinho":["carrinho"],"eng_carrinho":["engrenagem-carrinho"],"base_bomba[]":["bomba-com-base"],"bomba[]":["bomba-com-base"],"b0.6":["bomba-com-base"],"b0.7":["bomba-com-base"],"b0.8":["bomba-com-base"],"b0.9":["bomba-com-base"]},
  2: {"base[]":["base"],"base_e":["base-eletronica"],"base_p":["base-ponta"],"cab_e":["cabeceira"],"cab_d":["cabeceira-ponta"],"parede_f[]":["parede"],"parede_t[]":["parede"],"acopl":["acoplamento"],"sup":["suporte-motor"],"carrinho":["carrinho"],"eng_m":["engrenagem-motor"],"eng_e":["engrenagem-eixo"],"eixo":["eixo-lamina"],"lamina":["lamina"],"bomba[].corpo":["bomba-corpo"],"bomba[].acoplador":["acoplador"],"bomba[].rotor":["rotor"],"bomba[].disco":["rotor-tampa"],"bomba[].roletes[]":["rolete"],"bomba[].tampa":["bomba-tampa"],"bomba[]":["bomba-corpo","acoplador","rotor","rotor-tampa","rolete","bomba-tampa"],"vaga[]":["vaga-cega"],"tampa[]":["tampa-corredor"],"anel":["anel-t8"],"capa_p":["capa-ponta"],"band_f[]":["bandeja-frascos"],"capa":["capa-eletronica"],"sup_chave":["suporte-chave"],"bandeja":["bandeja"],"coluna":["coluna"],"bico":["bico"]},
  3: {"base":["base"],"mesa":["mesa-torre"],"torre":["torre"],"trava":["trava"],"pinhao":["pinhao"],"lamina":["lamina"],"bomba[].corpo":["bomba-corpo"],"bomba[].acoplador":["acoplador"],"bomba[].rotor":["rotor"],"bomba[].disco":["rotor-tampa"],"bomba[].roletes[]":["rolete"],"bomba[].tampa":["bomba-tampa"],"bomba[]":["bomba-corpo","acoplador","rotor","rotor-tampa","rolete","bomba-tampa"],"casca":["casca"],"lago":["lago"],"pedra_a":["pedra"],"pedra_b":["pedra-2"],"pedra_c":["pedra-3"],"pedra_d":["pedra-4"],"bandeja":["bandeja"],"bambu":["bambu"],"ponteira":["ponteira"],"folha[]":["folha"]},
  4: {"nascente":["nascente"],"modulo[].leito":["leito"],"modulo[].trilho[]":["trilho"],"modulo[].correnteza":["correnteza"],"modulo[].musgo[]":["musgo"],"modulo[].bomba[].corpo":["bomba-corpo"],"modulo[].bomba[].acoplador":["acoplador"],"modulo[].bomba[].rotor":["rotor"],"modulo[].bomba[].disco":["rotor-tampa"],"modulo[].bomba[].roletes[]":["rolete"],"modulo[].bomba[].tampa":["bomba-tampa"],"modulo[].bomba[]":["bomba-corpo","acoplador","rotor","rotor-tampa","rolete","bomba-tampa"],"foz":["foz"],"tampa_n":["tampa-nascente"],"tampa_f":["tampa-foz"],"bandeja":["bandeja"],"bambu":["bambu"],"ponteira":["ponteira"],"carrinho":["carrinho"],"pinhao_x":["pinhao-x"],"pinhao_b":["pinhao-b"],"lamina[]":["lamina"],"pedra_a":["pedra"],"pedra_b":["pedra-2"],"pedra_c":["pedra-3"],"pedra_d":["pedra-4"]},
  5: {"mae":["mae"],"mae_tampa":["mae-tampa"],"bandeja":["bandeja"],"bambu":["bambu"],"ponteira":["ponteira"],"enfeite_a":["pedra"],"enfeite_b":["pedra-2"],"enfeite_c":["pedra-3"],"pedra[].base":["pedra-base"],"pedra[].corpo":["pedra-bomba"],"pedra[].pires":["pires"],"pedra[].rotor":["rotor"],"pedra[].disco":["rotor-tampa"],"pedra[].roletes[]":["rolete"],"pedra[]":["pedra-base","pedra-bomba","pires","rotor","rotor-tampa","rolete"],"elo[]":["elo"]},
  6: {"base":["base"],"mesa":["mesa"],"pinhao":["pinhao-eixo"],"roda_motor":["roda-fuso-motor"],"roda_fuso":["roda-fuso"],"anel_fuso":["anel-fuso"],"garfo":["garfo"],"sol":["sol"],"eixo_pe":["eixo-pe"],"eixo_trecho":["eixo-trecho"],"eixo_topo":["eixo-topo"],"andar[]":["andar"],"casca_meio":["casca-meio"],"casca":["casca"],"lago":["lago"],"bambu_fuso":["bambu-fuso"],"bandeja":["bandeja"],"bambu":["bambu"],"ponteira":["ponteira"],"folha[]":["folha"],"folha_alta[]":["folha"],"poste_b[]":["poste"],"poste[]":["poste-2"],"bomba[].corpo":["bomba-corpo"],"bomba[].roda":["engrenagem-bomba"],"bomba[].rotor":["rotor"],"bomba[].disco":["rotor-tampa"],"bomba[].roletes[]":["rolete"],"bomba[].tampa":["bomba-tampa"],"bomba[]":["bomba-corpo","engrenagem-bomba","rotor","rotor-tampa","rolete","bomba-tampa"],"bomba_alta[]":["bomba-corpo","engrenagem-bomba","rotor","rotor-tampa","rolete","bomba-tampa"],"pedra_a":["pedra"],"pedra_b":["pedra-2"],"pedra_c":["pedra-3"],"pedra_d":["pedra-4"]},
  7: {"base[]":["base"],"casca[]":["casca"],"mesa[]":["mesa-torre"],"torre[]":["torre"],"pescoco[]":["pescoco"],"bucha":["bucha"],"eixo_garra":["eixo-garra"],"pino_guia[]":["pino-guia"],"fim_linha":["fim-linha"],"pinhao":["pinhao"],"lamina[]":["lamina"],"lago":["lago"],"bandeja":["bandeja"],"gomo":["gomo"],"bico":["bico"],"broto":["broto"],"ponteira":["ponteira"],"folha[]":["folha"],"poste[]":["poste"],"leitor[]":["leitor"],"etiqueta[]":["etiqueta"],"rodape":["rodape"],"tampa_rede":["tampa-rede"],"telhado":["telhado"],"bomba[].corpo":["bomba-corpo"],"bomba[].acoplador":["acoplador"],"bomba[].rotor":["rotor"],"bomba[].disco":["rotor-tampa"],"bomba[].roletes[]":["rolete"],"bomba[].tampa":["bomba-tampa"],"bomba[]":["bomba-corpo","acoplador","rotor","rotor-tampa","rolete","bomba-tampa"],"pedra_a":["pedra"],"pedra_b":["pedra-2"],"pedra_c":["pedra-3"],"pedra_d":["pedra-4"]},
  8: {"base":["base"],"coluna":["coluna"],"prato":["prato"],"tampa":["tampa"],"braco":["braco"],"sol":["sol"],"lua":["lua"],"cobertura":["cobertura"],"rotores[]":["rotor"],"roletes[]":["rolete"],"aros[]":["aro"]},
  9: {"base[]":["base"],"casca[]":["casca"],"mesa[]":["mesa-torre"],"torre[]":["torre"],"pescoco[]":["pescoco"],"bucha":["bucha"],"eixo_garra":["eixo-garra"],"pino_guia[]":["pino-guia"],"fim_linha":["fim-linha"],"pinhao":["pinhao"],"lamina[]":["lamina"],"lago":["lago"],"bandeja":["bandeja"],"gomo":["gomo"],"bico":["bico"],"broto":["broto"],"ponteira":["ponteira"],"folha[]":["folha"],"poste[]":["poste"],"leitor[]":["leitor"],"etiqueta[]":["etiqueta"],"bomba[].corpo":["bomba-corpo"],"bomba[].acoplador":["acoplador"],"bomba[].rotor":["rotor"],"bomba[].disco":["rotor-tampa"],"bomba[].roletes[]":["rolete"],"bomba[].tampa":["bomba-tampa"],"bomba[]":["bomba-corpo","acoplador","rotor","rotor-tampa","rolete","bomba-tampa"],"pedra_a":["pedra"],"pedra_b":["pedra-2"],"pedra_c":["pedra-3"],"pedra_d":["pedra-4"],"gaveta":["gaveta"],"caixa_fonte":["caixa-fonte"],"tampa_fonte":["tampa-fonte"],"grampo":["grampo-olhar"]},
};
/* arquivo: [nome, cor, paredes, preenchimento, suporte], cada um em português e inglês */
const IMPRESSAO = {
  "base": [["Base seixo","Pebble base"],["branco","white"],["3","3"],["15%","15%"],["",""]],
  "casca": [["Casca do andar","Floor shell"],["branco","white"],["3","3"],["15%","15%"],["sim","yes"]],
  "mesa-torre": [["Mesa da torre","Tower table"],["branco","white"],["4","4"],["25%","25%"],["",""]],
  "torre": [["Torre giratória","Turning tower"],["azul-água","aqua"],["6","6"],["80%","80%"],["",""]],
  "pescoco": [["Pescoço da torre","Tower neck"],["azul-água","aqua"],["5","5"],["40%","40%"],["",""]],
  "bucha": [["Bucha do andar de baixo","Lower floor bushing"],["azul-água","aqua"],["5","5"],["60%","60%"],["",""]],
  "eixo-garra": [["Eixo com garra","Shaft with claw"],["azul-água","aqua"],["6","6"],["60%","60%"],["",""]],
  "pino-guia": [["Pino-guia","Guide pin"],["azul translúcido","translucent blue"],["6","6"],["100%","100%"],["",""]],
  "fim-linha": [["Suporte da chave do topo","Top switch holder"],["azul-água","aqua"],["4","4"],["40%","40%"],["",""]],
  "pinhao": [["Pinhão da torre","Tower pinion"],["azul-água","aqua"],["5","5"],["100%","100%"],["",""]],
  "lamina": [["Lâmina do motor","Motor blade"],["azul-água","aqua"],["6","6"],["100%","100%"],["",""]],
  "lago": [["Lago com ondas","Pond with ripples"],["azul translúcido","translucent blue"],["3","3"],["20%","20%"],["",""]],
  "bandeja": [["Laguinho do copo","Cup pond"],["azul translúcido","translucent blue"],["3","3"],["15%","15%"],["",""]],
  "gomo": [["Gomo de bambu","Bamboo segment"],["verde","green"],["4","4"],["30%","30%"],["",""]],
  "bico": [["Bambu com bico","Bamboo with spout"],["verde","green"],["4","4"],["30%","30%"],["sim","yes"]],
  "broto": [["Broto do bambu","Bamboo shoot"],["verde","green"],["4","4"],["20%","20%"],["",""]],
  "ponteira": [["Ponteira de 32 tubos","32-tube nozzle"],["verde","green"],["4","4"],["40%","40%"],["",""]],
  "folha": [["Vitória-régia dos frascos","Bottle lily pad"],["verde","green"],["4","4"],["100%","100%"],["",""]],
  "poste": [["Poste de bambu","Bamboo post"],["verde","green"],["4","4"],["20%","20%"],["",""]],
  "leitor": [["Leitor do frasco","Bottle reader"],["azul translúcido","translucent blue"],["3","3"],["40%","40%"],["",""]],
  "etiqueta": [["Etiqueta do frasco","Bottle tag"],["verde","green"],["3","3"],["100%","100%"],["",""]],
  "gaveta": [["Gaveta da placa","Board tray"],["branco","white"],["4","4"],["20%","20%"],["",""]],
  "caixa-fonte": [["Caixa da fonte","Supply box"],["branco","white"],["4","4"],["20%","20%"],["",""]],
  "tampa-fonte": [["Tampa da caixa da fonte","Supply box lid"],["azul translúcido","translucent blue"],["3","3"],["25%","25%"],["",""]],
  "grampo-olhar": [["Grampo de olhar","Peek clip"],["azul-água","aqua"],["4","4"],["100%","100%"],["",""]],
  "pedra": [["Pedra do jardim","Garden stone"],["branco","white"],["2","2"],["10%","10%"],["",""]],
  "pedra-2": [["Pedra do jardim","Garden stone"],["branco","white"],["2","2"],["10%","10%"],["",""]],
  "pedra-3": [["Pedra do jardim","Garden stone"],["branco","white"],["2","2"],["10%","10%"],["",""]],
  "pedra-4": [["Pedra do jardim","Garden stone"],["branco","white"],["2","2"],["10%","10%"],["",""]],
  "bomba-corpo": [["Corpo da bomba","Pump body"],["azul translúcido","translucent blue"],["4","4"],["30%","30%"],["",""]],
  "acoplador": [["Acoplador com fenda","Slotted coupler"],["azul-água","aqua"],["5","5"],["60%","60%"],["",""]],
  "rotor": [["Rotor","Rotor"],["azul-água","aqua"],["4","4"],["50%","50%"],["",""]],
  "rotor-tampa": [["Tampa do rotor","Rotor cover"],["azul-água","aqua"],["4","4"],["50%","50%"],["",""]],
  "rolete": [["Rolete","Roller"],["branco","white"],["4","4"],["100%, camada de 0,12 mm","100%, 0.12 mm layers"],["",""]],
  "bomba-tampa": [["Tampa da bomba","Pump cover"],["branco","white"],["3","3"],["30%","30%"],["",""]],
};
/* o que só a versão 7 tem, ou que nela é diferente */
const IMPRESSAO7 = {
  "gomo": [["Gomo de bambu de 166 mm, nasce na mesa","166 mm bamboo segment, starts at the table"],["verde","green"],["4","4"],["30%","30%"],["sim","yes"]],
  "gomo-138": [["Gomo de bambu de 138 mm","138 mm bamboo segment"],["verde","green"],["4","4"],["30%","30%"],["sim","yes"]],
  "poste": [["Poste de bambu de 170 mm, nasce na mesa","170 mm bamboo post, starts at the table"],["verde","green"],["4","4"],["20%","20%"],["",""]],
  "poste-142": [["Poste de bambu de 142 mm","142 mm bamboo post"],["verde","green"],["4","4"],["20%","20%"],["",""]],
  "rodape": [["Rodapé de energia","Power plinth"],["branco","white"],["4","4"],["15%","15%"],["",""]],
  "tampa-rede": [["Tampa da rede elétrica","Mains cover"],["amarelo","yellow"],["4","4"],["60%","60%"],["",""]],
  "telhado": [["Telhado da fonte","Supply roof"],["amarelo","yellow"],["4","4"],["60%","60%"],["",""]],
};
/* a de baixo custo sai toda de um rolo só, sem suporte: [paredes, preenchimento] */
const IMPRESSAO8 = { base: [3, '20%'], coluna: [3, '15%'], prato: [3, '12%'], tampa: [3, '25%'], braco: [4, '60%'], sol: [4, '30%'], lua: [3, '30%'], cobertura: [3, '100%'], rotor: [4, '50%'], rolete: [4, '100%, 0,12 mm'], aro: [3, '20%'] };
/* tampas trocáveis das versões 7 e 9, em 3d/tampas: [paredes, preenchimento]; todas sem suporte */
const IMPRESSAO_TAMPAS = { 'carpa-branca': [3, '15%'], 'carpa-amarela': [3, '15%'], flor: [3, '15%'], 'nuvens-brancas': [3, '15%'], trelica: [3, '20%'], miolo: [4, '100%'], areia: [3, '15%'], 'parafuso-prego': [4, '100%'] };
const NOME_STL = {"bomba-com-base":["Bomba com a base, num arquivo só","Pump with its base, in a single file"],"engrenagem-bomba":["Engrenagem da bomba","Pump gear"],"pedra-base":["Pedra, parte de baixo","Stone, lower half"],"pedra-bomba":["Pedra, parte da bomba","Stone, pump half"],"pires":["Pires de musgo","Moss saucer"]};

/* arquivos de uma peça: [{ arq, nome, url, como }]; lista vazia quando a peça é comprada */
function imprime(id, v = 9) {
  const l = window.lingua === 'en' ? 1 : 0, como = (p, q, sup) => ['PETG', p + (l ? ' walls' : ' paredes'), l ? 'infill ' + q.replace('0,12 mm', '0.12 mm layers') : 'preenchimento ' + q.replace('0,12 mm', 'camada de 0,12 mm'), sup && (l ? 'needs support' : 'com suporte')].filter(Boolean).join(', ');
  if (/^tampa\.(luz|fita-led|plugue-luz|capacitor-luz)/.test(id)) return [];   // comprados
  if (id.startsWith('tampa.')) { const arq = id.slice(6).replace(/\[.*/, ''), [p, q] = IMPRESSAO_TAMPAS[arq] ?? [3, '12%']; return [{ arq, url: `${BASE_STL}3d/tampas/stl/${arq}.stl`, como: como(p, q) }]; }
  if (/^vaga\d\.(tampa|seixo)/.test(id)) return [['tampa-vagalumes', 'Tampa Vaga-lumes, transparente', 'Fireflies lid, clear'], ['areia', 'Areia, branca', 'Sand, white']].map(([arq, pt, en]) => ({ ...imprime('tampa.' + arq)[0], nome: l ? en : pt }));
  const m = STL_DE[v] ?? {}; id = id.replace(/^rotor\./, 'bomba[0].').replace('fim_linha_1', 'fim_linha'); const fs = m[id.replace(/\[[-\d,]+\]/g, '[]')] ?? m[id] ?? [];
  return fs.map(arq => { const q = v === 8 ? null : v === 7 && IMPRESSAO7[arq] || IMPRESSAO[arq]; return { arq, nome: q?.[0][l] ?? NOME_STL[arq]?.[l], url: `${BASE_STL}versoes/${PASTAS[v]}/3d/stl/${arq}.stl`,
    como: v === 8 ? como(...IMPRESSAO8[arq]) : (v === 7 || v === 9) && q ? ['PETG', q[1][l], q[2][l] + (l ? ' walls' : ' paredes'), (l ? 'infill ' : 'preenchimento ') + q[3][l], q[4][l] && (l ? 'needs support' : 'com suporte')].filter(Boolean).join(', ') : '' }; });
}
const BASE_STL = document.currentScript.src.replace(/docs\/[^/]*$/, '');
