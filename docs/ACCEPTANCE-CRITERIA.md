# Acceptance Criteria — E-commerce de Perfumaria e Beleza

**Versão:** 1.0.0
**Status:** Draft
**Documento:** Critérios de aceitação funcional, técnico e de qualidade

---

# 1. Objetivo

Este documento define as condições mínimas que devem ser atendidas para considerar uma funcionalidade **aceita e concluída**.

Nenhuma funcionalidade deverá ser considerada concluída apenas porque:

* A tela foi criada;
* O botão aparece;
* O código compila;
* O endpoint responde;
* Um mock funciona.

A funcionalidade somente será aceita quando o fluxo necessário estiver funcionando de ponta a ponta.

---

# 2. Estados de Aceitação

Cada requisito poderá possuir um dos seguintes estados:

```text
NOT_STARTED
IN_PROGRESS
BLOCKED
READY_FOR_REVIEW
ACCEPTED
REJECTED
```

Somente `ACCEPTED` significa que a funcionalidade foi aprovada.

---

# 3. Critério Geral de Aceitação

Uma funcionalidade será aceita somente quando:

* [ ] O requisito estiver implementado.
* [ ] O fluxo principal funcionar.
* [ ] Os casos de erro estiverem tratados.
* [ ] Os dados forem persistidos corretamente.
* [ ] A autorização estiver correta.
* [ ] A validação estiver implementada.
* [ ] Não houver mock substituindo comportamento real.
* [ ] Testes relevantes estiverem passando.
* [ ] O frontend estiver responsivo.
* [ ] O backend estiver validando dados críticos.
* [ ] Não houver regressão conhecida.
* [ ] Build estiver funcionando.
* [ ] Lint estiver funcionando.
* [ ] Documentação estiver atualizada quando necessário.

---

# 4. Home

## AC-HOME-001 — Carregamento

**Dado:** um visitante acessando a loja
**Quando:** a página inicial carregar
**Então:**

* [ ] A página deve carregar sem erro.
* [ ] Logo deve aparecer.
* [ ] Menu deve aparecer.
* [ ] Busca deve estar disponível.
* [ ] Carrinho deve estar acessível.
* [ ] Área de conta deve estar acessível.
* [ ] Banner deve carregar.
* [ ] Categorias devem aparecer.
* [ ] Produtos configurados devem aparecer.

---

## AC-HOME-002 — Responsividade

**Dado:** usuário acessando pelo celular
**Quando:** abrir a Home
**Então:**

* [ ] Layout deve adaptar-se à largura da tela.
* [ ] Não deve existir scroll horizontal indevido.
* [ ] Menu deve funcionar.
* [ ] Produtos devem ser utilizáveis.
* [ ] Botões devem possuir área de toque adequada.

---

# 5. Catálogo

## AC-CATALOG-001 — Listagem

**Dado:** uma categoria contendo produtos
**Quando:** o usuário acessar a categoria
**Então:**

* [ ] Produtos devem ser exibidos.
* [ ] Nome deve aparecer.
* [ ] Imagem deve aparecer.
* [ ] Preço deve aparecer.
* [ ] Preço promocional deve aparecer quando aplicável.
* [ ] Status de disponibilidade deve ser respeitado.

---

## AC-CATALOG-002 — Produto sem estoque

**Dado:** produto com estoque igual a zero
**Quando:** aparecer no catálogo
**Então:**

* [ ] Não poderá ser comprado normalmente.
* [ ] O frontend deverá indicar indisponibilidade.
* [ ] O backend deverá impedir compra mesmo que a requisição seja manipulada.

---

# 6. Busca

## AC-SEARCH-001 — Busca válida

**Dado:** produto existente
**Quando:** usuário pesquisar pelo nome
**Então:**

* [ ] Produto correspondente deverá aparecer.
* [ ] Resultados irrelevantes deverão ser minimizados.

---

## AC-SEARCH-002 — Busca sem resultados

**Dado:** termo sem produtos correspondentes
**Quando:** realizar busca
**Então:**

* [ ] Sistema não deverá quebrar.
* [ ] Usuário deverá receber mensagem clara.
* [ ] Sugestão para nova busca poderá ser apresentada.

---

# 7. Filtros

## AC-FILTER-001

