export function salvarDados(chave, dados){
  try{
    localStorage.setItem(chave, JSON.stringify(dados));
  }catch(e){
    console.error('Erro ao salvar localStorage', e);
  }
}
export function carregarDados(chave){
  try{
    const raw = localStorage.getItem(chave);
    return raw ? JSON.parse(raw) : null;
  }catch(e){
    console.error('Erro carregar localStorage', e);
    return null;
  }
}
