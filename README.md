# Nagila Melo — E-commerce de Perfumaria e Beleza

Plataforma de e-commerce para perfumes, cosméticos e produtos de cuidados pessoais.

A especificação completa do projeto vive em [`docs/`](docs/):

- [`PROJECT-BRIEF.md`](docs/PROJECT-BRIEF.md) — visão do produto
- [`REQUIREMENTS.md`](docs/REQUIREMENTS.md) — requisitos funcionais e não funcionais
- [`ACCEPTANCE-CRITERIA.md`](docs/ACCEPTANCE-CRITERIA.md) — critérios de aceite
- [`ROADMAP.md`](docs/ROADMAP.md) — fases do projeto
- [`TECH-STACK.md`](docs/TECH-STACK.md) — stack oficial
- [`ARCHITECTURE.md`](docs/ARCHITECTURE.md) — arquitetura
- [`DATABASE-SCHEMA.md`](docs/DATABASE-SCHEMA.md) — modelo de dados
- [`DEVELOPMENT-RULES.md`](docs/DEVELOPMENT-RULES.md) — regras de desenvolvimento
- [`PROJECT-SETUP.md`](docs/PROJECT-SETUP.md) — procedimento de setup

## Stack

- **Frontend:** Next.js + TypeScript + Tailwind CSS + shadcn/ui + Axios + Zod
- **Backend:** Node.js + Express + TypeScript + Mongoose
- **Database:** MongoDB (replica set — necessário para transactions)
- **Auth:** Firebase Authentication (Google Sign-In)
- **Storage:** ImageKit
- **CI/CD:** GitHub Actions

## Requisitos de ambiente

- Node.js conforme [`.nvmrc`](.nvmrc)
- MongoDB acessível como *replica set* (local via Docker/`mongod --replSet` ou MongoDB Atlas)
- Projeto Firebase com Authentication + provedor Google habilitado
- Conta ImageKit

## Como rodar

```bash
npm install

cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
# preencha as variáveis reais nos dois arquivos

npm run dev:backend    # http://localhost:4000
npm run dev:frontend   # http://localhost:3000
```

## Scripts da raiz

```bash
npm run build       # build de backend e frontend
npm run lint         # lint de backend e frontend
npm run typecheck    # typecheck de backend e frontend
npm run test         # testes de backend e frontend
```

## Estado atual

Fundação do projeto (Fase 1 do `ROADMAP.md`): estrutura de pastas, TypeScript estrito, Mongoose,
Firebase Authentication (Google Sign-In), ImageKit, `/api/health`, testes (unit/integration/e2e)
e CI configurados. Nenhuma funcionalidade comercial (catálogo, carrinho, checkout, pagamento) foi
implementada ainda — ver `docs/ROADMAP.md` para as próximas fases.
