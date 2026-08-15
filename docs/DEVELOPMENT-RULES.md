# DEVELOPMENT-RULES.md

## 1. Objetivo

Definir as regras obrigatórias para desenvolvimento, manutenção, revisão e evolução do projeto.

Estas regras se aplicam a:

* desenvolvedores;
* Codex;
* Claude Code;
* agentes especializados;
* skills;
* automações de CI/CD.

---

# 2. Fonte de Verdade

A ordem de prioridade das informações do projeto é:

```text
1. REQUIREMENTS.md
2. ACCEPTANCE-CRITERIA.md
3. ARCHITECTURE.md
4. DATABASE-SCHEMA.md
5. TECH-STACK.md
6. ROADMAP.md
7. DEVELOPMENT-RULES.md
```

Quando houver conflito, o agente deverá identificar o conflito antes de implementar.

---

# 3. Regra Fundamental

Não escrever código antes de entender:

* requisito;
* arquitetura;
* estado atual;
* impacto;
* critérios de aceitação.

---

# 4. Antes de Implementar

Todo agente deverá:

1. Ler a documentação relevante.
2. Inspecionar o código existente.
3. Identificar arquivos relacionados.
4. Identificar dependências.
5. Identificar riscos.
6. Criar plano de implementação.
7. Implementar de forma incremental.

---

# 5. Não Reescrever Sem Necessidade

Não reescrever grandes partes do sistema apenas para:

* mudar estilo;
* reorganizar arquivos;
* trocar biblioteca;
* "deixar mais bonito";
* aplicar preferência pessoal.

Refatorações grandes devem possuir justificativa.

---

# 6. TypeScript

Usar TypeScript strict.

Preferir:

```text
interfaces
types
enums/unions
generics
```

Evitar:

```text
any
unknown sem narrowing
casts indiscriminados
```

`any` somente quando houver justificativa clara.

---

# 7. Frontend

Frontend:

```text
Next.js
TypeScript
Tailwind CSS
shadcn/ui
Axios
Zod
Lucide React
Framer Motion
```

---

# 8. Backend

Backend:

```text
Node.js
Express
TypeScript
Mongoose
MongoDB
```

---

# 9. Backend Authority

O backend é autoridade sobre:

* preço;
* estoque;
* desconto;
* cupom;
* pagamento;
* pedido;
* autorização.

Nunca confiar no frontend para regras críticas.

---

# 10. Validation

Toda entrada externa deve ser validada.

Fontes:

* body;
* params;
* query;
* headers;
* webhooks;
* dados externos.

Zod poderá ser usado onde fizer sentido.

---

# 11. Authentication

Authentication:

```text
Firebase Google Authentication
```

Backend deve validar token.

Nunca aceitar apenas:

```text
userId
```

enviado pelo cliente como prova de identidade.

---

# 12. Authorization

Autenticação ≠ autorização.

Depois de identificar o usuário:

```text
authenticated user
        ↓
role
        ↓
permission
        ↓
resource ownership
```

---

# 13. Ownership

Sempre verificar:

```text
quem está fazendo
```

e:

```text
qual recurso está sendo acessado
```

Exemplo:

Cliente não pode alterar pedido de outro cliente.

---

# 14. API Rules

Controllers devem ser pequenos.

Fluxo preferencial:

```text
Request
 ↓
Validation
 ↓
Authentication
 ↓
Authorization
 ↓
Controller
 ↓
Service
 ↓
Repository
 ↓
Database
```

---

# 15. Business Logic

Não colocar regras comerciais diretamente em:

* React components;
* route handlers gigantes;
* repository;
* utility genérica sem contexto.

Regras importantes devem possuir localização clara.

---

# 16. Money

Usar representação precisa.

Preferência:

```text
3990
```

para:

```text
R$ 39,90
```

Nunca confiar em valores financeiros calculados pelo cliente.

---

# 17. Inventory

Nunca permitir estoque negativo sem regra explícita de negócio.

Qualquer alteração de estoque deve:

* validar;
* registrar;
* respeitar concorrência;
* possuir origem identificável.

---

# 18. Payments

Pagamento é área crítica.

Sempre:

* validar valores;
* validar status;
* verificar webhook;
* implementar idempotência;
* proteger secrets;
* tratar retries.

Nunca considerar:

```text
frontend = pagamento aprovado
```

como verdade.

---

# 19. Webhooks

Webhooks devem ser:

* validados;
* idempotentes;
* auditáveis;
* seguros.

Um evento repetido não pode gerar efeito duplicado.

---

# 20. Database

MongoDB:

```text
MongoDB
+
Mongoose
```

Regras:

* indexes para consultas importantes;
* schemas tipados;
* validação;
* cuidado com documentos muito grandes;
* transactions quando necessárias.

---

# 21. Images

ImageKit será o storage principal para imagens.

