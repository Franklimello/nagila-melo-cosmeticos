# Requirements — E-commerce de Perfumaria e Beleza

**Versão:** 1.0.0
**Status:** Draft
**Tipo:** Functional & Non-Functional Requirements

---

## 1. Objetivo

Construir uma plataforma de e-commerce para venda de:

* Perfumes;
* Cosméticos;
* Cremes;
* Produtos de cuidados pessoais;
* Produtos para cabelo;
* Produtos masculinos;
* Produtos femininos;
* Produtos unissex;
* Kits e produtos para presente.

A plataforma deverá possuir duas áreas principais:

1. **Loja pública / área do cliente**
2. **Painel administrativo**

O sistema deverá ser preparado para operação comercial real e futura expansão.

---

# 2. Escopo

## 2.1 Incluído no MVP

O MVP deverá conter:

* Home;
* Catálogo;
* Categorias;
* Subcategorias;
* Busca;
* Filtros;
* Página de produto;
* Carrinho;
* Cadastro;
* Login;
* Recuperação de senha;
* Endereços;
* Checkout;
* Cálculo de frete;
* Pagamento;
* Pedidos;
* Área do cliente;
* Favoritos;
* Avaliações;
* Cupons;
* Estoque;
* Painel administrativo;
* Gestão de produtos;
* Gestão de categorias;
* Gestão de marcas;
* Gestão de clientes;
* Gestão de pedidos;
* Gestão de estoque;
* Gestão de cupons;
* Banners;
* SEO básico;
* Logs;
* Segurança;
* Testes automatizados das regras críticas.

---

# 3. Atores do Sistema

## 3.1 Visitante

Pode:

* Acessar a loja;
* Navegar pelas categorias;
* Pesquisar produtos;
* Visualizar produtos;
* Adicionar produtos ao carrinho;
* Calcular frete;
* Iniciar checkout;
* Criar uma conta.

Não pode:

* Visualizar dados privados de outros clientes;
* Administrar produtos;
* Administrar pedidos;
* Acessar o painel administrativo.

---

## 3.2 Cliente

Pode:

* Fazer login;
* Gerenciar seus dados;
* Gerenciar seus endereços;
* Criar pedidos;
* Efetuar pagamentos;
* Visualizar seus pedidos;
* Acompanhar pedidos;
* Favoritar produtos;
* Avaliar produtos elegíveis;
* Utilizar cupons;
* Gerenciar sua conta.

Não pode:

* Acessar dados de outros clientes;
* Alterar preços;
* Alterar estoque;
* Alterar pedidos de outros clientes;
* Acessar recursos administrativos.

---

## 3.3 Administrador

Pode:

* Gerenciar produtos;
* Gerenciar categorias;
* Gerenciar marcas;
* Gerenciar estoque;
* Gerenciar clientes;
* Gerenciar pedidos;
* Gerenciar cupons;
* Gerenciar promoções;
* Gerenciar banners;
* Moderar avaliações;
* Visualizar métricas;
* Configurar parâmetros da loja;
* Visualizar logs administrativos.

---

# 4. Requisitos Funcionais

## FR-001 — Home

O sistema deve possuir uma página inicial contendo:

* Logo;
* Menu;
* Busca;
* Conta do cliente;
* Carrinho;
* Banner principal;
* Categorias;
* Produtos em destaque;
* Produtos em promoção;
* Mais vendidos;
* Novidades;
* Kits;
* Produtos recomendados;
* Rodapé.

O conteúdo comercial deverá ser administrável pelo painel administrativo sempre que aplicável.

---

# 5. Catálogo

## FR-010 — Produtos

O sistema deve permitir cadastrar produtos com:

* ID;
* Nome;
* Slug;
* SKU;
* Marca;
* Categoria;
* Subcategoria;
* Descrição;
* Descrição curta;
* Preço;
* Preço promocional;
* Custo;
* Estoque;
* Estoque mínimo;
* Peso;
* Altura;
* Largura;
* Comprimento;
* Código de barras;
* Imagens;
* Status;
* Tags;
* SEO;
* Data de criação;
* Data de atualização.

