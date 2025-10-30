export function HomeTemplate(){
  return `
  <section class="home">
    <div class="container">
      <h1>ONG Esperança</h1>
      <p class="lead">Nossa missão é levar dignidade, alimento e oportunidades às pessoas em situação de vulnerabilidade social.</p>
      <img class="banner" src="imagens/ong.jpg" alt="Fotos de voluntários da ONG Esperança distribuindo alimentos e apoio">
      <p style="margin-top:16px"><a href="#/cadastro" data-link class="btn">Seja Voluntário</a></p>
    </div>
  </section>
  `;
}

export function ProjetosTemplate(){
  return `
  <section class="projetos">
    <div class="container">
      <h2>Nossos Projetos</h2>
      <div class="card-grid">
        <div class="card">
          <h3>Mãos Solidárias</h3>
          <p>Oferecemos refeições e kits de higiene para famílias e pessoas em situação de rua.</p>
          <span class="badge">Ação Social</span>
        </div>
        <div class="card">
          <h3>Educar para o Futuro</h3>
          <p>Promovemos cursos gratuitos e oficinas para capacitação profissional e geração de renda.</p>
          <span class="badge">Educação</span>
        </div>
        <div class="card">
          <h3>Esperança em Casa</h3>
          <p>Campanhas de arrecadação e entrega de cestas básicas e roupas em comunidades carentes.</p>
          <span class="badge">Doação</span>
        </div>
        <div class="card">
          <h3>Como Doar</h3>
          <p>Você pode contribuir com qualquer valor e ajudar a manter nossos projetos ativos. Doe alimentos, roupas, produtos de higiene ou faça uma contribuição financeira.</p>
          <span class="badge">Solidariedade</span>
          <p style="margin-top:12px;"><strong>Chave PIX:</strong><br>contato@ongesperanca.org</p>
        </div>
      </div>
    </div>
  </section>
  `;
}

export function CadastroTemplate(){
  return `
  <section class="cadastro">
    <div class="container">
      <h2>Cadastro de Voluntário</h2>
      <p class="lead">Junte-se à ONG Esperança e ajude a transformar vidas por meio da solidariedade e do amor ao próximo.</p>
      <form id="formCadastro" novalidate>
        <label for="nome">Nome Completo</label>
        <input id="nome" name="nome" type="text" required minlength="3">
        <div id="erro-nome" class="form-error" aria-live="polite"></div>

        <label for="email">E-mail</label>
        <input id="email" name="email" type="email" required>
        <div id="erro-email" class="form-error" aria-live="polite"></div>

        <label for="cpf">CPF</label>
        <input id="cpf" name="cpf" type="text" inputmode="numeric" required maxlength="14" placeholder="000.000.000-00">
        <div id="erro-cpf" class="form-error" aria-live="polite"></div>

        <label for="telefone">Telefone</label>
        <input id="telefone" name="telefone" type="tel" inputmode="tel" required maxlength="15" placeholder="(11) 99999-9999">
        <div id="erro-telefone" class="form-error" aria-live="polite"></div>

        <button type="submit" class="btn">Enviar Cadastro</button>
      </form>
      <div id="mensagem" aria-live="polite"></div>
    </div>
  </section>
  `;
}
