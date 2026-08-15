# Project Brief — Loja Online de Perfumaria e Beleza

## 1. Visão do Projeto

Criar uma plataforma de e-commerce moderna, responsiva e segura especializada em **perfumaria, cosméticos e produtos de cuidados pessoais**, oferecendo produtos para o público **feminino, masculino e unissex**.

A plataforma deverá proporcionar uma experiência de compra simples e rápida para o cliente e, ao mesmo tempo, disponibilizar um painel administrativo completo para gerenciamento de produtos, estoque, pedidos, clientes, pagamentos, promoções e conteúdo da loja.

O projeto deverá ser desenvolvido com arquitetura profissional, preparada para crescimento, manutenção e futuras integrações.

---

## 2. Objetivo do Produto

Criar uma loja virtual capaz de:

* Exibir produtos de forma profissional.
* Permitir pesquisa e filtragem.
* Organizar produtos por categorias.
* Permitir cadastro e login de clientes.
* Adicionar produtos ao carrinho.
* Realizar checkout.
* Processar pagamentos.
* Calcular frete.
* Acompanhar pedidos.
* Controlar estoque.
* Gerenciar promoções e cupons.
* Permitir avaliações de produtos.
* Enviar notificações relacionadas aos pedidos.
* Disponibilizar um painel administrativo completo.

---

## 3. Público-Alvo

### Público principal

Consumidores interessados em:

* Perfumes.
* Cosméticos.
* Produtos para cuidados pessoais.
* Produtos para cabelo.
* Produtos para barba.
* Produtos para presente.

### Segmentos

* Feminino.
* Masculino.
* Unissex.
* Pessoas procurando presentes.
* Clientes interessados em produtos nacionais.
* Clientes interessados em produtos importados.

---

# 4. Categorias de Produtos

A plataforma deverá permitir categorias configuráveis pelo administrador.

Categorias iniciais sugeridas:

### Perfumes

* Femininos.
* Masculinos.
* Unissex.
* Nacionais.
* Importados.
* Kits.

### Corpo

* Hidratantes.
* Body splash.
* Óleos corporais.
* Sabonetes.
* Desodorantes.
* Protetores solares.

### Rosto

* Limpeza facial.
* Hidratantes.
* Séruns.
* Protetores solares.
* Produtos anti-idade.

### Cabelo

* Shampoo.
* Condicionador.
* Máscaras.
* Óleos.
* Finalizadores.

### Masculino

* Barba.
* Pós-barba.
* Pomadas.
* Produtos para cabelo.
* Kits masculinos.

### Feminino

* Maquiagem.
* Cuidados corporais.
* Body splash.
* Perfumes.
* Kits.

A estrutura deverá permitir que o administrador crie novas categorias e subcategorias sem necessidade de alterar o código.

---

# 5. Funcionalidades da Loja

## 5.1 Home

A página inicial deverá conter:

* Header.
* Logo.
* Menu.
* Busca.
* Login/conta.
* Carrinho.
* Banner principal.
* Categorias em destaque.
* Produtos mais vendidos.
* Produtos em promoção.
* Novidades.
* Kits.
* Produtos recomendados.
* Seção de benefícios.
* Rodapé.

Exemplos de benefícios:

* Compra segura.
* Pagamento facilitado.
* Envio para todo o Brasil.
* Atendimento rápido.

---

# 6. Catálogo de Produtos

Cada produto deverá possuir:

* Nome.
* Slug.
* SKU.
* Categoria.
* Subcategoria.
* Marca.
* Descrição.
* Descrição curta.
* Preço.
* Preço promocional.
* Custo interno.
* Estoque.
* Imagens.
* Peso.
* Altura.
* Largura.
* Comprimento.
* Código de barras.
* Status.
* Produto em destaque.
* Produto em promoção.
* Produto mais vendido.
* Tags.
* Informações adicionais.

Para perfumes, poderá existir informação específica como:

* Família olfativa.
* Notas de saída.
* Notas de coração.
* Notas de fundo.
* Volume.
* Concentração.

O sistema deverá permitir atributos personalizados por categoria.

---

# 7. Busca e Filtros

O cliente deverá conseguir pesquisar produtos por:

* Nome.
* Marca.
* Categoria.
* SKU.
* Tags.

Filtros:

* Categoria.
* Marca.
* Faixa de preço.
* Público.
* Tipo de produto.
* Disponibilidade.
* Promoção.

Ordenação:

* Mais relevantes.
* Mais vendidos.
* Menor preço.
* Maior preço.
* Mais recentes.
* Melhor avaliados.

---

# 8. Página do Produto

A página deverá apresentar:

* Galeria de imagens.
* Nome.
* Marca.
* Avaliação.
* Preço.
* Preço promocional.
* Parcelamento.
* Disponibilidade.
* Quantidade.
* Botão "Comprar".
* Botão "Adicionar ao carrinho".
* Descrição.
* Características.
* Informações de entrega.
* Avaliações.
* Produtos relacionados.

Também deverá mostrar sugestões como:

**"Você também pode gostar"**

e

**"Compre junto"**.

---

# 9. Carrinho

O carrinho deverá permitir:

* Adicionar produtos.
* Remover produtos.
* Alterar quantidade.
* Visualizar subtotal.
* Aplicar cupom.
* Calcular frete.
* Visualizar total.
* Continuar comprando.
* Ir para checkout.

O carrinho deverá persistir para usuários autenticados.

Para usuários não autenticados, poderá utilizar armazenamento local temporário.

---

# 10. Checkout

O checkout deverá ser simples e objetivo.

Informações:

### Cliente

* Nome.
* CPF.
* E-mail.
* Telefone.

### Endereço

* CEP.
* Rua.
* Número.
* Complemento.
* Bairro.
* Cidade.
* Estado.

### Entrega

* Modalidades disponíveis.
* Prazo.
* Valor.

### Pagamento

Preparar arquitetura para:

* Pix.
* Cartão de crédito.
* Cartão de débito, se suportado pelo gateway.
* Outros métodos futuramente.

O checkout deverá evitar armazenamento de dados sensíveis de cartão no sistema.

---

# 11. Pedidos

Cada pedido deverá possuir:

* Número do pedido.
* Cliente.
* Produtos.
* Quantidades.
* Valores.
* Desconto.
* Frete.
* Total.
* Forma de pagamento.
* Status do pagamento.
* Status do pedido.
* Endereço de entrega.
* Código de rastreamento.
* Datas importantes.

Estados sugeridos:

```text
PENDING_PAYMENT
PAID
PROCESSING
SHIPPED
DELIVERED
CANCELLED
REFUNDED
```

O cliente deverá conseguir acompanhar o pedido através da sua conta.

---

# 12. Estoque

O sistema deverá controlar:

* Estoque atual.
* Estoque reservado.
* Estoque mínimo.
* Entrada.
* Saída.
* Ajustes.
* Histórico de movimentações.

Quando um pedido for confirmado, o estoque deverá ser atualizado de maneira segura.

O sistema deverá evitar venda acima do estoque disponível.

---

# 13. Clientes

O cliente deverá possuir uma conta com:

* Nome.
* E-mail.
* Telefone.
* CPF.
* Endereços.
* Pedidos.
* Favoritos.
* Avaliações.
* Cupons disponíveis.

Área "Minha Conta":

* Meus pedidos.
* Meus dados.
* Meus endereços.
* Favoritos.
* Alterar senha.
* Sair.

---

# 14. Favoritos

O cliente poderá:

* Favoritar produtos.
* Remover favoritos.
* Visualizar lista de favoritos.
* Adicionar favorito diretamente ao carrinho.

---

# 15. Avaliações

Clientes que compraram um produto poderão avaliá-lo.

A avaliação deverá permitir:

* Nota de 1 a 5.
* Comentário.
* Data.
* Produto.
* Cliente.

O administrador poderá moderar avaliações.

O sistema deverá evitar avaliações fraudulentas ou múltiplas avaliações indevidas.

---

# 16. Cupons e Promoções

O administrador poderá criar:

* Cupons de desconto.
* Desconto percentual.
* Desconto fixo.
* Frete grátis.
* Desconto por categoria.
* Desconto por produto.
* Desconto por valor mínimo.
* Promoções com data de início e fim.

O sistema deverá controlar:

* Limite de uso.
* Uso por cliente.
* Validade.
* Produtos elegíveis.

---

# 17. Painel Administrativo

O administrador terá acesso a um painel separado.

Dashboard:

* Faturamento.
* Pedidos.
* Vendas.
* Produtos.
* Estoque.
* Clientes.
* Ticket médio.
* Produtos mais vendidos.
* Pedidos recentes.

---

# 18. Gestão de Produtos

CRUD completo:

* Criar.
* Visualizar.
* Editar.
* Excluir/desativar.