---

## FR-011 — Produtos por categoria

O cliente deve conseguir navegar por categorias.

Exemplo:

```text
Perfumaria
├── Feminino
├── Masculino
└── Unissex

Corpo
├── Cremes
├── Hidratantes
└── Body Splash

Cabelo
├── Shampoo
├── Condicionador
└── Máscaras

Masculino
├── Barba
├── Pós-barba
└── Cabelo
```

A estrutura deve ser dinâmica.

O administrador deverá conseguir criar novas categorias sem alteração do código.

---

## FR-012 — Atributos específicos

O sistema deve suportar atributos específicos de categorias.

Para perfumes, por exemplo:

* Família olfativa;
* Notas de saída;
* Notas de coração;
* Notas de fundo;
* Volume;
* Concentração;
* Público.

A arquitetura não deverá obrigar todos os produtos a possuir os mesmos atributos.

---

# 6. Busca

## FR-020

O sistema deve permitir busca por:

* Nome;
* Marca;
* SKU;
* Categoria;
* Tags.

A busca deverá retornar somente produtos disponíveis para venda, salvo quando o usuário estiver no contexto administrativo.

---

# 7. Filtros

## FR-021

O catálogo deverá permitir filtrar por:

* Categoria;
* Marca;
* Preço;
* Público;
* Tipo;
* Disponibilidade;
* Promoção;
* Avaliação.

O sistema deverá permitir combinar múltiplos filtros.

---

# 8. Ordenação

## FR-022

O usuário deverá conseguir ordenar produtos por:

* Relevância;
* Mais vendidos;
* Menor preço;
* Maior preço;
* Mais recentes;
* Melhor avaliação.

---

# 9. Página do Produto

## FR-030

A página do produto deverá apresentar:

* Imagens;
* Nome;
* Marca;
* SKU;
* Avaliação;
* Preço;
* Preço promocional;
* Parcelamento;
* Estoque;
* Quantidade;
* Botão de compra;
* Descrição;
* Características;
* Informações de entrega;
* Avaliações;
* Produtos relacionados.

---

# 10. Carrinho

## FR-040

O cliente deve conseguir:

* Adicionar produto;
* Remover produto;
* Alterar quantidade;
* Visualizar subtotal;
* Aplicar cupom;
* Calcular frete;
* Visualizar desconto;
* Visualizar total;
* Continuar comprando;
* Iniciar checkout.

---

## FR-041 — Estoque no carrinho

O sistema não deverá permitir que o cliente adicione uma quantidade superior ao estoque disponível.

O backend deverá validar novamente o estoque durante o checkout.

O frontend não poderá ser considerado fonte confiável para disponibilidade.

---

# 11. Conta

## FR-050 — Cadastro

O cliente deverá conseguir criar uma conta usando:

* Nome;
* E-mail;
* Telefone;
* CPF;
* Senha.

O sistema deverá validar os dados antes da criação.

---

## FR-051 — Login

O cliente deverá conseguir:

* Fazer login;
* Encerrar sessão;
* Recuperar senha;
* Alterar senha.

---

# 12. Endereços

## FR-060

O cliente poderá:

* Adicionar endereço;
* Editar endereço;
* Excluir endereço;
* Definir endereço principal;
* Utilizar endereço no checkout.

O sistema deverá validar o CEP e os campos obrigatórios.

---

# 13. Checkout

## FR-070

O checkout deverá conter:

1. Identificação;
2. Endereço;
3. Entrega;
4. Pagamento;
5. Revisão;
6. Confirmação.

---

## FR-071 — Cálculo do pedido

O backend deverá calcular novamente:

```text
subtotal
+ frete
- descontos
= total
```

O valor enviado pelo frontend nunca deverá ser considerado confiável.

---