**Dado:** catálogo com diferentes produtos
**Quando:** usuário aplicar filtros
**Então:**

* [ ] Apenas produtos compatíveis deverão aparecer.
* [ ] Filtros poderão ser combinados.
* [ ] Remover filtro deverá atualizar resultados.
* [ ] URL poderá refletir filtros quando aplicável.

---

# 8. Página do Produto

## AC-PRODUCT-001 — Visualização

**Dado:** produto ativo
**Quando:** usuário acessar a página
**Então:**

* [ ] Nome correto deverá aparecer.
* [ ] Imagens deverão aparecer.
* [ ] Preço correto deverá aparecer.
* [ ] Estoque deverá ser respeitado.
* [ ] Descrição deverá aparecer.
* [ ] Características deverão aparecer.
* [ ] Avaliações deverão aparecer quando existentes.
* [ ] Produtos relacionados poderão aparecer.

---

## AC-PRODUCT-002 — Produto inexistente

**Dado:** ID ou slug inexistente
**Quando:** usuário acessar a URL
**Então:**

* [ ] Sistema não deverá gerar erro não tratado.
* [ ] Página 404 ou equivalente deverá ser exibida.

---

# 9. Carrinho

## AC-CART-001 — Adicionar produto

**Dado:** produto disponível
**Quando:** usuário clicar em adicionar ao carrinho
**Então:**

* [ ] Produto deverá entrar no carrinho.
* [ ] Quantidade inicial deverá ser correta.
* [ ] Subtotal deverá ser calculado.
* [ ] Contador do carrinho deverá atualizar.

---

## AC-CART-002 — Alterar quantidade

**Dado:** produto no carrinho
**Quando:** usuário alterar quantidade
**Então:**

* [ ] Quantidade deverá ser atualizada.
* [ ] Subtotal deverá ser atualizado.
* [ ] Total deverá ser atualizado.
* [ ] Backend deverá validar estoque.

---

## AC-CART-003 — Remover produto

**Dado:** produto no carrinho
**Quando:** usuário remover
**Então:**

* [ ] Produto deverá desaparecer.
* [ ] Totais deverão ser recalculados.
* [ ] Contador deverá atualizar.

---

## AC-CART-004 — Manipulação de preço

**Dado:** usuário modificando requisição do carrinho
**Quando:** enviar preço diferente do preço oficial
**Então:**

* [ ] Backend deverá ignorar o preço enviado.
* [ ] Backend deverá consultar o preço oficial.
* [ ] Total deverá ser recalculado.

---

# 10. Cadastro

## AC-AUTH-001 — Cadastro válido

**Dado:** dados válidos
**Quando:** usuário criar conta
**Então:**

* [ ] Conta deverá ser criada.
* [ ] Senha deverá ser armazenada de forma segura.
* [ ] Usuário deverá conseguir autenticar.
* [ ] Dados deverão ser persistidos corretamente.

---

## AC-AUTH-002 — E-mail duplicado

**Dado:** e-mail já cadastrado
**Quando:** tentar criar nova conta
**Então:**

* [ ] Cadastro deverá ser rejeitado.
* [ ] Mensagem apropriada deverá ser exibida.
* [ ] Não deverá criar usuário duplicado.

---

# 11. Login

## AC-AUTH-010

**Dado:** credenciais válidas
**Quando:** usuário realizar login
**Então:**

* [ ] Login deverá ser concluído.
* [ ] Sessão deverá ser estabelecida.
* [ ] Usuário deverá acessar área autenticada.

---

## AC-AUTH-011

**Dado:** senha incorreta
**Quando:** usuário tentar login
**Então:**

* [ ] Login deverá falhar.
* [ ] Mensagem segura deverá aparecer.
* [ ] Sistema não deverá revelar informações desnecessárias.

---

# 12. Recuperação de Senha

## AC-AUTH-020

**Dado:** usuário existente
**Quando:** solicitar recuperação
**Então:**

* [ ] Processo deverá ser iniciado.
* [ ] Token deverá possuir validade.
* [ ] Token deverá ser de uso controlado.
* [ ] Senha deverá poder ser redefinida.

---

# 13. Endereço

## AC-ADDRESS-001

**Dado:** cliente autenticado
**Quando:** cadastrar endereço válido
**Então:**