Recursos:

* Upload de imagens.
* Categorias.
* Marcas.
* Preços.
* Estoque.
* Promoções.
* SEO.
* Status de publicação.

---

# 19. Gestão de Pedidos

O administrador deverá conseguir:

* Visualizar pedidos.
* Pesquisar.
* Filtrar.
* Abrir detalhes.
* Alterar status.
* Confirmar pagamento.
* Informar código de rastreamento.
* Cancelar pedido.
* Processar reembolso quando suportado.
* Visualizar histórico.

---

# 20. Gestão de Clientes

O administrador poderá:

* Visualizar clientes.
* Pesquisar.
* Visualizar pedidos.
* Visualizar histórico.
* Bloquear/desbloquear conta quando necessário.
* Gerenciar dados não sensíveis permitidos.

---

# 21. Gestão de Categorias e Marcas

CRUD para:

* Categorias.
* Subcategorias.
* Marcas.
* Tags.

Cada categoria deverá possuir:

* Nome.
* Slug.
* Descrição.
* Imagem.
* Status.
* SEO.

---

# 22. Banners e Conteúdo

O administrador deverá conseguir administrar:

* Banner principal.
* Banners promocionais.
* Categorias em destaque.
* Produtos em destaque.
* Textos da home.
* Campanhas.

A ideia é permitir alterar o conteúdo comercial sem modificar o código.

---

# 23. SEO

A loja deverá ser preparada para mecanismos de busca.

Implementar:

* URLs amigáveis.
* Slugs.
* Meta title.
* Meta description.
* Open Graph.
* Sitemap.
* Robots.
* Canonical URLs.
* Dados estruturados de produtos quando aplicável.

Exemplo:

```text
/perfumes/perfume-masculino-x
```

em vez de:

```text
/product?id=123
```

---

# 24. Responsividade

A plataforma deverá funcionar muito bem em:

* Celular.
* Tablet.
* Notebook.
* Desktop.

O mobile deverá ser tratado como prioridade, considerando que grande parte das compras poderá ocorrer pelo celular.

---

# 25. Segurança

O projeto deverá considerar desde o início:

* Autenticação segura.
* Autorização baseada em funções.
* Proteção de rotas administrativas.
* Validação de dados.
* Sanitização.
* Rate limiting.
* Proteção contra XSS.
* Proteção contra CSRF quando aplicável.
* Proteção contra SQL/NoSQL Injection.
* Senhas armazenadas com hash seguro.
* Secrets somente em variáveis de ambiente.
* Nunca expor chaves privadas no frontend.
* Logs de operações administrativas.
* Controle de permissões.

O sistema deverá seguir princípios de **Secure by Design**.

---

# 26. LGPD

A plataforma deverá ser preparada para conformidade com a LGPD.

Considerar:

* Política de privacidade.
* Termos de uso.
* Consentimentos necessários.
* Finalidade do tratamento de dados.
* Minimização de dados.
* Controle de acesso.
* Solicitação de exclusão quando aplicável.
* Proteção de dados pessoais.

---

# 27. Arquitetura

A arquitetura deverá separar claramente:

```text
Frontend
     ↓
API
     ↓
Services / Business Logic
     ↓
Database
```

Evitar colocar regras comerciais complexas diretamente nos componentes de interface.

Exemplos de regras que devem ficar no backend:

* Cálculo final do pedido.
* Desconto.
* Cupons.
* Estoque.
* Pagamento.
* Frete.
* Autorização.
* Alteração de status.

O frontend nunca deverá ser considerado fonte confiável para valores financeiros.

---

# 28. Stack

A stack deverá ser escolhida antes da implementação definitiva.

Uma opção inicial:

### Frontend

* React.
* TypeScript.
* Vite ou Next.js.
* Tailwind CSS.

### Backend

* Node.js.
* TypeScript.
* Express ou NestJS.

### Banco

* PostgreSQL.

### ORM

* Prisma ou Drizzle.

### Autenticação

* Sistema baseado em sessão/token seguro.

### Imagens

* Storage/CDN próprio ou serviço especializado.

### Pagamentos

* Gateway de pagamento brasileiro com suporte a Pix e cartão.

### Deploy

Arquitetura preparada para cloud.

---

# 29. Observabilidade

Implementar desde cedo:

* Logs estruturados.
* Tratamento centralizado de erros.
* Monitoramento da API.
* Monitoramento de pagamentos.
* Monitoramento de pedidos.
* Registro de ações administrativas.

