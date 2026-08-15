# ARCHITECTURE.md

## 1. Objetivo

Definir a arquitetura estrutural da plataforma de e-commerce.

A aplicação deverá ser inicialmente um sistema modular composto por:

* Frontend Next.js;
* Backend Express;
* MongoDB;
* Firebase Authentication;
* ImageKit;
* GitHub Actions.

A arquitetura deverá permitir crescimento sem introduzir microserviços prematuramente.

---

# 2. Visão Geral

```text
                         INTERNET
                            │
                            ▼
                 ┌─────────────────────┐
                 │      Next.js        │
                 │      Frontend       │
                 └──────────┬──────────┘
                            │
                           HTTPS
                            │
                            ▼
                 ┌─────────────────────┐
                 │      Express API    │
                 │      Backend        │
                 └──────────┬──────────┘
                            │
              ┌─────────────┼─────────────┐
              │             │             │
              ▼             ▼             ▼
          MongoDB        Firebase      ImageKit
          Mongoose       Auth          Storage
```

---

# 3. Architectural Style

O projeto utilizará:

```text
Modular Monolith
+
REST API
+
Layered Architecture
+
Domain-oriented modules
```

Isso significa:

* um backend principal;
* módulos bem separados;
* responsabilidades claras;
* baixo acoplamento;
* possibilidade de extração futura de serviços caso realmente necessário.

---

# 4. Frontend Architecture

Estrutura recomendada:

```text
frontend/
├── app/
├── components/
├── features/
├── hooks/
├── lib/
├── services/
├── schemas/
├── types/
└── styles/
```

---

# 5. Frontend Responsibilities

Frontend será responsável por:

* UI;
* navegação;
* interação;
* estado local;
* UX;
* validações de formulário;
* chamadas API;
* autenticação visual;
* tratamento de loading/erro.

Frontend NÃO será autoridade para:

* preço;
* estoque;
* pagamento;
* autorização;
* status definitivo do pedido.

---

# 6. Backend Architecture

Estrutura recomendada:

```text
backend/
├── src/
│   ├── config/
│   ├── middleware/
│   ├── modules/
│   ├── integrations/
│   ├── shared/
│   ├── app.ts
│   └── server.ts
└── tests/
```

---

# 7. Module Structure

Cada domínio deverá preferencialmente possuir:

```text
modules/
└── products/
    ├── product.controller.ts
    ├── product.service.ts
    ├── product.repository.ts
    ├── product.model.ts
    ├── product.schema.ts
    ├── product.routes.ts
    └── product.types.ts
```

Nem todo módulo precisa possuir exatamente todos os arquivos.

A estrutura deverá seguir necessidade real.

---

# 8. Core Modules

Módulos iniciais:

```text
auth
users
products
categories
brands
inventory
cart
checkout
orders
payments
shipping
coupons
reviews
wishlist
admin
```

---

# 9. Layer Responsibilities

## Controller

Responsável por:

* receber request;
* validar entrada superficialmente;
* chamar serviço;
* retornar response.

Não deve conter regras complexas.

---

## Service

Responsável por:

* casos de uso;
* regras de negócio;
* coordenação entre componentes;
* transações quando aplicável.

---

## Repository

Responsável por:

* acesso ao MongoDB;
* queries;
* persistence.

Não deve decidir regras comerciais.

---

## Model

Responsável pela definição persistida via Mongoose.

---

## Integration

Responsável por serviços externos:

```text
integrations/
├── firebase/
├── imagekit/
├── payment/
└── shipping/
```

---

# 10. Authentication Architecture

```text
Browser
   ↓
Firebase Google Login
   ↓
Firebase ID Token
   ↓
Axios
   ↓
Express Middleware
   ↓
Firebase Admin Verification
   ↓
Internal User
   ↓
Authorization
```

---

# 11. Authorization

A autorização deverá ocorrer no backend.

Exemplo:

```text
USER
ADMIN
```

A role poderá ser armazenada no perfil interno ou estratégia equivalente.

Nunca confiar em:

```text
role enviada pelo frontend
```

---

# 12. User Resolution

Quando um usuário autenticado acessar a API:

```text
Token
 ↓
Verify Token
 ↓
Get Firebase UID
 ↓
Find Internal User
 ↓
Load Role
 ↓
Continue Request
```

O Firebase UID poderá ser utilizado como identificador externo de identidade.

---

# 13. Catalog Architecture

```text
Category
   ↓
Product
   ↓
ProductImage
   ↓
ProductAttribute
```

Produtos deverão ser consultados pelo backend.

Filtros deverão ser implementados na API.

---

# 14. Cart Architecture

```text
Customer
   ↓
Cart
   ↓
CartItem
   ↓
Product
```

O carrinho poderá ser persistido no MongoDB para usuários autenticados.

Estratégia para visitante deverá ser definida conforme implementação.

---

# 15. Checkout Architecture

```text
Cart
 ↓
Validate Customer
 ↓
Validate Address
 ↓
Validate Products
 ↓
Validate Inventory
 ↓
Calculate Prices
 ↓
Apply Coupon
 ↓
Calculate Shipping
 ↓
Calculate Final Total
 ↓
Create Payment
 ↓
Create/Confirm Order
```

