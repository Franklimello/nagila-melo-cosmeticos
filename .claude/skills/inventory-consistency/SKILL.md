---
name: inventory-consistency
description: Fornece procedimentos seguros para consistência de estoque e pedidos sob concorrência, cancelamento e reembolso. Usar ao modificar estoque, carrinho, checkout, criação de pedido ou ajustes de inventário.
---

# Inventory Consistency Skill

## Purpose

Provide safe procedures for inventory and order consistency.

Use this skill when modifying:

- stock;
- cart;
- checkout;
- order creation;
- cancellation;
- refund;
- reservations;
- inventory adjustment.

---

## Core Invariant

The system must never unintentionally allow:

```text
stock < 0
```

unless the product explicitly supports backorders/pre-sale. By default a product with zero available stock must not be purchasable, even if the request is manipulated to bypass the frontend.

---

## Concurrency Rule

Stock checks and decrements must be atomic:

- Use a condition-checked update (`stock >= quantity` in the same operation that decrements it) or a database transaction.
- Never read stock in one step and decrement it in a later, separate step without protecting against a concurrent write in between.
- When two requests race for the last unit, exactly one must succeed; the other must receive a clear "insufficient stock" error.

---

## Movement Types

Every stock change must be recorded as one of:

```text
STOCK_IN
RESERVATION
RESERVATION_RELEASE
SALE
CANCELLATION
REFUND
MANUAL_ADJUSTMENT
```

with `previousStock`, `newStock`, and an identifiable cause (`orderId` or `actorUserId` + `reason`).

---

## Checkout Revalidation

Never trust that a product is still available just because it passed validation earlier (e.g. when added to the cart). Re-check at checkout:

- product still exists and is active;
- requested quantity is still available;
- price used is the current backend price, not a cached one.

---

## Idempotency

Order creation, cancellation and refund must be safe to retry:

- A repeated "place order" request for the same checkout attempt must not create a second order or decrement stock twice.
- A repeated cancellation/refund request must not release or refund stock more than once.

---

## Testing Checklist

- [ ] Two concurrent purchases of the last unit — only one succeeds.
- [ ] Stock never goes negative in any scenario.
- [ ] Cancellation before shipment releases reserved stock exactly once.
- [ ] Duplicate order-creation request does not duplicate the order or the stock decrement.
- [ ] Every stock change has a corresponding, auditable movement record.

---

## Done Criteria

- [ ] Stock changes are atomic and race-safe.
- [ ] All movements are recorded and auditable.
- [ ] Checkout revalidates product, stock and price.
- [ ] Retries do not cause duplicate effects.
- [ ] Relevant tests passing.
- [ ] Stock/checkout-related acceptance criteria in `ACCEPTANCE-CRITERIA.md` pass.