Não colocar imagens comerciais diretamente no MongoDB como binário sem necessidade.

---

# 22. Environment Variables

Nunca colocar secrets no código.

Não versionar:

```text
.env
.env.local
.env.production
```

quando possuírem secrets reais.

Usar variáveis de ambiente/secret manager.

---

# 23. Git

Commits devem ser pequenos e coerentes.

Evitar commits com:

```text
"mudanças"
"teste"
"ajustes"
```

Preferir mensagens descritivas.

Exemplo:

```text
feat(products): add product catalog filters
fix(checkout): prevent invalid cart totals
test(orders): cover cancellation flow
```

---

# 24. Pull Requests

PRs devem:

* possuir escopo claro;
* explicar mudanças;
* informar testes executados;
* destacar riscos;
* evitar mudanças não relacionadas.

---

# 25. Testing

Toda regra crítica deverá ter teste.

Prioridade máxima:

1. Payment.
2. Inventory.
3. Orders.
4. Checkout.
5. Authorization.
6. Pricing.

---

# 26. Test Pyramid

Preferir:

```text
        E2E
       /   \
Integration
   /         \
 Unit Tests
```

Não depender exclusivamente de E2E.

---

# 27. Error Handling

Erros devem ser:

* previsíveis;
* padronizados;
* seguros;
* úteis para diagnóstico.

Nunca retornar stack trace para cliente em produção.

---

# 28. Logging

Logs devem ajudar diagnóstico sem expor:

* tokens;
* secrets;
* dados sensíveis;
* dados completos de pagamento.

---

# 29. Performance

Antes de otimizar:

1. medir;
2. identificar gargalo;
3. corrigir;
4. medir novamente.

Não adicionar cache ou abstrações complexas sem necessidade.

---

# 30. Frontend Performance

Priorizar:

* imagens otimizadas;
* lazy loading;
* divisão adequada de componentes;
* minimizar requests desnecessários;
* evitar renderizações desnecessárias.

---

# 31. UX

Toda feature de frontend deve considerar:

* loading;
* erro;
* vazio;
* sucesso;
* mobile;
* acessibilidade.

---

# 32. Accessibility

Priorizar:

* labels;
* keyboard navigation;
* foco;
* semântica;
* contraste;
* feedback acessível.

---

# 33. Dependencies

Antes de instalar uma dependência:

1. verificar se a stack atual já resolve;
2. verificar manutenção;
3. verificar tamanho;
4. verificar segurança;
5. avaliar necessidade real.

Não instalar bibliotecas por conveniência sem necessidade.

---

# 34. Security First

Antes de considerar uma feature concluída:

* [ ] Input validation.
* [ ] Authentication.
* [ ] Authorization.
* [ ] Ownership.
* [ ] Secret protection.
* [ ] Abuse prevention.
* [ ] Error handling.

---

# 35. AI Agent Rules

Agentes de IA devem:

* ler os documentos antes de implementar;
* inspecionar código existente;
* não inventar requisitos;
* não criar mocks para substituir funcionalidades reais;
* não declarar tarefa concluída sem validar;
* executar testes;
* corrigir regressões;
* reportar incertezas.

---

# 36. Agent Handoff

Quando uma tarefa precisar de especialista:

```text
General Task
   ↓
Identify specialist
   ↓
Invoke specialist
   ↓
Implement
   ↓
Test
   ↓
Review
```

Exemplos:

```text
Payment → payment-specialist
Inventory → inventory-order-specialist
Architecture → ecommerce-architect
UX → ux-conversion-specialist
Security → security-auditor
Tests → test-engineer
```

---

# 37. Do Not Over-Engineer

Não implementar antecipadamente:

* microservices;
* event bus;
* CQRS;
* Kubernetes;
* Redis;
* filas;
* sistemas distribuídos;

sem necessidade real.

A arquitetura deve evoluir conforme o produto.

---

# 38. No Silent Changes

Mudanças relevantes em:

* arquitetura;
* banco;
* stack;
* segurança;
* pagamentos;
* regras comerciais;

não devem acontecer silenciosamente.

Devem ser documentadas.

---

# 39. Definition of Done

Uma tarefa somente está concluída quando:

* [ ] Código implementado.
* [ ] Requisitos atendidos.
* [ ] Acceptance criteria atendidos.
* [ ] Validação implementada.
* [ ] Segurança considerada.
* [ ] Testes executados.
* [ ] Build executado.
* [ ] Lint executado.
* [ ] Sem regressão conhecida.
* [ ] Documentação atualizada quando necessário.

---

# 40. Regra Final

Nunca confundir:

```text
Código escrito
```

com:

```text
Funcionalidade concluída
```

A definição de concluído é:

```text
Implementado
+
Integrado
+
Validado
+
Testado
+
Seguro
+
Aceito
```
