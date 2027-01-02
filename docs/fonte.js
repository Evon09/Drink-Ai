/* Onde fica a fonte: fora, numa caixa (versão 9, a atual), ou dentro, no rodapé (versão 7). A escolha vale para o guia do circuito e para os materiais. */
window.fonte = (() => {
  const p = new URLSearchParams(location.search).get('fonte'); let v = p;
  try { if (p) localStorage.setItem('drinkai.fonte', p); else v = localStorage.getItem('drinkai.fonte'); } catch { /* sem armazenamento */ }
  const dentro = v === 'dentro';
  return { dentro, versao: dentro ? 7 : 9,
    /* recarrega a página na outra versão, no mesmo lugar */
    troca() { const u = new URL(location.href); u.searchParams.set('fonte', dentro ? 'fora' : 'dentro'); location.replace(u); } };
})();
