# TECH-STACK.md

## 1. Objetivo

Este documento define a stack tecnológica oficial do projeto de e-commerce de perfumaria e beleza.

A stack deverá ser considerada a referência oficial para desenvolvimento, revisão arquitetural e tomada de decisões técnicas.

Qualquer alteração significativa na stack deverá ser justificada e documentada antes da implementação.

---

# 2. Arquitetura Tecnológica Geral

```text
┌──────────────────────────────┐
│         CLIENTE              │
│ Browser / Mobile Browser     │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│          FRONTEND            │
│ Next.js + TypeScript         │
│ Tailwind CSS + shadcn/ui     │
│ Axios + Zod                  │
│ Lucide React                 │
│ Framer Motion                │
└──────────────┬───────────────┘
               │ HTTPS / API
               ▼
┌──────────────────────────────┐
│           BACKEND            │
│ Node.js + Express            │
│ TypeScript                   │
│ Validation / Business Rules  │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│          DATABASE            │
│ MongoDB + Mongoose            │
└──────────────────────────────┘

Additional Services:

Firebase Authentication
ImageKit
GitHub Actions
```

---

# 3. Frontend

## 3.1 Next.js

Framework principal da aplicação web.

Responsabilidades:

* Renderização das páginas;
* Roteamento;
* Componentização;
* SEO;
* Server/Client Components quando apropriado;
* Integração com o backend;
* Estrutura da aplicação;
* Performance do frontend.

Next.js deverá ser utilizado como framework da loja e não apenas como camada de páginas.

---

## 3.2 TypeScript

Linguagem principal do frontend e também do backend.

Configuração esperada:

```text
strict: true
```

Objetivos:

* segurança de tipos;
* maior previsibilidade;
* melhor manutenção;
* redução de erros;
* contratos explícitos entre módulos.

Evitar `any` sem justificativa técnica.

---

## 3.3 Tailwind CSS

Sistema principal de estilização.

Responsabilidades:

* layout;
* responsividade;
* espaçamento;
* tipografia;
* estados visuais;
* design consistente.

Evitar CSS duplicado quando uma solução consistente com Tailwind for suficiente.

CSS customizado poderá existir quando realmente necessário.

---

## 3.4 shadcn/ui

Biblioteca/base de componentes da interface.

Usar para criar e manter componentes como:

* Button;
* Input;
* Dialog;
* Dropdown;
* Select;
* Tabs;
* Card;
* Table;
* Form;
* Toast;
* Sheet;
* Tooltip.

Os componentes deverão permanecer consistentes com o design system do projeto.

Não instalar componentes duplicados de várias bibliotecas sem necessidade.

---

## 3.5 Axios

Cliente HTTP principal para comunicação entre frontend e backend.

Responsabilidades:

* chamadas REST;
* interceptors;
* tratamento centralizado de erros;
* headers;
* autenticação;
* comunicação com API.

Evitar espalhar configurações duplicadas de Axios pelo projeto.

Preferir um cliente HTTP centralizado.

---

## 3.6 Zod

Biblioteca principal para validação de dados no frontend.

Uso esperado:

* formulários;
* query parameters quando necessário;
* respostas externas quando apropriado;
* validação de payloads;
* validação de dados antes do envio.

A validação frontend melhora UX, mas nunca substitui a validação do backend.

---

## 3.7 Lucide React

Biblioteca oficial de ícones da interface.

Usar para:

* navegação;
* ações;
* estados;
* indicadores;
* botões;
* interface administrativa.

Evitar misturar múltiplas bibliotecas de ícones sem necessidade.

---

## 3.8 Framer Motion

Biblioteca de animações.

Uso permitido para:

* transições de página;
* microinterações;
* animações de elementos;
* feedback visual;
* animações de entrada/saída.

As animações não devem:

* prejudicar performance;
* impedir interação;
* dificultar acessibilidade;
* substituir feedback funcional.

---

# 4. Backend

## 4.1 Node.js

Runtime do backend.

Responsabilidades:

* execução da API;
* processamento de regras;
* integração com banco;
* integração com serviços externos.

---

## 4.2 Express

Framework HTTP/API.

Responsabilidades:

* rotas;
* middleware;
* controllers;
* autenticação;
* autorização;
* validação;
* tratamento de erros.

A lógica de negócio não deverá ficar concentrada nos controllers.

---

## 4.3 TypeScript

Também será utilizado no backend.

Configuração esperada:

```text
strict: true
```

O backend deverá possuir tipagem explícita para:

* requests;
* responses;
* entidades;
* serviços;
* integrações;
* erros.

---

# 5. Database

## 5.1 MongoDB

Banco de dados principal.

Responsabilidades:

* usuários;
* produtos;
* categorias;
* pedidos;
* carrinhos;
* estoque;
* pagamentos;
* cupons;
* avaliações;
* demais dados persistentes.

