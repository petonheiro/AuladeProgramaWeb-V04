import { HomeTemplate, ProjetosTemplate, CadastroTemplate } from './templates.js';
import { applyFormBindings } from './formValidation.js';

export function router(hash){
  const app = document.getElementById('app');
  const route = (hash || '#/').replace('#','');
  if(route === '/' || route === ''){
    app.innerHTML = HomeTemplate();
  } else if(route.startsWith('/projetos')){
    app.innerHTML = ProjetosTemplate();
  } else if(route.startsWith('/cadastro')){
    app.innerHTML = CadastroTemplate();
    applyFormBindings();
  } else {
    app.innerHTML = '<section class="container"><h2>Página não encontrada</h2></section>';
  }
}
