# PROJECT-SETUP.md

## 1. Objetivo

Este documento define o procedimento oficial para iniciar o projeto de e-commerce de perfumaria e beleza.

O objetivo é garantir que qualquer desenvolvedor ou agente de IA consiga preparar o ambiente de desenvolvimento de forma consistente, reproduzível e segura.

Este documento deve ser seguido antes da implementação das funcionalidades do produto.

---

# 2. Stack Oficial

## Frontend

```text
Next.js
React
TypeScript
Tailwind CSS
shadcn/ui
Axios
Zod
Lucide React
Framer Motion
```

## Backend

```text
Node.js
Express
TypeScript
```

## Database

```text
MongoDB
Mongoose
```

## Authentication

```text
Firebase Authentication
Google Sign-In
```

## Image Storage

```text
ImageKit
```

## CI/CD

```text
GitHub Actions
```

---

# 3. Requisito de Ambiente

O ambiente de desenvolvimento deverá possuir:

```text
Node.js
npm
Git
MongoDB access
Firebase project
ImageKit account
GitHub repository
```

A versão exata do Node.js deverá ser definida no projeto e fixada através de:

```text
.nvmrc
```

e/ou:

```text
package.json
engines
```

Não assumir versões diferentes entre ambientes.

---

# 4. Estrutura Inicial do Repositório

O projeto deverá utilizar uma estrutura organizada para separar frontend, backend e documentação.

Estrutura inicial recomendada:

```text
project-root/
│
├── .claude/
│   ├── agents/
│   └── skills/
│
├── docs/
│   ├── PROJECT-BRIEF.md
│   ├── REQUIREMENTS.md
│   ├── ACCEPTANCE-CRITERIA.md
│   ├── ROADMAP.md
│   ├── TECH-STACK.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE-SCHEMA.md
│   ├── DEVELOPMENT-RULES.md
│   └── PROJECT-SETUP.md
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── features/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── schemas/
│   ├── types/
│   └── public/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── integrations/
│   │   ├── middleware/
│   │   ├── modules/
│   │   ├── shared/
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   └── tests/
│
├── .github/
│   └── workflows/
│
├── .gitignore
├── .nvmrc
├── package.json
└── README.md
```

A estrutura poderá evoluir conforme o projeto crescer, mas alterações estruturais importantes deverão ser justificadas.

---

# 5. Monorepo

O projeto deverá utilizar um repositório Git único contendo:

```text
frontend/
backend/
docs/
.claude/
```

O objetivo é manter frontend e backend versionados em conjunto.

A adoção de workspaces poderá ser considerada posteriormente.

Não adicionar ferramentas de monorepo complexas sem necessidade real.

---

# 6. Inicialização do Git

Inicializar:

```bash
git init
```

Configurar o repositório remoto no GitHub.

Depois:

```bash
git add .
git commit -m "chore: initialize project"
```

O primeiro commit deverá conter somente a fundação inicial.

---

# 7. Node.js

Definir uma versão LTS suportada para o projeto.

Exemplo de política:

```text
Node.js LTS
```

Criar:

```text
.nvmrc
```

Exemplo:

```text
<PROJECT_NODE_VERSION>
```

A versão definitiva deverá ser escolhida antes do bootstrap.

Todos os ambientes deverão utilizar a mesma versão principal.

---

# 8. Frontend Bootstrap

Criar a aplicação Next.js com TypeScript.

Exemplo conceitual:

```bash
npx create-next-app@latest frontend
```

Durante a configuração, utilizar:

```text
TypeScript: Yes
ESLint: Yes
Tailwind CSS: Yes
App Router: Yes
src directory: conforme decisão arquitetural
```

A configuração final deverá seguir `TECH-STACK.md`.

---

# 9. Frontend Dependencies

Instalar as dependências oficiais necessárias.

Exemplo:

```bash
npm install axios zod lucide-react framer-motion
```

Adicionar/configurar:

```text
shadcn/ui
```

Apenas dependências realmente utilizadas deverão ser instaladas.

Não instalar bibliotecas adicionais sem necessidade.

---

# 10. shadcn/ui

Configurar shadcn/ui após o bootstrap do Next.js.

Os componentes deverão ser adicionados conforme necessidade.

Não instalar todo o catálogo de componentes sem necessidade.

Componentes iniciais sugeridos:

```text
button
input
label
card
dialog
dropdown-menu
select
sheet
table
tabs
toast/sonner
form
skeleton
separator
```

A seleção definitiva deverá acompanhar a implementação.

---

# 11. Frontend Environment

Criar:

```text
frontend/.env.local
```

Exemplo conceitual:

```env
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT=
NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY=
```

Somente variáveis que realmente precisam ser públicas poderão utilizar o prefixo:

```text
NEXT_PUBLIC_
```

Nenhum secret privado deverá ser colocado em variável pública.

---

# 12. Firebase

Criar um projeto no Firebase.

Ativar:

```text
Authentication
```

Ativar o provedor:

```text
Google
```

Configurar o domínio/aplicação de acordo com os ambientes.

A integração deve possuir:

```text
Development
Staging
Production
```

quando a infraestrutura final exigir ambientes separados.

---

# 13. Firebase — Frontend

O frontend deverá utilizar o Firebase SDK para iniciar autenticação Google.

Fluxo:

```text
Cliente
↓
Login Google
↓
Firebase
↓
ID Token
↓
Frontend
```

O frontend não deverá determinar a role do usuário.

---

# 14. Firebase — Backend

O backend deverá validar tokens do Firebase através do mecanismo oficial apropriado.

Fluxo:

```text
Frontend
↓
Bearer Token
↓
Express Middleware
↓
Firebase Token Verification
↓
Firebase UID
↓
MongoDB User
```

O backend deverá encontrar ou criar o usuário interno conforme as regras do projeto.

---

# 15. Backend Bootstrap

Inicializar aplicação Node.js:

```bash
mkdir backend
cd backend
npm init -y
```

Instalar dependências principais:

```bash
npm install express mongoose cors helmet dotenv
```

Dependências de desenvolvimento:

```bash
npm install -D typescript tsx @types/node @types/express
```

Dependências adicionais deverão ser escolhidas conforme a implementação.

---

# 16. Backend TypeScript

Criar:

```text
backend/tsconfig.json
```

Configuração deverá priorizar:

```text
strict: true
```

A configuração deve suportar:

* Node.js;
* módulos utilizados;
* build;
* desenvolvimento com `tsx`.

---

# 17. Backend Structure

Inicialmente:

```text
backend/src/
├── config/
├── integrations/
├── middleware/
├── modules/
├── shared/
├── app.ts
└── server.ts
```

---

# 18. Backend Entry Points

## `app.ts`

Responsável por:

* criar Express app;
* configurar middleware;
* configurar rotas;
* configurar error handler.

## `server.ts`

Responsável por:

* iniciar servidor;
* conectar dependências necessárias;
* iniciar listening.

Não misturar toda a aplicação em um único arquivo.

---

# 19. MongoDB

Criar banco MongoDB para desenvolvimento.

A connection string deverá ser fornecida através de:

```env
MONGODB_URI=
```

Não armazenar:

* usuário;
* senha;
* connection string

diretamente no código.

---

# 20. Mongoose

Criar conexão centralizada:

```text
backend/src/config/database.ts
```

A aplicação deverá:

1. carregar variáveis;
2. validar configuração;
3. conectar ao MongoDB;
4. iniciar a aplicação.

Erros de conexão deverão ser tratados explicitamente.

---

# 21. MongoDB Environments

Quando aplicável, utilizar bancos separados para:

```text
development
staging
production
```

Nunca conectar desenvolvimento diretamente ao banco de produção.

---

# 22. Firebase Secrets

Credenciais privadas do backend não deverão ser armazenadas no frontend.

Exemplos de variáveis privadas:

```env
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

Essas variáveis deverão existir somente no backend ou no sistema seguro de secrets do ambiente de execução.

---

# 23. ImageKit

Criar conta/projeto no ImageKit.

Configurar:

```env
IMAGEKIT_PUBLIC_KEY=
IMAGEKIT_PRIVATE_KEY=
IMAGEKIT_URL_ENDPOINT=
```

A chave privada deverá existir apenas no backend.

A chave pública poderá ser exposta quando necessário para o fluxo escolhido.

---

# 24. Imagens de Produtos

Fluxo esperado:

```text
Admin
↓
Frontend
↓
Upload autorizado
↓
ImageKit
↓
URL / File ID
↓
Backend
↓
MongoDB metadata
```

Evitar enviar imagens grandes através do backend sem necessidade.

A estratégia final de upload deverá considerar segurança e controle de acesso.

---

# 25. API Base URL

O frontend deverá consumir a API através de variável de ambiente:

```env
NEXT_PUBLIC_API_URL=
```

Exemplo:

```text
https://api.example.com
```

Em desenvolvimento:

```text
http://localhost:<BACKEND_PORT>
```

A porta definitiva deverá ser definida durante o bootstrap.

---

# 26. Axios

Criar cliente centralizado:

```text
frontend/lib/api.ts
```

ou estrutura equivalente.

Configurar:

* baseURL;
* timeout;
* interceptors;
* autenticação;
* tratamento de erros.

Não criar instâncias Axios diferentes sem necessidade.

---

# 27. API Authentication

As requisições autenticadas deverão utilizar o mecanismo definido no projeto.

Formato conceitual:

```http
Authorization: Bearer <Firebase-ID-Token>
```

O backend deverá validar o token.

---

# 28. API Health Check

Criar inicialmente:

```text
GET /api/health
```

Resposta esperada:

```json
{
  "status": "ok"
}
```

Este endpoint será utilizado para:

* diagnóstico;
* monitoramento;
* CI;
* deploy;
* testes básicos.

Não expor dados sensíveis.

---

# 29. Environment Variables

As variáveis deverão ser separadas por ambiente.

Exemplo:

```text
Development
Staging
Production
```

Arquivos locais nunca deverão conter secrets commitados.

---

# 30. `.gitignore`

O `.gitignore` deverá incluir pelo menos:

```text
node_modules/
.next/
dist/
coverage/

.env
.env.local
.env.development
.env.production

*.log
.DS_Store
```

O conteúdo final deverá refletir as necessidades do projeto.

---

# 31. Scripts do Frontend

O frontend deverá possuir scripts semelhantes a:

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint",
  "typecheck": "tsc --noEmit"
}
```

Os scripts deverão ser ajustados conforme a versão do Next.js utilizada.

---

# 32. Scripts do Backend

O backend deverá possuir scripts semelhantes a:

```json
{
  "dev": "tsx watch src/server.ts",
  "build": "tsc",
  "start": "node dist/server.js",
  "lint": "...",
  "typecheck": "tsc --noEmit",
  "test": "..."
}
```

Os comandos definitivos deverão refletir as ferramentas realmente instaladas.

---

# 33. Root Scripts

O projeto poderá possuir scripts na raiz para executar frontend e backend.

Exemplo:

```text
dev
build
test
lint
typecheck
```

Uma ferramenta específica de execução concorrente poderá ser adicionada se realmente facilitar o desenvolvimento.

Evitar dependências desnecessárias.

---

# 34. Testing Bootstrap

A estratégia de testes deverá ser definida antes da implementação crítica.

Categorias:

```text
Unit
Integration
E2E
```

O projeto deverá possuir estrutura separada para cada categoria quando necessário.

---

# 35. CI Inicial

Criar:

```text
.github/workflows/ci.yml
```

Fluxo mínimo:

```text
Checkout
↓
Setup Node
↓
npm install / npm ci
↓
Lint
↓
Typecheck
↓
Tests
↓
Build
```

Frontend e backend deverão ser validados.

---

# 36. Pull Request Checks

Pull Requests deverão executar automaticamente:

* lint;
* typecheck;
* testes;
* build.

A política do GitHub deverá impedir merge quando os checks obrigatórios falharem.

---

# 37. Secrets no GitHub Actions

Secrets deverão ser configurados no GitHub para:

* Firebase;
* MongoDB;
* ImageKit;
* demais integrações privadas;
* deploy.

Nunca colocar secret diretamente dentro de:

```yaml
.github/workflows/*.yml
```

---

# 38. Branch Strategy

Estrutura inicial:

```text
main
develop
feature/*
fix/*
hotfix/*
```

A política definitiva poderá simplificar esse modelo caso o tamanho da equipe recomende.

---

# 39. Primeiro Commit

O primeiro commit deverá conter somente a fundação.

Exemplo:

```text
chore: initialize ecommerce project
```

Não adicionar funcionalidades comerciais no primeiro commit.

---

# 40. Bootstrap Validation

Antes de iniciar desenvolvimento de funcionalidades:

### Frontend