O backend deverá ser responsável pelo cálculo final.

---

# 16. Order Architecture

```text
Order
 ├── Customer reference
 ├── Items snapshot
 ├── Financial data
 ├── Shipping data
 ├── Payment reference
 ├── Status
 └── History
```

---

# 17. Payment Architecture

```text
Checkout
   ↓
PaymentService
   ↓
PaymentAdapter
   ↓
External Gateway
   ↓
Webhook
   ↓
PaymentService
   ↓
OrderService
```

Fornecedor específico deverá ficar isolado.

---

# 18. Inventory Architecture

O estoque deve possuir regras centralizadas.

Evitar:

```text
ProductController altera estoque
OrderController altera estoque
PaymentController altera estoque
```

sem uma camada central responsável.

Preferir:

```text
InventoryService
```

---

# 19. Image Architecture

```text
Admin
 ↓
Frontend
 ↓
ImageKit
 ↓
Image URL / File ID
 ↓
Backend metadata
 ↓
MongoDB
```

Não armazenar imagens binárias grandes dentro do MongoDB sem justificativa.

---

# 20. Error Architecture

O backend deverá possuir tratamento global:

```text
Request
 ↓
Controller
 ↓
Service
 ↓
Error
 ↓
Global Error Handler
 ↓
Standard Response
```

Formato padronizado deverá ser definido na implementação.

---

# 21. API Security Boundary

Toda requisição protegida deverá passar por:

```text
Request
 ↓
CORS
 ↓
Rate Limit
 ↓
Auth Middleware
 ↓
Authorization
 ↓
Validation
 ↓
Controller
```

A ordem exata poderá variar conforme o caso.

---

# 22. Data Ownership

Recursos privados deverão ser sempre filtrados pelo usuário autenticado.

Exemplo:

```text
GET /orders/:id
```

Não basta verificar que o pedido existe.

Deve verificar:

```text
order.customerId === authenticatedUser.id
```

ou mecanismo equivalente.

---

# 23. MongoDB Design Principles

MongoDB deverá ser utilizado de acordo com os padrões do domínio.

Evitar referências excessivas quando embedded documents forem mais adequados.

Evitar documentos gigantes.

Definir índices para consultas importantes.

---

# 24. Index Strategy

Índices deverão ser considerados para:

* SKU;
* slug;
* email;
* category;
* brand;
* product status;
* order customer;
* order status;
* payment ID;
* timestamps relevantes.

Nenhum índice deverá ser criado sem considerar o padrão de consulta.

---

# 25. Transactions

MongoDB transactions deverão ser utilizadas quando necessário para consistência entre operações relacionadas.

Exemplos:

```text
Create Order
+
Create Order Items
+
Inventory Update
```

A estratégia exata dependerá do fluxo e da configuração do MongoDB.

---

# 26. External Service Failure

A indisponibilidade de um serviço externo não deve derrubar todo o sistema.

Exemplos:

```text
ImageKit indisponível
Payment provider indisponível
Shipping provider indisponível
```

Cada integração deverá possuir tratamento de falha apropriado.

---

# 27. Deployment Architecture

A infraestrutura deverá ser separada conceitualmente:

```text
Frontend
   ↓
Next.js Hosting

Backend
   ↓
Node.js Hosting

Database
   ↓
MongoDB

Auth
   ↓
Firebase

Storage
   ↓
ImageKit
```

Os fornecedores específicos de hosting poderão ser definidos posteriormente.

---

# 28. CI/CD Architecture

```text
Developer
   ↓
Git Push / Pull Request
   ↓
GitHub Actions
   ↓
Lint
   ↓
Typecheck
   ↓
Tests
   ↓
Build
   ↓
Deploy
```

O deploy deverá ocorrer somente depois das verificações obrigatórias.

---

# 29. Architecture Rules

1. Frontend não acessa MongoDB diretamente.
2. Controllers não concentram regras de negócio.
3. Repositories não implementam regras comerciais.
4. Integrações externas ficam isoladas.
5. Backend é autoridade sobre dados críticos.
6. Pagamento deve possuir idempotência.
7. Estoque deve possuir consistência.
8. Recursos privados devem possuir ownership checks.
9. Secrets não podem estar no código.
10. Não criar microserviços sem necessidade real.

---

# 30. Evolução Futura

A arquitetura deverá permitir posteriormente:

* múltiplos métodos de pagamento;
* novos fornecedores;
* aplicação mobile;
* notificações;
* analytics;
* recomendações;
* CRM;
* IA;
* integrações externas.

Não implementar esses recursos agora apenas para "preparar".

Preparar significa manter bons limites arquiteturais.

---

# 31. Definition of Done

Uma alteração arquitetural deverá:

* [ ] Respeitar os requisitos.
* [ ] Manter módulos isolados.
* [ ] Preservar segurança.
* [ ] Preservar consistência.
* [ ] Possuir testes relevantes.
* [ ] Não introduzir complexidade desnecessária.
* [ ] Ser documentada quando alterar uma decisão arquitetural importante.