# 14. Pagamentos

## FR-080

O sistema deverá possuir integração com gateway de pagamento.

Métodos previstos:

* Pix;
* Cartão.

A arquitetura deverá permitir adicionar outros meios posteriormente.

---

## FR-081 — Segurança de pagamento

O sistema:

* Não deverá armazenar número completo de cartão;
* Não deverá armazenar CVV;
* Não deverá expor secrets no frontend;
* Deverá validar callbacks/webhooks;
* Deverá verificar o status real do pagamento no backend.

---

## FR-082 — Webhooks

O sistema deverá possuir mecanismo para receber eventos do gateway.

Exemplos:

```text
payment.created
payment.pending
payment.paid
payment.failed
payment.refunded
```

Eventos deverão ser processados de maneira idempotente.

---

# 15. Pedidos

## FR-090

Cada pedido deverá possuir:

* ID;
* Número público;
* Cliente;
* Produtos;
* Quantidades;
* Preços;
* Subtotal;
* Desconto;
* Frete;
* Total;
* Pagamento;
* Endereço;
* Entrega;
* Status;
* Datas;
* Código de rastreamento.

---

## FR-091 — Status

O pedido deverá possuir estados controlados.

Estados mínimos:

```text
PENDING_PAYMENT
PAID
PROCESSING
SHIPPED
DELIVERED
CANCELLED
REFUNDED
```

As transições deverão ser controladas pelo backend.

---

# 16. Estoque

## FR-100

O sistema deverá controlar:

* Estoque disponível;
* Estoque reservado;
* Entradas;
* Saídas;
* Ajustes;
* Histórico.

---

## FR-101 — Concorrência

O sistema deverá evitar venda duplicada quando dois clientes tentarem comprar simultaneamente o último item.

A operação de reserva/baixa deverá ser transacional ou possuir mecanismo equivalente de consistência.

---

# 17. Clientes

## FR-110

O administrador poderá visualizar:

* Nome;
* E-mail;
* Telefone;
* Data de cadastro;
* Pedidos;
* Status da conta.

O administrador não deverá visualizar senhas ou credenciais sensíveis.

---

# 18. Favoritos

## FR-120

O cliente poderá:

* Adicionar produto aos favoritos;
* Remover favorito;
* Visualizar favoritos;
* Adicionar favorito ao carrinho.

---

# 19. Avaliações

## FR-130

O cliente poderá avaliar produtos que sejam elegíveis.

Uma avaliação deverá possuir:

* Nota;
* Comentário;
* Cliente;
* Produto;
* Data.

O sistema deverá impedir avaliações duplicadas quando a regra comercial exigir apenas uma avaliação por compra/produto.

O administrador deverá poder moderar avaliações.

---

# 20. Cupons

## FR-140

O administrador deverá conseguir criar cupons.

Configurações:

* Código;
* Tipo;
* Valor;
* Percentual;
* Valor mínimo;
* Data inicial;
* Data final;
* Limite total;
* Limite por cliente;
* Produtos elegíveis;
* Categorias elegíveis;
* Status.

---

# 21. Frete

## FR-150

O sistema deverá calcular opções de entrega com base no endereço e nos produtos.

Cada opção deverá informar:

* Transportadora/serviço;
* Preço;
* Prazo;
* Identificador da modalidade.

A integração de frete deverá ser isolada da regra principal do checkout.

---

# 22. Painel Administrativo

## FR-200

O painel administrativo deverá possuir:

* Dashboard;
* Produtos;
* Categorias;
* Marcas;
* Estoque;
* Pedidos;
* Clientes;
* Cupons;
* Promoções;
* Banners;
* Avaliações;
* Configurações;
* Logs.

---

# 23. Dashboard

## FR-210

O dashboard deverá apresentar:

* Faturamento;
* Pedidos;
* Ticket médio;
* Produtos vendidos;
* Produtos mais vendidos;
* Clientes;
* Pedidos pendentes;
* Estoque baixo.

