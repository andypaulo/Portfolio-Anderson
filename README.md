# Portfólio — Anderson Paulo de Sousa

Portfólio pessoal de **Anderson Paulo de Sousa**, Desenvolvedor Full-Stack.

Acesse online: https://portfolio-anderson.anderfilhopaulo.workers.dev/

## Stack

- **Front-end:** React 19, TypeScript, Tailwind CSS v4, Vite
- **Roteamento:** TanStack Router
- **Animações e ícones:** Lenis, Lucide React
- **Deploy:** Cloudflare Workers (`wrangler`)

## Funcionalidades

- **Página inicial (`/`):** apresentação, carrossel de projetos com navegação por teclado e barra de progresso, linha do tempo em *Sobre mim*, stack de tecnologias e links de contato.
- **Portfólio (`/portfolio`):** linha do tempo contínua com descrição de desafio e solução de cada projeto, galeria de miniaturas em WebP e visualização ampliada em modal.
- **Experiência e acessibilidade:** fundo interativo em canvas (pausa em aba oculta e versão estática no mobile), intro de carregamento por sessão, suporte a `prefers-reduced-motion`, foco visível, meta tags e Open Graph.

## Estrutura do projeto

```text
public/
  images/          # Imagens otimizadas em WebP
src/
  components/      # Navbar, Footer, fundo em canvas, intro, mockup/lightbox
  data/            # Dados dos projetos, experiência e tecnologias
  routes/          # Páginas (root, início e portfólio)
  styles/          # Estilos globais e tema
```

## Como rodar localmente

Pré-requisito: **Node.js 22+**.

```bash
# Instalar dependências
npm ci

# Ambiente de desenvolvimento
npm run dev

# Build de produção
npm run build

# Pré-visualização do build
npm run preview
```

### Scripts de verificação

```bash
npm run lint
npm run test
```

## Deploy

O deploy é feito em **Cloudflare Workers** com configuração em `wrangler.jsonc`.

## Contato

- **GitHub:** [github.com/andypaulo](https://github.com/andypaulo)
- **LinkedIn:** [linkedin.com/in/andersonsousa12](https://www.linkedin.com/in/andersonsousa12/)
- **E-mail:** [anderfilhopaulo@gmail.com](mailto:anderfilhopaulo@gmail.com)
