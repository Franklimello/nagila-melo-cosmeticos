---
name: payment-security
description: Fornece padrão seguro para implementar e revisar pagamento (Pix, cartão, webhooks, idempotência, segredos). Usar ao modificar checkout, criação de pagamento ou processamento de webhooks.
---

# Payment Security Skill

## Purpose

Provide a safe standard for implementing and reviewing payment functionality.

Use this skill whenever modifying:

- checkout;
- payment creation;
- Pix;
- card payments;
- payment status;
- webhooks;
- refunds;
- payment configuration.

---

## Mandatory Rules

### Rule 1 — Backend authority

Never trust payment totals from the client.

Recalculate them.

---

### Rule 2 — No card secrets

Never store:

- CVV;
- complete card number;
- sensitive authentication data.

---

### Rule 3 — Secrets

Never hardcode:

- API keys;
- webhook secrets;
- private tokens;
- gateway credentials.

Use environment variables or secret management.

---

### Rule 4 — Webhooks

Every payment webhook must be:

- validated;
- authenticated where supported;
- idempotent;
- logged safely;
- mapped to an allowed state transition.

---

## Idempotency

Use a stable event/payment identifier where possible.

Repeated event:

```text
Event A
Event A
Event A
```

must result in the same final state and side effects as processing it once — no duplicate charge, no duplicate order, no double stock decrement.

Implementation pattern:

1. Extract a stable identifier from the event (provider event ID or `providerPaymentId`).
2. Check whether that identifier was already processed (e.g. a unique index or a processed-events record).
3. If already processed, acknowledge the webhook and stop — do not reapply side effects.
4. If new, process the event inside the same safe boundary that records it as processed (transaction or equivalent).

---

## Payment States

```text
PENDING
PROCESSING
PAID
FAILED
CANCELLED
REFUNDED
EXPIRED
```

Only allow transitions that make sense for the provider's actual event (e.g. `PENDING → PAID`, `PENDING → FAILED`). Reject/ignore events that would move a payment backward or away from a terminal state.

---

## Error Handling

Handle explicitly and return safe messages to the client:

```text
PAYMENT_FAILED
PAYMENT_PENDING
PAYMENT_EXPIRED
INVALID_WEBHOOK
GATEWAY_UNAVAILABLE
```

Never expose gateway stack traces, raw provider payloads, or internal error details to the customer.

---

## Testing Checklist

- [ ] Successful payment confirmation updates payment and order correctly.
- [ ] Refused/failed payment does not mark the order as paid.
- [ ] Duplicate webhook delivery produces no duplicate effect.
- [ ] Tampered/unsigned webhook is rejected.
- [ ] Client-submitted total is ignored in favor of the backend-calculated total.

---

## Review Checklist

Before merging payment-related changes, confirm:

- [ ] No card data or CVV persisted.
- [ ] No secret committed or hardcoded.
- [ ] Webhook signature/authenticity verified where the gateway supports it.
- [ ] Idempotency key used and enforced.
- [ ] State transitions are explicit and validated.
- [ ] Tests cover the scenarios above.

---

## Done Criteria

- [ ] Backend recalculates and owns the total.
- [ ] No sensitive card data stored.
- [ ] Secrets only in environment variables.
- [ ] Webhooks validated and idempotent.
- [ ] Relevant tests passing.
- [ ] Payment-related acceptance criteria in `ACCEPTANCE-CRITERIA.md` pass.