Erros críticos deverão ser identificáveis rapidamente.

---

# 30. Testes

O projeto deverá possuir testes para as regras mais importantes.

### Testes unitários

Principalmente:

* Preços.
* Descontos.
* Cupons.
* Estoque.
* Frete.
* Totais.
* Regras de pedido.

### Testes de integração

* Login.
* Carrinho.
* Checkout.
* Pedido.
* Pagamento.
* Estoque.

### E2E

Fluxo principal:

```text
Cliente
↓
Seleciona produto
↓
Adiciona ao carrinho
↓
Checkout
↓
Pagamento
↓
Pedido confirmado
↓
Admin processa
↓
Pedido enviado
↓
Pedido entregue
```

---

# 31. MVP

A primeira versão deverá priorizar:

1. Home.
2. Catálogo.
3. Categorias.
4. Busca.
5. Página de produto.
6. Carrinho.
7. Cadastro/login.
8. Checkout.
9. Pix/cartão.
10. Pedidos.
11. Área do cliente.
12. Estoque.
13. Painel administrativo.
14. CRUD de produtos.
15. CRUD de categorias.
16. Gestão de pedidos.
17. Cupons.
18. Frete.
19. Responsividade.
20. Segurança básica.
21. SEO básico.

Funcionalidades avançadas poderão entrar posteriormente.

---

# 32. Pós-MVP

Possíveis evoluções:

* Lista de desejos.
* Programa de fidelidade.
* Cashback.
* Clube de assinatura.
* Venda por kits.
* Recomendações inteligentes.
* Recuperação automática de carrinho.
* WhatsApp.
* CRM.
* E-mail marketing.
* Notificações push.
* Programa de afiliados.
* Marketplace.
* Integração com Instagram.
* Integração com marketplaces.
* IA para recomendação de produtos.
* IA para atendimento.
* Aplicativo mobile.

---

# 33. Critérios de Sucesso

O projeto será considerado bem-sucedido quando:

* Cliente conseguir comprar pelo celular sem dificuldade.
* Checkout funcionar de ponta a ponta.
* Pagamentos forem processados corretamente.
* Estoque não apresentar inconsistências.
* Administrador conseguir operar a loja sem acesso ao código.
* Pedidos puderem ser acompanhados.
* Sistema suportar crescimento.
* Código estiver organizado e testável.
* Dados sensíveis estiverem protegidos.
* Loja tiver boa performance.
* SEO básico estiver implementado.
* Sistema estiver preparado para futuras integrações.

---

# 34. Princípios de Desenvolvimento

Durante a implementação:

1. Não criar funcionalidades desnecessárias antes do MVP.
2. Não duplicar regras de negócio.
3. Não colocar lógica crítica somente no frontend.
4. Não confiar em valores enviados pelo cliente.
5. Não armazenar secrets no código.
6. Validar dados no backend.
7. Criar componentes reutilizáveis.
8. Manter separação entre apresentação e negócio.
9. Escrever testes para regras críticas.
10. Fazer alterações pequenas e verificáveis.
11. Documentar decisões arquiteturais importantes.
12. Priorizar segurança, manutenção e escalabilidade.
13. Evitar dependências desnecessárias.
14. Não implementar pagamentos reais sem ambiente de teste.
15. Não considerar uma funcionalidade concluída apenas porque a interface está pronta.

---

# 35. Definition of Done

Uma funcionalidade somente será considerada concluída quando:

* Interface estiver implementada.
* Backend estiver implementado quando necessário.
* Banco estiver atualizado quando necessário.
* Validações estiverem implementadas.
* Estados de erro estiverem tratados.
* Loading estiver tratado.
* Segurança estiver considerada.
* Testes relevantes estiverem passando.
* Responsividade estiver validada.
* Fluxo principal estiver funcionando de ponta a ponta.
* Não houver dados mockados onde dados reais forem necessários.
* Documentação técnica estiver atualizada quando necessário.

---

# 36. Resultado Esperado

O resultado final deverá ser uma **plataforma de e-commerce profissional de perfumaria e beleza**, preparada para comercialização real, com arquitetura organizada, segurança, boa experiência de usuário e capacidade de evolução.

A prioridade não é simplesmente "fazer uma loja bonita".

A prioridade é construir um **sistema de vendas real**, no qual catálogo, estoque, pedidos, pagamentos, clientes e administração funcionem de forma integrada e confiável.
