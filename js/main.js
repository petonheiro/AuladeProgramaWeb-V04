import { router } from './router.js';
import { applyFormBindings } from './formValidation.js';
import { initContrastToggle } from './contrast.js';

// boot app
function boot(){
  router(window.location.hash || '#/');
  // link delegation
  document.body.addEventListener('click', (e) => {
    const a = e.target.closest('[data-link]');
    if(a){
      e.preventDefault();
      window.location.hash = a.getAttribute('href').replace('#','');
    }
  });
  // on hash change
  window.addEventListener('hashchange', () => router(window.location.hash));
  // global form bindings
  applyFormBindings();
  // contrast toggle
  initContrastToggle();
}

document.addEventListener('DOMContentLoaded', boot);