* [ ] Endereço deverá ser salvo.
* [ ] Cliente poderá utilizá-lo no checkout.

---

## AC-ADDRESS-002 — Isolamento

**Dado:** cliente A
**Quando:** tentar acessar endereço do cliente B
**Então:**

* [ ] API deverá negar acesso.
* [ ] Nenhum dado do cliente B deverá ser retornado.

---

# 14. Checkout

## AC-CHECKOUT-001 — Fluxo

**Dado:** cliente com carrinho válido
**Quando:** iniciar checkout
**Então:**

* [ ] Cliente deverá informar endereço.
* [ ] Frete deverá ser calculado.
* [ ] Produtos deverão ser validados.
* [ ] Estoque deverá ser validado.
* [ ] Total deverá ser recalculado no backend.
* [ ] Pagamento deverá ser iniciado.

---

## AC-CHECKOUT-002 — Estoque insuficiente

**Dado:** estoque menor que a quantidade solicitada
**Quando:** cliente tentar finalizar pedido
**Então:**

* [ ] Pedido não deverá ser criado como válido.
* [ ] Usuário deverá receber mensagem clara.
* [ ] Estoque não poderá ficar negativo.

---

## AC-CHECKOUT-003 — Alteração de preço

**Dado:** preço alterado no frontend
**Quando:** checkout for enviado
**Então:**

* [ ] Backend deverá ignorar preço manipulado.
* [ ] Preço oficial deverá ser consultado.
* [ ] Total correto deverá ser calculado.

---

# 15. Pagamento

## AC-PAYMENT-001 — Pix

**Dado:** checkout válido
**Quando:** usuário escolher Pix
**Então:**

* [ ] Pagamento deverá ser criado.
* [ ] Pedido deverá ficar pendente até confirmação.
* [ ] Dados necessários para pagamento deverão ser apresentados.

---

## AC-PAYMENT-002 — Pagamento aprovado

**Dado:** gateway confirmar pagamento
**Quando:** backend receber confirmação válida
**Então:**

* [ ] Pagamento deverá ser marcado como pago.
* [ ] Pedido deverá mudar para estado compatível.
* [ ] Estoque deverá ser atualizado conforme regra definida.
* [ ] Evento não deverá ser processado duas vezes.

---

## AC-PAYMENT-003 — Pagamento recusado

**Dado:** gateway informar pagamento recusado
**Quando:** backend processar evento
**Então:**

* [ ] Pagamento deverá permanecer recusado.
* [ ] Pedido não deverá ser marcado como pago.
* [ ] Usuário deverá ser informado.

---

## AC-PAYMENT-004 — Webhook duplicado

**Dado:** mesmo webhook recebido duas vezes
**Quando:** backend processar o evento
**Então:**

* [ ] O evento deverá ser idempotente.
* [ ] Não deverá criar pedido duplicado.
* [ ] Não deverá baixar estoque duas vezes.
* [ ] Não deverá gerar cobrança duplicada.

---

# 16. Pedido

## AC-ORDER-001 — Criação

**Dado:** checkout e pagamento válidos
**Quando:** pedido for criado
**Então:**

* [ ] Pedido deverá possuir identificador único.
* [ ] Produtos deverão ser registrados.
* [ ] Preços deverão ser registrados.
* [ ] Frete deverá ser registrado.
* [ ] Desconto deverá ser registrado.
* [ ] Total deverá ser registrado.
* [ ] Endereço deverá ser registrado.
* [ ] Status deverá ser definido corretamente.

---

## AC-ORDER-002 — Histórico

**Dado:** cliente autenticado
**Quando:** acessar meus pedidos
**Então:**

* [ ] Apenas seus pedidos deverão aparecer.
* [ ] Pedido deverá mostrar status.
* [ ] Pedido deverá mostrar total.
* [ ] Pedido deverá permitir visualizar detalhes.

---

## AC-ORDER-003 — Pedido inexistente

**Dado:** ID pertencente a outro cliente ou inexistente
**Quando:** cliente tentar acessar
**Então:**

* [ ] API não deverá revelar dados.
* [ ] Acesso deverá ser negado ou recurso tratado como inexistente.

---

# 17. Estoque

## AC-STOCK-001