Os valores deverão ser calculados a partir dos dados reais.

Não utilizar dados mockados em produção.

---

# 24. CRUD de Produtos

## FR-220

O administrador deverá conseguir:

* Criar;
* Visualizar;
* Editar;
* Desativar;
* Reativar.

Produtos não deverão ser excluídos fisicamente quando isso comprometer histórico de pedidos.

Preferir soft delete/inativação quando aplicável.

---

# 25. CRUD de Categorias

## FR-230

O administrador deverá conseguir:

* Criar categoria;
* Editar;
* Desativar;
* Reativar;
* Criar subcategoria;
* Reorganizar categorias.

---

# 26. Gestão de Pedidos

## FR-240

O administrador poderá:

* Pesquisar pedidos;
* Filtrar;
* Visualizar detalhes;
* Alterar status permitido;
* Informar rastreamento;
* Cancelar pedidos quando permitido;
* Visualizar pagamento;
* Visualizar histórico.

---

# 27. Banners

## FR-250

O administrador deverá conseguir:

* Criar banner;
* Alterar banner;
* Ativar/desativar;
* Definir ordem;
* Definir link;
* Definir período de exibição.

---

# 28. SEO

## FR-260

Produtos e categorias deverão suportar:

* Slug;
* Meta title;
* Meta description;
* Canonical;
* Open Graph.

A aplicação deverá gerar:

* Sitemap;
* Robots;
* URLs amigáveis.

---

# 29. Responsividade

## FR-270

A aplicação deverá funcionar em:

* Mobile;
* Tablet;
* Desktop.

O layout mobile deverá ser tratado como prioridade.

---

# 30. Autenticação e Autorização

## FR-300

O sistema deverá separar claramente:

```text
PUBLIC
CUSTOMER
ADMIN
```

O backend deverá verificar autorização em cada endpoint protegido.

Nunca confiar somente na proteção de rotas do frontend.

---

# 31. Segurança

## SEC-001

Todas as entradas fornecidas pelo usuário deverão ser validadas.

## SEC-002

Senhas deverão ser armazenadas utilizando algoritmo moderno de hash.

## SEC-003

Secrets deverão existir somente em variáveis de ambiente ou secret manager.

## SEC-004

Credenciais privadas nunca poderão ser enviadas ao frontend.

## SEC-005

Endpoints sensíveis deverão possuir proteção contra abuso/rate limiting.

## SEC-006

Operações administrativas importantes deverão ser registradas.

## SEC-007

O backend deverá impedir acesso horizontal indevido entre clientes.

Exemplo:

Cliente A não pode consultar o pedido do Cliente B apenas alterando o ID na URL.

---

# 32. LGPD

## LGPD-001

A aplicação deverá possuir:

* Política de privacidade;
* Termos de uso;
* Consentimentos necessários;
* Tratamento mínimo de dados;
* Controle de acesso aos dados pessoais.

## LGPD-002

Dados pessoais não deverão aparecer em logs desnecessariamente.

---

# 33. Performance

## PERF-001

A loja deverá priorizar:

* Carregamento rápido;
* Imagens otimizadas;
* Lazy loading;
* Paginação;
* Cache quando apropriado;
* Queries eficientes.

## PERF-002

O catálogo não deverá carregar todos os produtos de uma vez.

---

# 34. Observabilidade

## OBS-001

O backend deverá possuir:

* Logs estruturados;
* Tratamento centralizado de erros;
* Identificação de requisições;
* Logs de eventos importantes.

## OBS-002

Erros críticos deverão permitir diagnóstico sem expor informações sensíveis.

---

# 35. Testes

## TEST-001

Deverão existir testes para:

* Autenticação;
* Produtos;
* Carrinho;
* Preços;
* Cupons;
* Estoque;
* Checkout;
* Pedidos;
* Pagamentos;
* Autorização.

## TEST-002

As regras financeiras deverão possuir prioridade alta de cobertura.

