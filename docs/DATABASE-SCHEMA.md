# DATABASE-SCHEMA.md

## 1. Objetivo

Definir o modelo de dados do e-commerce utilizando:

* MongoDB;
* Mongoose.

O modelo deverá priorizar:

* consistência;
* consultas eficientes;
* histórico;
* segurança;
* escalabilidade;
* simplicidade.

---

# 2. Collections

Collections principais:

```text
users
products
categories
brands
carts
orders
payments
inventoryMovements
coupons
reviews
wishlists
banners
```

A necessidade de novas collections deverá ser avaliada antes de criação.

---

# 3. Users

Collection:

```text
users
```

Estrutura conceitual:

```js
{
  _id,
  firebaseUid,
  email,
  name,
  avatarUrl,
  phone,
  cpf,
  role,
  status,
  createdAt,
  updatedAt
}
```

---

## Regras

`firebaseUid` deve ser único.

`email` deve possuir índice/unique conforme a estratégia definida.

Roles iniciais:

```text
CUSTOMER
ADMIN
```

Não armazenar senha quando Firebase for responsável pela autenticação Google.

---

# 4. Categories

Collection:

```text
categories
```

Estrutura:

```js
{
  _id,
  name,
  slug,
  description,
  imageUrl,
  parentId,
  isActive,
  seo,
  createdAt,
  updatedAt
}
```

`parentId` poderá ser utilizado para subcategorias.

---

# 5. Brands

Collection:

```text
brands
```

Estrutura:

```js
{
  _id,
  name,
  slug,
  description,
  logoUrl,
  isActive,
  seo,
  createdAt,
  updatedAt
}
```

---

# 6. Products

Collection:

```text
products
```

Estrutura conceitual:

```js
{
  _id,
  name,
  slug,
  sku,
  barcode,

  brandId,
  categoryId,

  shortDescription,
  description,

  price,
  promotionalPrice,

  cost,

  stock,
  minStock,

  weight,
  dimensions,

  images,

  attributes,

  tags,

  isActive,
  isFeatured,

  seo,

  createdAt,
  updatedAt
}
```

---

# 7. Product Images

As imagens poderão ser armazenadas dentro do documento do produto como referências/metadados.

Exemplo:

```js
{
  fileId,
  url,
  alt,
  order
}
```

Os arquivos reais ficam no ImageKit.

---

# 8. Product Attributes

Atributos poderão ser flexíveis.

Exemplo:

```js
attributes: {
  volume: "100ml",
  concentration: "Eau de Parfum",
  fragranceFamily: "Amadeirado",
  audience: "Masculino"
}
```

Não tornar todos os atributos obrigatórios globalmente.

---

# 9. Carts

Collection:

```text
carts
```

Estrutura:

```js
{
  _id,
  userId,

  items: [
    {
      productId,
      quantity
    }
  ],

  createdAt,
  updatedAt
}
```

Preços não devem ser considerados autoridade no carrinho.

O backend deverá recalcular durante checkout.

---

# 10. Orders

Collection:

```text
orders
```

Estrutura conceitual:

```js
{
  _id,
  orderNumber,

  userId,

  items: [
    {
      productId,
      nameSnapshot,
      skuSnapshot,
      quantity,
      unitPrice,
      discount,
      subtotal
    }
  ],

  subtotal,
  shippingAmount,
  discountAmount,
  total,

  couponId,

  shippingAddressSnapshot,

  paymentId,

  status,

  createdAt,
  updatedAt
}
```

---

# 11. Order Status

Valores:

```text
PENDING_PAYMENT
PAID
PROCESSING
SHIPPED
DELIVERED
CANCELLED
REFUNDED
```

A aplicação deverá controlar transições válidas.

---

# 12. Payment

Collection:

```text
payments
```

Estrutura:

```js
{
  _id,

  orderId,

  provider,
  providerPaymentId,

  method,

  amount,

  status,

  externalMetadata,

  createdAt,
  updatedAt
}
```

Não armazenar dados sensíveis do cartão.

---

# 13. Payment Status

Exemplo:

```text
PENDING
PROCESSING
PAID
FAILED
CANCELLED
REFUNDED
EXPIRED
```

---

# 14. Inventory Movements

Collection:

```text
inventoryMovements
```

Estrutura:

```js
{
  _id,

  productId,

  type,

  quantity,

  previousStock,
  newStock,

  orderId,

  reason,

  actorUserId,

  createdAt
}
```

Tipos:

```text
STOCK_IN
RESERVATION
RESERVATION_RELEASE
SALE
CANCELLATION
REFUND
MANUAL_ADJUSTMENT
```

