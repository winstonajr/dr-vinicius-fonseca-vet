# Dr. Vinícius Fonseca — Atendimento Veterinário Domiciliar

Site institucional e canal de agendamento para o médico veterinário Dr. Vinícius Andrade da Fonseca João (CRMV-SP 73773), focado em atendimento domiciliar para cães e gatos na Baixada Santista (São Vicente, Santos, Praia Grande e Cubatão).

Produção: [drviníciusfonseca.vet.br](https://www.drviníciusfonseca.vet.br/)

## Stack

- **Framework:** Next.js 15 (App Router, Turbopack) e React 19
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS v4
- **CMS:** Sanity (`next-sanity` e Sanity Studio em `/admin`)
- **Animações e carrossel:** Framer Motion e `react-fast-marquee`
- **Ícones:** Lucide React e React Icons

## Funcionalidades

- Apresentação de serviços clínicos, vacinação refrigerada, coleta de exames, fluidoterapia e orientações.
- Seletor de cidades atendidas com envio direto para o WhatsApp já contextualizado.
- Galeria de pacientes e imagens principais gerenciadas via Sanity Studio (`/admin`).
- SEO local com Open Graph, Twitter Cards, `sitemap.xml`, `robots.txt` e dados estruturados (`VeterinaryCare` em JSON-LD).

## Executando localmente

1. Instale as dependências:

```bash
npm ci
```

2. Configure as variáveis de ambiente em `.env.local` (com base no `.env.example`, quando disponível):

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=seu_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000` e o painel do Sanity Studio em `http://localhost:3000/admin`.

## Scripts

- `npm run dev` — inicia o servidor de desenvolvimento com Turbopack
- `npm run build` — gera o build de produção
- `npm run start` — inicia o servidor de produção
- `npm run lint` — executa a verificação do ESLint

## Autor

Desenvolvido por **WinstonAjr** — [GitHub](https://github.com/winstonajr) | [LinkedIn](https://linkedin.com/in/winstonajr)