## TEST-003

O fluxo crítico deverá possuir pelo menos um teste E2E:

```text
Produto
→ Carrinho
→ Checkout
→ Pagamento
→ Pedido
```

---

# 36. Requisitos Não Funcionais

## NFR-001 — Manutenibilidade

O código deverá possuir:

* Separação de responsabilidades;
* Tipagem forte;
* Componentes reutilizáveis;
* Serviços isolados;
* Regras de negócio centralizadas.

---

## NFR-002 — Escalabilidade

A arquitetura deverá permitir crescimento sem necessidade de reescrever completamente o sistema.

---

## NFR-003 — Disponibilidade

Falhas em serviços externos, como pagamento ou frete, deverão ser tratadas sem derrubar toda a aplicação.

---

## NFR-004 — Segurança

Segurança deverá ser considerada desde a arquitetura, não apenas após o desenvolvimento.

---

## NFR-005 — Responsividade

Todas as funcionalidades essenciais deverão funcionar em dispositivos móveis.

---

# 37. Regras de Negócio

## BR-001

O preço final sempre deverá ser calculado no backend.

## BR-002

O estoque deverá ser validado novamente no checkout.

## BR-003

Um pedido não poderá ser considerado pago apenas porque o frontend informou que o pagamento foi concluído.

## BR-004

A confirmação de pagamento deverá vir do gateway/backend.

## BR-005

Webhooks deverão ser idempotentes.

## BR-006

Produtos inativos não deverão ser vendidos.

## BR-007

Produtos sem estoque não deverão ser vendidos, salvo quando o administrador permitir explicitamente pré-venda.

## BR-008

Cupons expirados não poderão ser utilizados.

## BR-009

Cupons deverão respeitar limites de utilização.

## BR-010

O cliente só poderá acessar os próprios dados.

## BR-011

O administrador deverá possuir permissões específicas para operações administrativas.

---

# 38. Integridade Financeira

Valores financeiros deverão ser tratados com precisão.

Não utilizar operações inadequadas de ponto flutuante para representar dinheiro.

Preferir:

```text
valor em centavos
```

ou mecanismo equivalente de precisão monetária.

Exemplo:

```text
R$ 39,90

→ 3990 centavos
```

---

# 39. Idempotência

Operações críticas deverão ser idempotentes quando necessário.

Principalmente:

* Pagamentos;
* Webhooks;
* Criação de pedidos;
* Reserva de estoque;
* Atualização de status.

O sistema não deverá criar dois pedidos porque uma requisição foi repetida.

---

# 40. Dados Mockados

Dados mockados poderão ser utilizados somente durante desenvolvimento/testes.

Não utilizar:

* Produtos falsos;
* Pedidos falsos;
* Pagamentos falsos;
* Estoque falso;
* Clientes falsos

como substitutos de funcionalidades reais em produção.

---

# 41. Integrações Externas

As integrações deverão ser isoladas através de serviços/adapters.

Exemplo:

```text
PaymentService
ShippingService
StorageService
NotificationService
```

Isso deverá permitir trocar o fornecedor futuramente sem reescrever toda a aplicação.

---

# 42. Variáveis de Ambiente

Informações sensíveis deverão utilizar variáveis de ambiente.

Exemplo conceitual:

```text
DATABASE_URL
PAYMENT_API_KEY
PAYMENT_WEBHOOK_SECRET
STORAGE_API_KEY
JWT_SECRET
```

Nunca versionar secrets reais.

---

# 43. API

A API deverá:

* Possuir contratos claros;
* Validar entrada;
* Retornar erros padronizados;
* Utilizar códigos HTTP adequados;
* Possuir autenticação nos endpoints protegidos;
* Possuir autorização;
* Evitar exposição de dados internos.

---

# 44. Tratamento de Erros

A aplicação deverá possuir tratamento consistente para:

* Produto inexistente;
* Produto indisponível;
* Estoque insuficiente;
* Cupom inválido;
* Cupom expirado;
* Pagamento recusado;
* Pagamento pendente;
* Frete indisponível;
* Usuário não autenticado;
* Acesso não autorizado;
* Erro interno.

Mensagens para o usuário deverão ser amigáveis.

Logs técnicos não deverão ser expostos ao cliente.

---

# 45. Critérios de Aceitação do MVP

O MVP será considerado funcional quando o seguinte fluxo funcionar:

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
Login/Cadastro
↓
Endereço
↓
Frete
↓
Checkout
↓
Pagamento
↓
Pedido
↓
Confirmação
↓
Área do cliente
↓
Acompanhamento
```

E o administrador deverá conseguir:

```text
Login
↓
Dashboard
↓
Cadastrar produto
↓
Cadastrar estoque
↓
Visualizar pedido
↓
Confirmar/processar pedido
↓
Atualizar envio
↓
Finalizar pedido
```

---

# 46. Definition of Done

Uma funcionalidade somente será considerada concluída quando:

* [ ] Frontend implementado;
* [ ] Backend implementado quando necessário;
* [ ] Banco atualizado quando necessário;
* [ ] Validações implementadas;
* [ ] Tratamento de erros implementado;
* [ ] Loading implementado;
* [ ] Estados vazios tratados;
* [ ] Segurança considerada;
* [ ] Autorização validada;
* [ ] Testes relevantes implementados;
* [ ] Responsividade validada;
* [ ] Integração real funcionando quando aplicável;
* [ ] Sem dependência de mock em produção;
* [ ] Build funcionando;
* [ ] Lint funcionando;
* [ ] Testes passando;
* [ ] Documentação atualizada quando necessário.

---

# 47. Fora do Escopo Inicial

Não implementar no MVP:

* Marketplace;
* Programa de afiliados;
* Aplicativo mobile;
* Clube de assinatura;
* Cashback;
* IA de recomendação;
* Chatbot com IA;
* CRM avançado;
* Sistema de afiliados;
* Integrações complexas com marketplaces.

Esses recursos poderão ser adicionados posteriormente.

---

# 48. Regra para Agentes de IA

Qualquer agente de IA que trabalhar neste projeto deverá:

1. Ler este `REQUIREMENTS.md` antes de implementar funcionalidades.
2. Inspecionar o estado atual do projeto antes de modificar código.
3. Não assumir que uma funcionalidade existe apenas porque está documentada.
4. Não criar funcionalidades fora do escopo sem justificativa.
5. Não substituir funcionalidades reais por mocks.
6. Não alterar arquitetura sem avaliar impacto.
7. Não remover funcionalidades existentes sem justificativa.
8. Verificar dependências antes de instalar novas bibliotecas.
9. Executar testes relevantes após alterações.
10. Corrigir regressões introduzidas pela própria alteração.
11. Manter segurança como requisito obrigatório.
12. Atualizar documentação quando uma decisão arquitetural importante for alterada.

---

# 49. Prioridade

As prioridades deverão seguir:

```text
P0 — Bloqueador / Segurança / Integridade financeira
P1 — Funcionalidade essencial do MVP
P2 — Importante para experiência
P3 — Melhoria / Pós-MVP
```

Nunca priorizar estética ou funcionalidades secundárias acima de:

* Segurança;
* Pagamentos;
* Estoque;
* Integridade de pedidos;
* Autorização;
* Dados dos clientes.

---

# 50. Regra Fundamental

O sistema deverá ser tratado como um **e-commerce real**, e não como um protótipo visual.

Uma tela bonita não significa que a funcionalidade está pronta.

Uma funcionalidade somente estará concluída quando o fluxo necessário estiver funcionando de ponta a ponta, com:

```text
UI
↓
API
↓
Business Logic
↓
Database
↓
Integrações
↓
Validação
↓
Testes
```

O objetivo é construir uma plataforma confiável, segura, testável, escalável e preparada para operação comercial real.