**Dado:** produto com estoque disponível
**Quando:** pedido for confirmado segundo a regra de estoque
**Então:**

* [ ] Estoque deverá ser atualizado.
* [ ] Movimento deverá ser registrado.
* [ ] Histórico deverá ser consistente.

---

## AC-STOCK-002 — Concorrência

**Dado:** último item disponível
**Quando:** dois clientes tentarem comprar simultaneamente
**Então:**

* [ ] Apenas uma operação deverá conseguir reservar/comprar o item.
* [ ] Estoque não poderá ficar negativo.
* [ ] Segundo cliente deverá receber informação de indisponibilidade.

---

# 18. Cupons

## AC-COUPON-001 — Cupom válido

**Dado:** cupom válido
**Quando:** cliente aplicar o cupom
**Então:**

* [ ] Cupom deverá ser aceito.
* [ ] Desconto correto deverá ser calculado.
* [ ] Total deverá ser atualizado.

---

## AC-COUPON-002 — Cupom expirado

**Dado:** cupom expirado
**Quando:** cliente tentar utilizá-lo
**Então:**

* [ ] Cupom deverá ser rejeitado.
* [ ] Nenhum desconto deverá ser aplicado.

---

## AC-COUPON-003 — Limite excedido

**Dado:** cupom atingiu limite de utilização
**Quando:** cliente tentar utilizar
**Então:**

* [ ] Cupom deverá ser rejeitado.

---

# 19. Frete

## AC-SHIPPING-001

**Dado:** endereço válido e produtos disponíveis
**Quando:** solicitar cálculo
**Então:**

* [ ] Opções disponíveis deverão ser retornadas.
* [ ] Valor deverá aparecer.
* [ ] Prazo deverá aparecer.
* [ ] Serviço deverá ser identificado.

---

## AC-SHIPPING-002 — Serviço indisponível

**Dado:** serviço externo indisponível
**Quando:** calcular frete
**Então:**

* [ ] Sistema não deverá quebrar.
* [ ] Erro deverá ser tratado.
* [ ] Cliente deverá receber mensagem apropriada.

---

# 20. Favoritos

## AC-WISHLIST-001

**Dado:** cliente autenticado
**Quando:** adicionar produto aos favoritos
**Então:**

* [ ] Produto deverá ser salvo.
* [ ] Favorito deverá aparecer na lista.

---

# 21. Avaliações

## AC-REVIEW-001

**Dado:** cliente elegível para avaliar
**Quando:** enviar avaliação válida
**Então:**

* [ ] Avaliação deverá ser registrada.
* [ ] Nota deverá ser validada.
* [ ] Comentário deverá ser validado.

---

## AC-REVIEW-002

**Dado:** cliente não elegível
**Quando:** tentar avaliar
**Então:**

* [ ] API deverá rejeitar a operação.

---

# 22. Painel Administrativo

## AC-ADMIN-001 — Login

**Dado:** usuário administrador
**Quando:** realizar login
**Então:**

* [ ] Painel deverá ser acessível.

**Dado:** cliente comum
**Quando:** tentar acessar painel administrativo
**Então:**

* [ ] Acesso deverá ser negado.

---

# 23. Produtos Administrativos

## AC-ADMIN-PRODUCT-001

Administrador deverá conseguir:

* [ ] Criar produto.
* [ ] Editar produto.
* [ ] Alterar preço.
* [ ] Alterar estoque.
* [ ] Alterar imagens.
* [ ] Alterar categoria.
* [ ] Ativar produto.
* [ ] Desativar produto.

Após salvar:

* [ ] Alterações deverão persistir.
* [ ] Loja deverá refletir alterações corretamente.

---

# 24. Categorias Administrativas

## AC-ADMIN-CATEGORY-001

Administrador deverá conseguir:

* [ ] Criar categoria.
* [ ] Editar categoria.
* [ ] Criar subcategoria.
* [ ] Desativar categoria.
* [ ] Reativar categoria.

Produtos associados deverão permanecer consistentes.

---

# 25. Pedidos Administrativos

## AC-ADMIN-ORDER-001

Administrador deverá conseguir:

* [ ] Pesquisar pedido.
* [ ] Filtrar pedido.
* [ ] Abrir detalhes.
* [ ] Visualizar cliente.
* [ ] Visualizar produtos.
* [ ] Visualizar pagamento.
* [ ] Atualizar status permitido.
* [ ] Informar rastreamento.

---

# 26. Dashboard

## AC-ADMIN-DASHBOARD-001

Dashboard deverá apresentar dados reais:

* [ ] Faturamento.
* [ ] Número de pedidos.
* [ ] Ticket médio.
* [ ] Produtos vendidos.
* [ ] Pedidos pendentes.
* [ ] Estoque baixo.

Não utilizar valores estáticos em produção.

---

# 27. Segurança

## AC-SEC-001 — Autorização

Todo endpoint administrativo deverá validar permissão no backend.

---

## AC-SEC-002 — IDOR

**Dado:** cliente A autenticado
**Quando:** tentar modificar recurso pertencente ao cliente B
**Então:**

* [ ] Operação deverá ser rejeitada.
* [ ] Dados do cliente B não deverão ser expostos.

---

## AC-SEC-003 — Secrets

Antes da aprovação:

* [ ] Nenhum secret real deverá estar no Git.
* [ ] `.env` deverá estar protegido.
* [ ] Chaves privadas não deverão aparecer no frontend.

---

## AC-SEC-004 — Validação

Todas as entradas críticas deverão ser validadas no backend.

---

# 28. LGPD

## AC-LGPD-001

A aplicação deverá disponibilizar:

* [ ] Política de privacidade.
* [ ] Termos de uso.
* [ ] Informações sobre tratamento de dados.

---

# 29. SEO

## AC-SEO-001

Produtos deverão possuir:

* [ ] URL amigável.
* [ ] Title.
* [ ] Description.
* [ ] Imagem adequada para compartilhamento quando aplicável.

---

## AC-SEO-002

A aplicação deverá possuir:

* [ ] Sitemap.
* [ ] Robots.
* [ ] URLs indexáveis corretamente configuradas.

---

# 30. Performance

## AC-PERF-001

O sistema deverá:

* [ ] Otimizar imagens.
* [ ] Evitar carregar recursos desnecessários.
* [ ] Utilizar paginação no catálogo.
* [ ] Evitar consultas desnecessárias ao backend.

---

# 31. Responsividade

## AC-RESP-001

Testar pelo menos:

* [ ] Smartphone pequeno.
* [ ] Smartphone grande.
* [ ] Tablet.
* [ ] Notebook.
* [ ] Desktop.

Nenhuma funcionalidade crítica poderá ficar inacessível em mobile.

---

# 32. Testes

## AC-TEST-001

Antes de considerar o MVP concluído:

* [ ] Testes unitários passando.
* [ ] Testes de integração passando.
* [ ] Testes E2E críticos passando.
* [ ] Build passando.
* [ ] Lint passando.

---

# 33. Fluxo E2E Principal

O seguinte fluxo deverá funcionar sem intervenção manual:

```text
Visitante
    ↓
Home
    ↓
Categoria
    ↓
Produto
    ↓
Adicionar ao carrinho
    ↓
Cadastro/Login
    ↓
Endereço
    ↓
Frete
    ↓
Checkout
    ↓
Pagamento
    ↓
Confirmação
    ↓
Pedido
    ↓
Área do cliente
    ↓
Acompanhamento
```

Critérios:

* [ ] Nenhuma etapa deverá depender de mock em produção.
* [ ] Dados deverão persistir corretamente.
* [ ] Total deverá ser consistente.
* [ ] Pedido deverá possuir estado correto.
* [ ] Cliente deverá conseguir visualizar o pedido.

---

# 34. Fluxo Administrativo E2E

```text
Administrador
    ↓
Login
    ↓
Dashboard
    ↓
Cadastrar produto
    ↓
Cadastrar estoque
    ↓
Cliente compra
    ↓
Pedido aparece
    ↓
Administrador processa
    ↓
Atualiza envio
    ↓
Pedido entregue
```

Critérios:

* [ ] Produto criado deverá aparecer na loja.
* [ ] Estoque deverá ser considerado.
* [ ] Pedido deverá aparecer no painel.
* [ ] Status deverá ser atualizado corretamente.
* [ ] Cliente deverá visualizar atualização.

---

# 35. Regressão

Toda alteração deverá verificar:

