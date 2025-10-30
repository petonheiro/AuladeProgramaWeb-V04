import { salvarDados } from './storage.js';

function maskCPF(v){
  return v.replace(/\D/g,'').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2').slice(0,14);
}
function maskTel(v){
  return v.replace(/\D/g,'').replace(/^(\d{2})(\d)/,'($1) $2').replace(/(\d{5})(\d{4})$/,'$1-$2').slice(0,15);
}

export function applyFormBindings(){
  const form = document.getElementById('formCadastro');
  if(!form) return;

  const cpf = form.querySelector('#cpf');
  const tel = form.querySelector('#telefone');

  if(cpf) cpf.addEventListener('input', e => e.target.value = maskCPF(e.target.value));
  if(tel) tel.addEventListener('input', e => e.target.value = maskTel(e.target.value));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const cpfV = form.cpf.value.trim();
    const telV = form.telefone.value.trim();

    form.querySelectorAll('.form-error').forEach(el => el.textContent='');

    const errors = [];
    if(nome.length < 3) errors.push({id:'erro-nome', msg:'Nome muito curto.'});
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push({id:'erro-email', msg:'E-mail inválido.'});
    if(!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpfV)) errors.push({id:'erro-cpf', msg:'CPF inválido (use 000.000.000-00).'});
    if(!/^\(\d{2}\) \d{4,5}-\d{4}$/.test(telV)) errors.push({id:'erro-telefone', msg:'Telefone inválido.'});

    if(errors.length){
      errors.forEach(err => {
        const el = document.getElementById(err.id);
        if(el) el.textContent = err.msg;
      });
      const mensagem = document.getElementById('mensagem');
      mensagem.innerHTML = '<div class="alert" role="alert" style="background:#2b0f0f;color:#ffdede">Corrija os erros e tente novamente.</div>';
      return;
    }

    const voluntario = { nome, email, cpf: cpfV, telefone: telV, createdAt: new Date().toISOString() };
    salvarDados('voluntario', voluntario);
    document.getElementById('mensagem').innerHTML = '<div class="alert" role="status" style="background:#0f2b17;color:#c8f7d0">Cadastro realizado com sucesso!</div>';
    form.reset();
  });
}
