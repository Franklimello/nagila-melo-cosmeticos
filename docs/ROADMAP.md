# ROADMAP — E-commerce de Perfumaria e Beleza

**Versão:** 1.0.0
**Status:** Planejamento
**Objetivo:** Construir e lançar uma loja virtual comercial, segura, responsiva e preparada para evolução.

---

# 1. Estratégia do Roadmap

O projeto será desenvolvido em fases pequenas e verificáveis.

Princípios:

* Não começar pelo visual antes da arquitetura.
* Não implementar tudo simultaneamente.
* Cada fase deve produzir um incremento funcional.
* Funcionalidades críticas devem ser testadas antes de avançar.
* Segurança e integridade financeira são requisitos de primeira classe.
* Nenhuma fase deve depender de dados mockados para representar uma funcionalidade real.
* O projeto deverá permanecer executável ao final de cada fase.

Fluxo:

```text
PLANEJAR
   ↓
ARQUITETAR
   ↓
FUNDAMENTAR
   ↓
IMPLEMENTAR
   ↓
INTEGRAR
   ↓
TESTAR
   ↓
VALIDAR
   ↓
PREPARAR PRODUÇÃO
```

---

# 2. Fases

```text
PHASE 0  — Descoberta e definição
PHASE 1  — Arquitetura e fundação
PHASE 2  — Design System e UX
PHASE 3  — Identidade, autenticação e usuários
PHASE 4  — Catálogo e produtos
PHASE 5  — Carrinho
PHASE 6  — Checkout e frete
PHASE 7  — Pagamentos
PHASE 8  — Pedidos e estoque
PHASE 9  — Painel administrativo
PHASE 10 — Promoções, avaliações e conteúdo
PHASE 11 — SEO, performance e observabilidade
PHASE 12 — Segurança e hardening
PHASE 13 — Testes completos
PHASE 14 — Homologação
PHASE 15 — Produção
PHASE 16 — Pós-lançamento
```

---

# 3. PHASE 0 — Descoberta e Definição

## Objetivo

Transformar a ideia em especificação técnica executável.

## Entregáveis

* [ ] `PROJECT-BRIEF.md`
* [ ] `REQUIREMENTS.md`
* [ ] `ACCEPTANCE-CRITERIA.md`
* [ ] `ROADMAP.md`
* [ ] Definição do MVP
* [ ] Definição dos atores
* [ ] Definição das regras comerciais
* [ ] Definição das integrações necessárias
* [ ] Decisão de stack

## Resultado esperado

Todos os envolvidos e agentes de IA devem possuir uma referência única sobre:

* O que será construído.
* O que não será construído.
* Como saber se uma funcionalidade está pronta.

---

# 4. PHASE 1 — Arquitetura e Fundação

## Objetivo

Criar a base técnica do projeto antes das funcionalidades comerciais.

## Atividades

* [ ] Inicializar repositório.
* [ ] Configurar Git.
* [ ] Configurar TypeScript.
* [ ] Configurar lint.
* [ ] Configurar formatter.
* [ ] Configurar testes.
* [ ] Configurar variáveis de ambiente.
* [ ] Configurar estrutura de pastas.
* [ ] Configurar banco de dados.
* [ ] Configurar migrations.
* [ ] Configurar ORM.
* [ ] Configurar API.
* [ ] Configurar tratamento global de erros.
* [ ] Configurar logging.
* [ ] Configurar validação.
* [ ] Configurar autenticação base.
* [ ] Configurar CI.

## Backend

Definir estrutura semelhante a:

```text
src/
├── modules/
├── controllers/
├── services/
├── repositories/
├── middleware/
├── validators/
├── integrations/
├── utils/
├── config/
└── tests/
```

## Frontend

Estrutura organizada por domínio/feature.

Evitar arquitetura baseada apenas em páginas gigantes.

## Critério de saída

* [ ] Projeto inicia corretamente.
* [ ] Frontend inicia.
* [ ] Backend inicia.
* [ ] Banco conecta.
* [ ] Migration funciona.
* [ ] Testes executam.
* [ ] Lint executa.
* [ ] Build executa.
* [ ] CI inicial funciona.

---

# 5. PHASE 2 — Design System e UX

## Objetivo

Criar uma base visual consistente antes de construir todas as páginas.

## Atividades

