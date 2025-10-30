export function initContrastToggle(){
  const btn = document.getElementById('contrasteToggle');
  if(!btn) return;
  const body = document.body;
  // restore preference
  const pref = localStorage.getItem('ong_contrast');
  if(pref === 'high') {
    body.setAttribute('data-theme','high-contrast');
    btn.setAttribute('aria-pressed','true');
    btn.textContent = 'Normal';
  } else {
    body.setAttribute('data-theme','dark');
    btn.setAttribute('aria-pressed','false');
    btn.textContent = 'Alto Contraste';
  }

  btn.addEventListener('click', () => {
    const isHigh = body.getAttribute('data-theme') === 'high-contrast';
    if(isHigh){
      body.setAttribute('data-theme','dark');
      btn.setAttribute('aria-pressed','false');
      btn.textContent = 'Alto Contraste';
      localStorage.setItem('ong_contrast','dark');
    } else {
      body.setAttribute('data-theme','high-contrast');
      btn.setAttribute('aria-pressed','true');
      btn.textContent = 'Normal';
      localStorage.setItem('ong_contrast','high');
    }
    btn.focus();
  });

  // keyboard support: Enter and Space
  btn.addEventListener('keydown', (e) => {
    if(e.key === 'Enter' || e.key === ' '){
      e.preventDefault();
      btn.click();
    }
  });
}