* [ ] Next.js inicia.
* [ ] TypeScript funciona.
* [ ] Tailwind funciona.
* [ ] shadcn/ui configurado.
* [ ] Axios configurado.
* [ ] Zod configurado.
* [ ] Lucide React configurado.
* [ ] Framer Motion configurado.
* [ ] Build funciona.

### Backend

* [ ] Express inicia.
* [ ] TypeScript funciona.
* [ ] MongoDB conecta.
* [ ] Mongoose funciona.
* [ ] `/api/health` funciona.
* [ ] Error handler funciona.
* [ ] Build funciona.

### Authentication

* [ ] Firebase configurado.
* [ ] Google provider habilitado.
* [ ] Frontend consegue iniciar autenticação.
* [ ] Backend consegue validar token.

### Storage

* [ ] ImageKit configurado.
* [ ] Upload de teste funciona.
* [ ] URL de teste é retornada.

### CI/CD

* [ ] GitHub Actions executa.
* [ ] Lint passa.
* [ ] Typecheck passa.
* [ ] Testes passam.
* [ ] Build passa.

---

# 41. Não Implementar Ainda

Durante o bootstrap, NÃO implementar:

* catálogo completo;
* checkout;
* pagamento real;
* carrinho completo;
* cupons;
* avaliações;
* dashboard completo;
* funcionalidades avançadas.

O objetivo desta etapa é somente preparar a fundação.

---

# 42. Ordem Oficial de Setup

A ordem recomendada é:

```text
1. Git
2. Node.js
3. Repository
4. Documentation
5. Frontend
6. Backend
7. MongoDB
8. Firebase
9. ImageKit
10. Environment variables
11. API health check
12. Authentication validation
13. Testing setup
14. GitHub Actions
15. CI validation
```

---

# 43. Primeiro Marco

O setup será considerado concluído quando:

```text id="boqvmi"
Frontend inicia
        +
Backend inicia
        +
MongoDB conecta
        +
Firebase autentica
        +
ImageKit funciona
        +
Health check funciona
        +
Tests executam
        +
CI passa
```

Sem funcionalidades comerciais.

---

# 44. Regra para Agentes de IA

O agente responsável pelo bootstrap deverá:

1. Ler todos os documentos da pasta `docs/`.
2. Ler `.claude/agents/`.
3. Ler `.claude/skills/`.
4. Inspecionar o ambiente atual.
5. Verificar versões instaladas.
6. Não sobrescrever arquivos existentes sem analisar.
7. Não instalar dependências desnecessárias.
8. Não implementar funcionalidades comerciais.
9. Criar um plano de setup antes da execução.
10. Validar cada etapa após executá-la.
11. Reportar qualquer incompatibilidade.
12. Não inventar credenciais.
13. Nunca criar secrets fictícios que possam ser confundidos com secrets reais.
14. Não usar dados de produção no ambiente de desenvolvimento.

---

# 45. Definition of Done — Setup

O setup somente estará concluído quando:

* [ ] Estrutura do repositório criada.
* [ ] Frontend inicializado.
* [ ] Backend inicializado.
* [ ] TypeScript configurado.
* [ ] MongoDB conectado.
* [ ] Mongoose configurado.
* [ ] Firebase configurado.
* [ ] Google Authentication configurado.
* [ ] ImageKit configurado.
* [ ] Axios configurado.
* [ ] Zod configurado.
* [ ] Tailwind configurado.
* [ ] shadcn/ui configurado.
* [ ] Lucide React configurado.
* [ ] Framer Motion configurado.
* [ ] Health check funcionando.
* [ ] Environment variables documentadas.
* [ ] `.gitignore` configurado.
* [ ] Test infrastructure configurada.
* [ ] GitHub Actions funcionando.
* [ ] Lint passando.
* [ ] Typecheck passando.
* [ ] Testes passando.
* [ ] Build passando.
* [ ] Nenhum secret versionado.
* [ ] Nenhum dado de produção utilizado.

---

# 46. Regra Final

O bootstrap deve produzir uma **fundação limpa e verificável**.

Depois do setup:

```text
SETUP
  ↓
ARCHITECTURE
  ↓
IMPLEMENTATION
  ↓
TESTING
  ↓
VALIDATION
```

Nenhuma funcionalidade comercial deverá ser considerada iniciada antes da conclusão e validação do setup.