* [ ] Login.
* [ ] Catálogo.
* [ ] Produto.
* [ ] Carrinho.
* [ ] Checkout.
* [ ] Pedido.
* [ ] Administração.

Quando a alteração afetar diretamente um módulo, os testes desse módulo deverão ser obrigatórios.

---

# 36. Critérios de Rejeição

Uma funcionalidade deverá ser **REJECTED** se:

* [ ] Possuir bug crítico.
* [ ] Permitir acesso não autorizado.
* [ ] Possuir falha de segurança conhecida.
* [ ] Manipulação do frontend conseguir alterar valores financeiros.
* [ ] Estoque puder ficar negativo indevidamente.
* [ ] Pagamento puder ser falsamente marcado como aprovado.
* [ ] Webhook duplicado gerar efeitos duplicados.
* [ ] Dados de outro cliente puderem ser acessados.
* [ ] Funcionalidade depender de mock em produção.
* [ ] Fluxo principal estiver quebrado.
* [ ] Testes críticos falharem.
* [ ] Build não funcionar.

---

# 37. Critérios P0 — Bloqueadores

Qualquer um dos problemas abaixo bloqueia release:

```text
P0
├── Falha de autenticação
├── Bypass de autorização
├── Vazamento de dados pessoais
├── Manipulação de preço
├── Pagamento falso
├── Cobrança duplicada
├── Pedido duplicado
├── Estoque inconsistente
├── Falha grave de webhook
└── Exposição de secrets
```

Nenhum P0 poderá permanecer aberto para produção.

---

# 38. Critérios P1

Problemas P1 incluem:

* Checkout quebrado;
* Carrinho quebrado;
* Pedido não criado;
* Pagamento não processado;
* Produto não podendo ser comprado;
* Administração de pedidos quebrada;
* Estoque não atualizando;
* Login quebrado.

P1 deverá ser resolvido antes do lançamento do MVP.

---

# 39. Critérios P2

Exemplos:

* Problemas visuais menores;
* Pequenos problemas de UX;
* Melhorias de performance não críticas;
* Ajustes de layout.

P2 poderá ser corrigido após o MVP quando não impedir operação.

---

# 40. Critérios P3

Exemplos:

* Melhorias cosméticas;
* Novas animações;
* Funcionalidades avançadas;
* Recursos pós-MVP.

P3 não bloqueia lançamento.

---

# 41. Definition of Done

Uma tarefa só poderá ser marcada como concluída quando:

```text
IMPLEMENTADO
      ↓
VALIDADO
      ↓
TESTADO
      ↓
SEM REGRESSÃO
      ↓
ACCEPTED
```

Checklist:

* [ ] Requisito implementado.
* [ ] Critérios de aceitação atendidos.
* [ ] Testes escritos/atualizados.
* [ ] Testes passando.
* [ ] Segurança validada.
* [ ] Responsividade validada.
* [ ] Fluxo real validado.
* [ ] Sem mocks indevidos.
* [ ] Build passando.
* [ ] Lint passando.
* [ ] Documentação atualizada.
* [ ] Nenhum P0 aberto.
* [ ] Nenhum P1 aberto no MVP.

---

# 42. Regra para Codex / Claude Code / Agentes

Antes de declarar uma tarefa como concluída, o agente deverá:

1. Ler o requisito relacionado.
2. Ler os critérios de aceitação relacionados.
3. Inspecionar o código existente.
4. Implementar a solução.
5. Executar testes.
6. Verificar erros.
7. Verificar segurança.
8. Verificar possíveis regressões.
9. Executar build.
10. Comparar o resultado com os critérios de aceitação.
11. Corrigir falhas encontradas.
12. Somente então marcar a tarefa como `ACCEPTED`.

O agente **não deverá declarar "concluído" apenas porque o código foi escrito**.

---

# 43. Regra de Ouro

> **Código escrito ≠ funcionalidade concluída.**

Uma funcionalidade somente está concluída quando:

```text
Requisito
   ↓
Implementação
   ↓
Integração
   ↓
Validação
   ↓
Teste
   ↓
Segurança
   ↓
Aceitação
```

O objetivo deste documento é garantir que a loja seja construída como um **produto comercial real**, e não apenas como uma interface visual.
