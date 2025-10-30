# ONG Esperança — Projeto SPA (Entrega III)

Este repositório contém o projeto da ONG Esperança (tema escuro por padrão) com SPA em JavaScript, templates, validação de formulários, armazenamento local e modo de alto contraste (alternável no menu).

## Estrutura do projeto
- `index.html` — página base (SPA)
- `css/style.css` — estilos (dark + high-contrast)
- `js/` — módulos JavaScript
  - `main.js` — ponto de entrada
  - `router.js` — roteamento por hash
  - `templates.js` — templates de páginas
  - `formValidation.js` — validação e máscaras
  - `storage.js` — wrappers para localStorage
  - `contrast.js` — alternador de alto contraste
- `imagens/` — logotipo e banners

## Como executar (local)
Recomendado rodar com servidor local para suportar módulos ES:
```bash
# usando http-server (Node.js)
npx http-server . -c-1  # abre em http://localhost:8080
# ou com Live Server do VS Code
```

## Controle de versão — GitFlow (exemplo)
Sugerimos usar GitFlow e commits semânticos. Exemplo de fluxo:
```bash
# inicializar repositório
git init
git checkout -b main
git commit --allow-empty -m "chore: iniciar repositório"

# criar branch develop
git checkout -b develop

# criar feature
git checkout -b feature/alta-contraste
# depois de implementar:
git add .
git commit -m "feat(a11y): adicionar alto contraste no menu"
git push -u origin feature/alta-contraste
# abrir PR para develop -> revisão -> merge

# quando pronto para release:
git checkout develop
git checkout -b release/1.0.0
# testes, ajustes...
git commit -m "chore(release): preparar release 1.0.0"
git checkout main
git merge --no-ff release/1.0.0
git tag -a v1.0.0 -m "v1.0.0"

# hotfix exemplo:
git checkout -b hotfix/fix-cpf main
# corrigir bug, commit, merge para main e develop
```

## Acessibilidade (WCAG)
- Tema escuro por padrão; botão "Alto Contraste" no menu alterna para modo de alto contraste.
- Todas as mensagens de erro usam `aria-live="polite"`.
- Navegação por teclado testada: links, botão de contraste e formulário acessíveis via Tab/Enter.
- Foco visível implementado via `outline` consistente.