* [ ] Definir identidade visual.
* [ ] Definir tipografia.
* [ ] Definir espaçamento.
* [ ] Definir bordas.
* [ ] Definir sombras.
* [ ] Definir componentes.
* [ ] Definir estados.
* [ ] Criar componentes de formulário.
* [ ] Criar botões.
* [ ] Criar cards.
* [ ] Criar modal.
* [ ] Criar toast.
* [ ] Criar tabela administrativa.
* [ ] Criar navegação.
* [ ] Criar header.
* [ ] Criar footer.
* [ ] Criar skeleton/loading.
* [ ] Criar estados vazios.
* [ ] Criar estados de erro.

## Critério de saída

* [ ] Componentes reutilizáveis funcionando.
* [ ] Desktop validado.
* [ ] Mobile validado.
* [ ] Acessibilidade básica considerada.

---

# 6. PHASE 3 — Identidade, Autenticação e Usuários

## Objetivo

Implementar a base de usuários e permissões.

## Cliente

* [ ] Cadastro.
* [ ] Login.
* [ ] Logout.
* [ ] Recuperação de senha.
* [ ] Alteração de senha.
* [ ] Perfil.
* [ ] Endereços.

## Administração

* [ ] Login administrativo.
* [ ] Proteção de rotas.
* [ ] Role `ADMIN`.
* [ ] Autorização no backend.

## Segurança

* [ ] Hash de senhas.
* [ ] Validação de entrada.
* [ ] Rate limiting em pontos críticos.
* [ ] Controle de sessão/token.
* [ ] Proteção contra acesso indevido.

## Critério de saída

Um cliente consegue:

```text
Cadastrar
   ↓
Login
   ↓
Acessar conta
   ↓
Gerenciar endereço
   ↓
Logout
```

Um administrador consegue acessar somente a área autorizada.

---

# 7. PHASE 4 — Catálogo e Produtos

## Objetivo

Construir o núcleo comercial da loja.

## Implementar

* [ ] Produtos.
* [ ] Categorias.
* [ ] Subcategorias.
* [ ] Marcas.
* [ ] Tags.
* [ ] Imagens.
* [ ] Atributos.
* [ ] Preços.
* [ ] Preços promocionais.
* [ ] Estoque básico.
* [ ] Status ativo/inativo.

## Loja

* [ ] Home.
* [ ] Categoria.
* [ ] Busca.
* [ ] Filtros.
* [ ] Ordenação.
* [ ] Página de produto.

## Admin

* [ ] CRUD de produtos.
* [ ] CRUD de categorias.
* [ ] CRUD de marcas.
* [ ] Gestão de imagens.

## Critério de saída

Administrador cria produto → produto aparece corretamente na loja → cliente visualiza detalhes.

---

# 8. PHASE 5 — Carrinho

## Objetivo

Criar carrinho confiável e consistente.

## Implementar

* [x] Adicionar produto.
* [x] Remover produto.
* [x] Alterar quantidade.
* [x] Subtotal.
* [x] Total.
* [x] Persistência.
* [x] Validação de estoque.
* [x] Validação de preço no backend.

## Critério de saída

```text
Produto
 ↓
Adicionar
 ↓
Carrinho
 ↓
Alterar quantidade
 ↓
Recalcular
 ↓
Checkout
```

Sem manipulação do frontend conseguir alterar o valor real da compra.

---

# 9. PHASE 6 — Checkout e Frete

## Objetivo

Construir o fluxo real de fechamento do pedido.

## Implementar

* [x] Identificação.
* [x] Endereço.
* [x] Seleção de entrega.
* [x] Cálculo de frete.
* [x] Resumo.
* [x] Revalidação de produtos.
* [x] Revalidação de estoque.
* [x] Recalcular valores no backend.

## Frete

Criar adapter:

```text
ShippingService
```

Isso permitirá trocar o fornecedor sem reescrever o checkout.

## Critério de saída

Cliente consegue chegar ao pagamento com:

* Produtos válidos.
* Quantidades válidas.
* Estoque válido.
* Frete calculado.
* Total correto.

---

# 10. PHASE 7 — Pagamentos

## Objetivo

Integrar pagamento real com segurança.

## Implementar

* [x] Gateway.
* [x] Pix.
* [x] Cartão.
* [x] Criação de pagamento.
* [x] Consulta de pagamento.
* [x] Webhooks.
* [x] Idempotência.
* [x] Tratamento de falhas.

## Regras

Não confiar em:

* Status enviado pelo frontend.
* Total enviado pelo frontend.
* Callback não autenticado.
* Evento duplicado.

## Critério de saída

O sistema consegue:

```text
Checkout
 ↓
Criar pagamento
 ↓
Aguardar confirmação
 ↓
Receber webhook
 ↓
Validar webhook
 ↓
Atualizar pagamento
 ↓
Atualizar pedido
```

---

# 11. PHASE 8 — Pedidos e Estoque

## Objetivo

Consolidar a operação comercial.

## Pedidos

* [ ] Criação.
* [ ] Histórico.
* [ ] Status.
* [ ] Detalhes.
* [ ] Cancelamento.
* [ ] Rastreamento.
* [ ] Entrega.

## Estoque

* [ ] Estoque disponível.
* [ ] Reserva.
* [ ] Saída.
* [ ] Entrada.
* [ ] Ajuste.
* [ ] Histórico.
* [ ] Concorrência.

## Critério de saída

O estoque deve permanecer consistente mesmo em compras concorrentes.

---

# 12. PHASE 9 — Painel Administrativo

## Objetivo

Permitir que a operação da loja seja realizada sem alterar código.

## Dashboard

* [ ] Faturamento.
* [ ] Pedidos.
* [ ] Ticket médio.
* [ ] Produtos vendidos.
* [ ] Estoque baixo.
* [ ] Pedidos pendentes.

## Gestão

* [ ] Produtos.
* [ ] Categorias.
* [ ] Marcas.
* [ ] Estoque.
* [ ] Pedidos.
* [ ] Clientes.
* [ ] Cupons.
* [ ] Banners.
* [ ] Avaliações.
* [ ] Configurações.

## Critério de saída

Administrador consegue administrar a loja de ponta a ponta.

---

# 13. PHASE 10 — Promoções, Avaliações e Conteúdo

## Promoções

* [ ] Cupons.
* [ ] Descontos.
* [ ] Regras de validade.
* [ ] Limites de uso.
* [ ] Produtos elegíveis.
* [ ] Categorias elegíveis.

## Avaliações

* [ ] Criar avaliação.
* [ ] Validar elegibilidade.
* [ ] Moderar.
* [ ] Exibir avaliações.

## Conteúdo

* [ ] Banners.
* [ ] Produtos em destaque.
* [ ] Campanhas.
* [ ] Conteúdo comercial administrável.

---

# 14. PHASE 11 — SEO, Performance e Observabilidade

## SEO

* [ ] URLs amigáveis.
* [ ] Metadata.
* [ ] Sitemap.
* [ ] Robots.
* [ ] Canonical.
* [ ] Structured data quando aplicável.

## Performance

* [ ] Otimização de imagens.
* [ ] Lazy loading.
* [ ] Paginação.
* [ ] Cache quando necessário.
* [ ] Queries otimizadas.

## Observabilidade

* [ ] Logs estruturados.
* [ ] Request IDs.
* [ ] Error tracking.
* [ ] Monitoramento básico.

---

# 15. PHASE 12 — Segurança e Hardening

## Objetivo

Preparar o sistema para exposição pública.

## Checklist

* [ ] Secrets revisados.
* [ ] Variáveis de ambiente revisadas.
* [ ] Permissões revisadas.
* [ ] Endpoints protegidos.
* [ ] Rate limiting.
* [ ] Headers de segurança.
* [ ] CORS revisado.
* [ ] Validações revisadas.
* [ ] Logs revisados.
* [ ] Acesso administrativo revisado.
* [ ] Proteção contra IDOR.
* [ ] Proteção contra XSS.
* [ ] Proteção contra injeção.
* [ ] Dependências atualizadas.
* [ ] Vulnerabilidades conhecidas verificadas.

## Critério de saída

Nenhum P0 de segurança aberto.

---

# 16. PHASE 13 — Testes Completos

## Unitários

* [ ] Preços.
* [ ] Descontos.
* [ ] Cupons.
* [ ] Estoque.
* [ ] Pedidos.
* [ ] Permissões.

## Integração

* [ ] Autenticação.
* [ ] Produtos.
* [ ] Carrinho.
* [ ] Checkout.
* [ ] Pagamento.
* [ ] Pedidos.
* [ ] Administração.

## E2E

### Fluxo do cliente

```text
Cadastro
 ↓
Login
 ↓
Produto
 ↓
Carrinho
 ↓
Checkout
 ↓
Pagamento
 ↓
Pedido
```

### Fluxo administrativo

```text
Login Admin
 ↓
Produto
 ↓
Estoque
 ↓
Pedido
 ↓
Processamento
 ↓
Envio
```

---

# 17. PHASE 14 — Homologação

## Objetivo

Validar a aplicação como produto real.

## Testes