---

# 15. Coupons

Collection:

```text
coupons
```

Estrutura:

```js
{
  _id,

  code,

  type,
  value,

  minOrderValue,

  maxUses,
  usedCount,

  maxUsesPerUser,

  startsAt,
  expiresAt,

  eligibleProductIds,
  eligibleCategoryIds,

  isActive,

  createdAt,
  updatedAt
}
```

---

# 16. Reviews

Collection:

```text
reviews
```

Estrutura:

```js
{
  _id,

  productId,
  userId,

  orderId,

  rating,
  comment,

  status,

  createdAt,
  updatedAt
}
```

Status:

```text
PENDING
APPROVED
REJECTED
```

---

# 17. Wishlists

Collection:

```text
wishlists
```

Estrutura:

```js
{
  _id,
  userId,

  productIds: [],

  createdAt,
  updatedAt
}
```

---

# 18. Banners

Collection:

```text
banners
```

Estrutura:

```js
{
  _id,

  title,
  imageUrl,

  linkUrl,

  position,
  order,

  startsAt,
  endsAt,

  isActive,

  createdAt,
  updatedAt
}
```

---

# 19. Indexes

Índices importantes:

## Users

```text
firebaseUid UNIQUE
email
```

## Products

```text
sku UNIQUE
slug UNIQUE
categoryId
brandId
isActive
```

## Categories

```text
slug UNIQUE
parentId
isActive
```

## Orders

```text
orderNumber UNIQUE
userId
status
createdAt
```

## Payments

```text
providerPaymentId
orderId
status
```

## Coupons

```text
code UNIQUE
expiresAt
isActive
```

---

# 20. Data Ownership

Private data must always be filtered by authenticated user.

Example:

```text
orders.userId === authenticatedUser.id
```

Não confiar apenas no ID fornecido pelo cliente.

---

# 21. Historical Snapshots

Orders must retain historical data.

At minimum:

* product name;
* SKU;
* price;
* quantity;
* discount;
* shipping address.

Current product data must not overwrite order history.

---

# 22. Financial Precision

Money fields deverão utilizar representação precisa.

Preferir:

```text
amountInCents: 3990
```

ou equivalente seguro.

Evitar cálculos financeiros com floating point sem estratégia de precisão.

---

# 23. Soft Delete

Para entidades que possuem histórico comercial, preferir:

```text
isActive: false
```

ou estratégia equivalente em vez de exclusão física quando isso comprometer histórico.

Aplicação inicial:

* products;
* categories;
* brands;
* coupons.

---

# 24. Data Integrity

Regras críticas devem ser protegidas pela aplicação e, quando possível, pelo banco.

Exemplos:

* SKU único;
* email único;
* orderNumber único;
* providerPaymentId controlado;
* referências válidas.

---

# 25. Transactions

Transactions deverão ser utilizadas quando operações relacionadas precisarem permanecer consistentes.

Exemplo:

```text
Create Order
+
Create Order Items
+
Update Inventory
```

---

# 26. Security

Nunca armazenar no banco:

* senhas do Google;
* CVV;
* número completo de cartão;
* secrets;
* tokens privados desnecessários.

---

# 27. Mongoose

Cada collection deverá possuir um schema Mongoose.

Os schemas devem definir:

* tipos;
* defaults;
* required;
* indexes;
* enums;
* validações necessárias.

Regras de negócio mais complexas não devem ficar exclusivamente no Mongoose schema.

---

# 28. Migration Strategy

MongoDB não será tratado como schemaless sem controle.

Alterações estruturais deverão ser documentadas.

Quando necessário:

* migration scripts;
* data migration;
* versionamento;
* rollback strategy.

Não alterar produção diretamente sem planejamento.

---

# 29. Seed Data

Seeds deverão existir somente para:

* desenvolvimento;
* testes;
* ambiente de homologação.

Seeds nunca devem executar automaticamente em produção.

---

# 30. Database Review Checklist

Antes de aprovar uma alteração:

* [ ] Schema está coerente.
* [ ] Índices avaliados.
* [ ] Ownership preservado.
* [ ] Histórico preservado.
* [ ] Dados financeiros preservados.
* [ ] Concorrência considerada.
* [ ] Transaction considerada.
* [ ] Performance considerada.
* [ ] Dados sensíveis não armazenados indevidamente.

---

# 31. Future Evolution

O schema poderá evoluir para suportar:

* variantes de produto;
* kits;
* múltiplos estoques;
* fornecedores;
* marketplace;
* assinaturas;
* fidelidade.

Essas estruturas não devem ser implementadas antes de existir requisito real.
