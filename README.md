# Portfólio — Maria Eduarda de Jezus Guimarães

Portfólio pessoal construído com **React + Vite**, sem dependências além do React.

## Executar localmente

Requisitos: [Node.js](https://nodejs.org/) 20 ou superior.

```bash
npm install       # instala as dependências
npm run dev       # servidor de desenvolvimento em http://localhost:5173
npm run build     # gera a versão de produção em dist/
npm run preview   # serve a pasta dist/ localmente para conferência
```

## Editar o conteúdo

Todo o texto e todos os links ficam em **`src/data/profile.js`**:

| O que mudar | Onde |
| --- | --- |
| LinkedIn e e-mail | `links.linkedin` e `links.email` (vazios = não aparecem no site) |
| Link do repositório Text-to-SQL | `projects[0].github` (vazio = mostra "Repositório em breve") |
| Situação de cada projeto | campo `status` de cada projeto (`tone: 'active'` = selo verde) |
| Habilidades | array `skills` |
| Experiência | array `experience` |

## Estrutura

```
src/
├── components/   # Header, Hero, About, Projects, ProjectCard, Skills, Experience, Contact, Footer…
├── data/         # profile.js — conteúdo do site
├── hooks/        # menu ativo e animação de entrada
└── styles/       # global.css — tokens de design e estilos por seção
```

## Publicar gratuitamente

### Opção 1 — GitHub Pages (workflow já incluído)

1. Crie um repositório no GitHub e envie o projeto para a branch `main`.
2. No repositório, abra **Settings → Pages** e, em *Source*, escolha **GitHub Actions**.
3. A cada push na `main`, o workflow `.github/workflows/deploy.yml` gera e publica o site em
   `https://<usuario>.github.io/<repositorio>/`.

Dica: se o repositório se chamar `<usuario>.github.io`, o site fica na raiz `https://<usuario>.github.io/`.

### Opção 2 — Vercel ou Netlify

1. Importe o repositório em [vercel.com](https://vercel.com) ou [netlify.com](https://netlify.com).
2. Configurações (geralmente detectadas automaticamente):
   - Build command: `npm run build`
   - Output directory: `dist`