* [ ] Mobile.
* [ ] Tablet.
* [ ] Desktop.
* [ ] Navegadores principais.
* [ ] Fluxo de compra.
* [ ] Fluxo de pagamento.
* [ ] Fluxo administrativo.
* [ ] E-mails/notificações.
* [ ] Frete.
* [ ] Cupons.
* [ ] Avaliações.
* [ ] Erros.
* [ ] Recuperação de senha.

## Validação

Cada módulo deverá ser comparado com:

* `REQUIREMENTS.md`
* `ACCEPTANCE-CRITERIA.md`

---

# 18. PHASE 15 — Produção

## Infraestrutura

* [ ] Banco de produção.
* [ ] Backend de produção.
* [ ] Frontend de produção.
* [ ] Domínio.
* [ ] HTTPS.
* [ ] DNS.
* [ ] Storage.
* [ ] CDN quando necessário.
* [ ] Monitoring.
* [ ] Backup.

## Segurança

* [ ] Secrets de produção.
* [ ] Contas administrativas.
* [ ] Permissões.
* [ ] Webhooks de produção.
* [ ] Chaves do gateway.

## Operação

* [ ] Produtos reais.
* [ ] Categorias reais.
* [ ] Frete real.
* [ ] Pagamento real.
* [ ] Políticas publicadas.
* [ ] Termos publicados.

---

# 19. PHASE 16 — Pós-Lançamento

## Primeira etapa

Monitorar:

* [ ] Pedidos.
* [ ] Pagamentos.
* [ ] Erros.
* [ ] Estoque.
* [ ] Performance.
* [ ] Conversão.
* [ ] Abandono de carrinho.

## Melhorias futuras

Priorizar usando dados reais.

Possibilidades:

* [ ] Recuperação de carrinho.
* [ ] WhatsApp.
* [ ] E-mail marketing.
* [ ] Programa de fidelidade.
* [ ] Cashback.
* [ ] Kits inteligentes.
* [ ] Recomendações.
* [ ] IA para atendimento.
* [ ] IA para recomendação.
* [ ] Aplicativo mobile.
* [ ] Marketplace.
* [ ] Afiliados.

---

# 20. Marcos do Projeto

## MILESTONE 1 — Fundação

Resultado:

```text
Frontend + Backend + Banco + CI
```

Critério:

* [ ] Projeto executável.
* [ ] Testes funcionando.
* [ ] Build funcionando.

---

## MILESTONE 2 — Loja Navegável

Resultado:

```text
Home
+
Catálogo
+
Produto
+
Busca
```

Critério:

* [ ] Cliente consegue navegar e encontrar produtos.

---

## MILESTONE 3 — Conta + Carrinho

Resultado:

```text
Cadastro
+
Login
+
Carrinho
```

Critério:

* [ ] Cliente consegue iniciar uma compra real.

---

## MILESTONE 4 — Checkout

Resultado:

```text
Carrinho
+
Endereço
+
Frete
+
Checkout
```

Critério:

* [ ] Pedido pode chegar à etapa de pagamento.

---

## MILESTONE 5 — Pagamento

Resultado:

```text
Checkout
+
Pix/Cartão
+
Webhook
```

Critério:

* [ ] Pagamento real pode ser confirmado de forma segura.

---

## MILESTONE 6 — Operação

Resultado:

```text
Pedidos
+
Estoque
+
Admin
```

Critério:

* [ ] Loja pode operar comercialmente.

---

## MILESTONE 7 — MVP

Resultado:

```text
Cliente
+
Compra
+
Pagamento
+
Pedido
+
Admin
```

Critério:

* [ ] Fluxo principal E2E funcionando.
* [ ] Critérios de aceitação atendidos.
* [ ] Nenhum P0 aberto.
* [ ] Nenhum P1 aberto bloqueando MVP.

---

# 21. Ordem de Implementação Recomendada

A ordem deverá ser:

```text
1. Fundação
2. Banco
3. Autenticação
4. Design System
5. Categorias
6. Produtos
7. Catálogo
8. Página de produto
9. Carrinho
10. Endereços
11. Frete
12. Checkout
13. Pagamento
14. Pedidos
15. Estoque
16. Admin
17. Cupons
18. Avaliações
19. SEO
20. Observabilidade
21. Segurança
22. Testes E2E
23. Homologação
24. Produção
```

Evitar implementar funcionalidades fora dessa sequência sem avaliar suas dependências.

---

# 22. Dependências Críticas

```text
Autenticação
    ↓
Cliente
    ↓
Carrinho
    ↓
Checkout
    ↓
Pagamento
    ↓
Pedido
    ↓
Estoque
```