---

## 5.2 Mongoose

ODM oficial para MongoDB.

Responsabilidades:

* schemas;
* models;
* validações;
* indexes;
* relacionamentos por referência quando apropriado;
* operações de persistência.

Não usar Mongoose para mascarar regras de negócio.

As regras de domínio deverão permanecer na camada de aplicação/domínio.

---

# 6. Authentication

## 6.1 Firebase Authentication

Firebase será utilizado como provedor de autenticação.

Método principal:

```text
Google Authentication
```

Fluxo:

```text
Cliente
   ↓
Firebase Authentication
   ↓
Google
   ↓
Firebase ID Token
   ↓
Frontend
   ↓
Backend
   ↓
Token Verification
   ↓
Identidade autenticada
```

---

## 6.2 Responsabilidades do Firebase

Firebase será responsável por:

* autenticação Google;
* identidade do usuário;
* emissão do token;
* gerenciamento da sessão de autenticação conforme arquitetura adotada.

---

## 6.3 Responsabilidades do Backend

O backend será responsável por:

* validar o token recebido;
* identificar o usuário;
* criar/atualizar o perfil interno;
* aplicar autorização;
* definir roles;
* proteger recursos;
* validar ownership.

O Firebase Authentication não substitui autorização de negócio.

---

# 7. Storage

## 7.1 ImageKit

ImageKit será utilizado para armazenamento e entrega de imagens.

Uso esperado:

* imagens de produtos;
* banners;
* imagens promocionais;
* imagens de categorias;
* outros assets comerciais.

---

## 7.2 Responsabilidades

ImageKit será responsável por:

* armazenamento;
* transformação;
* otimização;
* CDN;
* entrega de imagens.

O banco deverá armazenar referências/metadados das imagens, não necessariamente os arquivos binários.

---

# 8. CI/CD

## 8.1 GitHub Actions

GitHub Actions será utilizado como plataforma principal de CI/CD.

Pipeline mínimo:

```text
Push / Pull Request
        ↓
Install
        ↓
Lint
        ↓
Type Check
        ↓
Unit Tests
        ↓
Build
        ↓
Integration/E2E quando configurado
```

---

# 9. Qualidade Automatizada

A cada Pull Request, sempre que aplicável:

* lint;
* typecheck;
* testes;
* build.

Falhas críticas deverão impedir merge quando a política do repositório estiver configurada para isso.

---

# 10. API

O backend deverá expor API HTTP baseada em REST.

Exemplos:

```text
/api/auth
/api/products
/api/categories
/api/brands
/api/cart
/api/checkout
/api/orders
/api/payments
/api/inventory
/api/coupons
/api/reviews
/api/admin
```

A nomenclatura poderá evoluir, mas deverá permanecer consistente.

---

# 11. Comunicação entre Frontend e Backend

```text
Next.js
   ↓
Axios
   ↓
Express API
   ↓
Application Services
   ↓
Mongoose
   ↓
MongoDB
```

Frontend não deverá acessar MongoDB diretamente.

---

# 12. Segurança

A stack deverá seguir:

* HTTPS;
* secrets em environment variables;
* token validation;
* authorization;
* input validation;
* rate limiting;
* CORS configurado;
* sanitização quando necessária;
* logs sem dados sensíveis;
* controle de permissões.

---

# 13. Variáveis de Ambiente

Exemplos conceituais:

```text
NEXT_PUBLIC_...
API_URL
MONGODB_URI
FIREBASE_PROJECT_ID
FIREBASE_CLIENT_EMAIL
FIREBASE_PRIVATE_KEY
IMAGEKIT_PUBLIC_KEY
IMAGEKIT_PRIVATE_KEY
IMAGEKIT_URL_ENDPOINT
```

Os nomes finais deverão ser definidos na implementação.

Secrets nunca deverão ser commitados.

---

# 14. Testes

A estratégia de testes deverá contemplar:

### Unitários

Regras de negócio.

### Integração

API + banco + serviços.

### E2E

Fluxos críticos de compra e administração.

---

# 15. Princípios de Stack

A stack deve privilegiar:

```text
Segurança
↓
Confiabilidade
↓
Manutenibilidade
↓
Performance
↓
Experiência
```

Não instalar uma nova biblioteca para resolver um problema que a stack atual já resolve adequadamente.

---

# 16. Regra de Mudança de Stack

Qualquer mudança em:

* framework;
* banco;
* autenticação;
* storage;
* CI/CD;
* biblioteca estrutural;

deverá incluir:

1. Motivação;
2. Benefícios;
3. Riscos;
4. Impacto;
5. Alternativas avaliadas;
6. Plano de migração quando necessário.

Não substituir tecnologia crítica apenas por preferência pessoal.
