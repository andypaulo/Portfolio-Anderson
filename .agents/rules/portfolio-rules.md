# Regras do projeto: Portfólio (Anderson)

## Stack (não trocar)
React 19, TypeScript, TanStack Start + Router, Tailwind v4, Vite, deploy em Cloudflare Worker.
Animações: Motion (framer-motion) e Lenis. Ícones: lucide-react.

## Economia de tokens (ponytail)
- Use a skill `ponytail`: menor mudança que resolve o pedido, sem over-engineering.
- Não releia arquivos que já leu. Leia só o necessário.
- Respostas curtas: diga o que mudou em 1 a 3 linhas, sem recapitular.
- Não adicione nada que não pedi (componentes, libs, refactors, comentários extras).
- Se algo estiver ambíguo, pergunte antes de gerar.

## Git
- Branches: `main` (estável) e `develop` (desenvolvimento). Nunca altere a `main`.
- Para cada tarefa, crie uma branch a partir da `develop`: `feat/nome`, `fix/nome`, `refactor/nome`.
- Faça vários commits pequenos na mesma branch.
- Nunca faça `git push` nem merge. Eu faço os dois.
- Commits no padrão Conventional Commits: tipo em inglês, descrição em pt-br.
  Ex.: `feat: adiciona carrossel de projetos na página inicial`

## Verificação
- Rode lint, Vitest e build uma única vez, ao terminar o trabalho da branch (não a cada commit).
- Mostre só os erros. Se tudo passar, diga apenas "ok".
- Use `playwright-cli` para screenshots apenas quando eu pedir ou ao concluir uma mudança visual.

## Animações
- Animar apenas `transform` e `opacity`. Use CSS quando bastar; Motion para reveals, carrossel e layout.
- Lenis para rolagem suave.
- Fundo interativo: partículas/estrelas em canvas que reagem ao mouse. Leve, pausa quando a aba está oculta, versão estática no mobile.
- Intro de carregamento curta (até ~1,5 s), exibida uma vez por sessão, com opção de pular.
- Respeitar `prefers-reduced-motion` em tudo (desativa fundo interativo, intro e lenis).
- Sem animação que cause layout shift.

## Qualidade
- Mobile first, boa acessibilidade (teclado, contraste, foco visível, `alt`).
- Imagens em WebP, com tamanho declarado e `loading="lazy"` (exceto a do hero).
- Meta tags e Open Graph em cada página.
- Skills de apoio: `design-taste-frontend` ao criar/refinar UI e `web-design-guidelines` na revisão final.

## Conteúdo
- Posicionamento: Desenvolvedor Full-Stack. Português do Brasil, tom profissional e direto.
- Não mencionar QA/testes nem montagem de PC. Não inventar experiência, números ou resultados.
- Não alterar a foto do hero até eu pedir.
- Projetos ficam em um array de dados (image, demo e github opcionais); botões só aparecem se houver link.