E:

```text
Categorias
    ↓
Produtos
    ↓
Catálogo
    ↓
Carrinho
```

Admin depende de:

```text
Auth
+
Produtos
+
Pedidos
+
Estoque
+
Clientes
```

---

# 23. Estratégia de Branches

Sugestão:

```text
main
develop
feature/*
fix/*
hotfix/*
```

Exemplo:

```text
feature/product-catalog
feature/cart
feature/checkout
feature/payment
fix/stock-race-condition
```

Alterações críticas deverão ser pequenas e isoladas.

---

# 24. Estratégia para Agentes de IA

Cada agente deverá trabalhar preferencialmente em uma tarefa delimitada.

Antes de alterar o código:

```text
1. Ler REQUIREMENTS.md
2. Ler ACCEPTANCE-CRITERIA.md
3. Ler ROADMAP.md
4. Inspecionar arquitetura atual
5. Identificar dependências
6. Criar plano da tarefa
7. Implementar
8. Testar
9. Revisar
10. Validar critérios
```

O agente não deverá:

* [ ] Pular etapas críticas.
* [ ] Reescrever o projeto sem necessidade.
* [ ] Criar arquitetura paralela.
* [ ] Introduzir mocks em fluxos reais.
* [ ] Ignorar testes.
* [ ] Ignorar erros existentes sem registrar.
* [ ] Alterar requisitos sem documentar.

---

# 25. Regra de Progressão

Uma fase só deverá ser considerada concluída quando:

```text
IMPLEMENTAÇÃO
      ↓
TESTES
      ↓
ACCEPTANCE CRITERIA
      ↓
REVISÃO
      ↓
FASE CONCLUÍDA
```

Não avançar simplesmente porque a interface parece pronta.

---

# 26. Controle de Progresso

Utilizar este padrão:

```text
[ ] Não iniciado
[-] Em andamento
[!] Bloqueado
[x] Concluído
```

Exemplo:

```text
[x] Autenticação
[x] Catálogo
[x] Carrinho
[-] Checkout
[ ] Pagamento
[ ] Pedidos
```

---

# 27. Critério Final de Lançamento

A loja somente poderá ser considerada pronta para lançamento quando:

* [ ] MVP implementado.
* [ ] Fluxo de compra funcionando.
* [ ] Pagamento funcionando.
* [ ] Estoque consistente.
* [ ] Pedidos funcionando.
* [ ] Administração funcionando.
* [ ] Segurança revisada.
* [ ] LGPD preparada.
* [ ] Testes críticos passando.
* [ ] E2E passando.
* [ ] Mobile validado.
* [ ] Desktop validado.
* [ ] Monitoramento configurado.
* [ ] Backup configurado.
* [ ] Secrets revisados.
* [ ] Nenhum P0 aberto.
* [ ] Nenhum P1 crítico aberto.
* [ ] Critérios de aceitação aprovados.

---

# 28. Visão de Evolução

O projeto deverá evoluir em três grandes estágios:

## STAGE 1 — MVP

```text
Comprar
+
Pagar
+
Receber
+
Administrar
```

## STAGE 2 — Crescimento

```text
Marketing
+
Fidelização
+
Automação
+
Analytics
```

## STAGE 3 — Inteligência

```text
IA
+
Recomendação
+
Personalização
+
Automação avançada
```

A prioridade será sempre consolidar o estágio atual antes de adicionar complexidade desnecessária.

---

# 29. Definição de Sucesso do Roadmap

O roadmap será considerado executado quando a plataforma conseguir realizar, com dados reais:

```text
Cliente entra na loja
        ↓
Encontra um produto
        ↓
Adiciona ao carrinho
        ↓
Informa endereço
        ↓
Escolhe entrega
        ↓
Paga
        ↓
Pedido é criado
        ↓
Estoque é atualizado
        ↓
Administrador processa
        ↓
Pedido é enviado
        ↓
Cliente acompanha
        ↓
Pedido é entregue
```

Esse é o fluxo central que deve orientar todas as decisões do projeto.

---

# 30. Regra Final

**Construir primeiro o sistema necessário para vender.**

Depois:

```text
VENDER
 ↓
OPERAR
 ↓
MEDIR
 ↓
OTIMIZAR
 ↓
ESCALAR
 ↓
AUTOMATIZAR
```

Novas funcionalidades deverão ser priorizadas com base em impacto comercial, segurança, experiência do cliente e necessidade operacional.
