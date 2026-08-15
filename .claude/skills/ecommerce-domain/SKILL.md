# E-commerce Domain Skill

## Purpose

Provide a standardized approach for designing and implementing the business domain of the e-commerce platform.

This skill must be used when working on:

* products;
* categories;
* subcategories;
* brands;
* product attributes;
* customers;
* addresses;
* carts;
* cart items;
* orders;
* order items;
* inventory;
* coupons;
* promotions;
* reviews;
* wishlist;
* checkout;
* shipping;
* payment-related domain interactions.

The objective is to keep the e-commerce domain consistent, predictable, secure and maintainable.

---

# Required Project Context

Before using this skill, read:

* `PROJECT-BRIEF.md`
* `REQUIREMENTS.md`
* `ACCEPTANCE-CRITERIA.md`
* `ROADMAP.md`

Also inspect the current implementation before modifying anything.

Never assume the current code matches the documentation.

---

# Core Principles

## 1. Business Rules Must Have a Clear Owner

Every business rule must have a defined place in the architecture.

Avoid implementing the same rule in:

* frontend;
* controller;
* service;
* repository;
* database trigger;

without a deliberate reason.

The authoritative business rule should exist in the appropriate backend/domain layer.

---

## 2. Backend Is Authoritative

The backend is the source of truth for:

* product price;
* promotional price;
* stock;
* discounts;
* coupons;
* order totals;
* payment state;
* customer ownership;
* permissions;
* order state.

Frontend calculations are for user experience only.

Never trust values submitted by the browser for critical business operations.

---

# Domain Model

The initial domain may include:

```text
Customer
AdminUser
Address

Product
ProductImage
ProductAttribute
Category
Brand

Inventory
InventoryMovement

Cart
CartItem

Coupon
Promotion

Order
OrderItem

Payment
Shipment

Review
WishlistItem

Banner
```

Do not create entities that are not justified by a real business requirement.

---

# Product Domain

A product should support, when applicable:

* ID;
* name;
* slug;
* SKU;
* barcode;
* brand;
* category;
* description;
* short description;
* images;
* price;
* promotional price;
* cost;
* stock;
* weight;
* dimensions;
* status;
* tags;
* attributes;
* SEO metadata.

---

## Product Identity

A product must have a stable internal identifier.

SKU should be unique when required by the business.

Do not use product names as primary identifiers.

---

## Product Status

Use explicit states such as:

```text
ACTIVE
INACTIVE
DRAFT
ARCHIVED
```

Only products that are eligible for sale may be purchased.

---

# Product Attributes

The store contains products with different characteristics.

Examples:

### Perfume

```text
volume
concentration
fragrance_family
top_notes
heart_notes
base_notes
audience
```

### Hair Product

```text
volume
hair_type
treatment
```

### Skin Product

```text
volume
skin_type
treatment
```

Do not force every product into the same fixed attribute set.

Use a flexible strategy appropriate to the chosen architecture.

---

# Category Domain

Categories must be dynamic.

Example:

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
```

Do not hardcode category names into business logic.

The administrator must be able to create or change categories without modifying application code.

---

# Brand Domain

Brands should be represented independently from products when the business requires:

* filtering by brand;
* brand pages;
* brand metadata;
* future brand management.

Brand names should not be duplicated as uncontrolled strings throughout the database.

---

# Customer Domain

A customer may have:

* account;
* personal data;
* addresses;
* orders;
* favorites;
* reviews;
* eligible coupons.

Customer data must always be isolated by ownership.

Example:

```text
Customer A
    ↓
can access
    ↓
Customer A resources only
```

Never allow an authenticated customer to access another customer's resources by changing an ID in a URL or request body.

---

# Address Domain

Addresses should belong to a customer.

Possible fields:

```text
id
customerId
zipCode
street
number
complement
neighborhood
city
state
country
isDefault
```

Never trust the customer ID submitted by the frontend.

The authenticated user identity must determine ownership.

---

# Cart Domain

A cart contains:

```text
Cart
 ├── CartItem
 ├── CartItem
 └── CartItem
```

Each item should reference the product and desired quantity.

The cart is not the final financial authority.

---

## Cart Validation

Before checkout, validate again:

* product exists;
* product is active;
* quantity is valid;
* stock is sufficient;
* current price;
* applicable discounts;
* coupon eligibility.

Never assume the cart is still valid simply because it was previously accepted.

---

# Money Handling

Money must use exact representations.

Preferred:

```text
R$ 39,90
↓
3990 cents
```

Avoid unsafe floating-point arithmetic for financial calculations.

Never trust totals sent from the browser.

---

# Price Calculation

The backend should determine:

```text
subtotal
+ shipping
- discounts
= total
```

The frontend may display a preview, but the backend must calculate the authoritative amount.

---

# Coupon Domain

Coupon validation should consider:

* code;
* active status;
* expiration;
* start date;
* usage limit;
* per-customer limit;
* minimum order value;
* eligible products;
* eligible categories;
* applicable discount.

A coupon must not be accepted simply because the code exists.

---

# Order Domain

An order is a historical commercial record.

It must preserve the information required to understand what the customer purchased at that time.

An order should contain, as appropriate:

```text
Order
├── Customer reference
├── Items
├── Price snapshot
├── Discount
├── Shipping
├── Total
├── Payment
├── Shipping information
├── Status
└── History
```

---

# Order Item Snapshot

An `OrderItem` should preserve historical information such as:

* product ID;
* product name;
* SKU;
* quantity;
* unit price;
* discount;
* subtotal.

Do not rely exclusively on the current product record.

Example:

```text
Product current price = R$ 59,90

Historical order:
Product price at purchase = R$ 49,90
```

Changing the current product price must not alter the historic order.

---

# Order Status

Use explicit states.

Example:

```text
PENDING_PAYMENT
PAID
PROCESSING
SHIPPED
DELIVERED
CANCELLED
REFUNDED
```

Transitions must be controlled.

Do not allow arbitrary status changes from the client.

---

# Order State Machine

Example:

```text
PENDING_PAYMENT
      │
      ├──→ CANCELLED
      │
      └──→ PAID
             │
             └──→ PROCESSING
                     │
                     └──→ SHIPPED
                              │
                              └──→ DELIVERED
```

Refund/cancellation flows must follow explicit business rules.

---

# Inventory Domain

Inventory must be treated as a critical consistency domain.

Do not allow unexpected:

```text
availableStock < 0
```

unless the business explicitly supports backorders.

---

# Inventory Operations

Possible inventory operations:

```text
STOCK_IN
RESERVATION
RESERVATION_RELEASE
SALE
CANCELLATION
REFUND
MANUAL_ADJUSTMENT
```

Every important movement should be auditable.

---

# Inventory and Concurrency

The system must consider concurrent purchases.

Example:

```text
Stock = 1

Customer A → buys 1
Customer B → buys 1
```

Only one transaction may successfully obtain the final unit.

Do not solve this only in the frontend.

Use appropriate backend/database mechanisms.

---

# Checkout Domain

The checkout must revalidate:

```text
Customer
Address
Products
Quantities
Inventory
Prices
Discounts
Shipping
Payment
```

The final order amount must be recalculated by the backend.

---

# Payment Domain Boundary

Payment infrastructure should be isolated from the rest of the domain.

Prefer:

```text
Checkout
   ↓
Payment Service
   ↓
Payment Provider Adapter
```

Avoid spreading provider-specific code through:

* controllers;
* React components;
* order services;
* inventory services.

---

# Shipping Domain Boundary

Shipping providers should also be isolated.

Prefer:

```text
Checkout
   ↓
Shipping Service
   ↓
Shipping Provider Adapter
```

This allows the provider to be replaced later.

---

# Review Domain

Reviews may include:

* customer;
* product;
* rating;
* comment;
* status;
* created date.

Rating must be validated.

If the business requires verified purchases, eligibility must be checked on the backend.

---

# Wishlist Domain

Wishlist functionality should allow:

* add product;
* remove product;
* list favorites.

Ownership must be derived from the authenticated customer.

---

# Admin Domain

Administrative actions require authorization.

Examples:

* create product;
* change price;
* adjust inventory;
* change order status;
* create coupon;
* moderate review.

These operations must not rely solely on frontend route protection.

---

# Validation

Validate information at every important boundary.

Validation should cover:

### Structure

* data type;
* required fields;
* formatting.

### Business rules

* stock;
* pricing;
* coupon;
* state transitions;
* permissions.

### Ownership

Verify the authenticated user owns the resource.

---

# Persistence Rules

Critical business constraints should be reinforced at the database level whenever practical.

Examples:

* unique email;
* unique SKU;
* foreign keys;
* indexes;
* transaction boundaries;
* uniqueness constraints.

Application validation and database constraints should complement each other.

---

# Transactions

Use database transactions when multiple operations must remain consistent.

Examples:

```text
Create order
+
Create order items
+
Reserve/decrement stock
```

or:

```text
Confirm payment
+
Update order
+
Update inventory
```

The exact transaction boundary depends on the architecture and external integration behavior.

---

# Idempotency

Critical operations should be safe against retries.

Examples:

* payment webhook;
* order creation;
* inventory operation;
* cancellation;
* refund.

Repeated requests must not create unintended duplicate effects.

---

# External Integrations

Keep third-party services behind adapters/interfaces.

Examples:

```text
PaymentProvider
ShippingProvider
StorageProvider
EmailProvider
NotificationProvider
```

The domain should not depend directly on vendor-specific implementation details.

---

# Error Handling

Business errors must be explicit.

Examples:

```text
PRODUCT_NOT_FOUND
PRODUCT_INACTIVE
INSUFFICIENT_STOCK
INVALID_COUPON
COUPON_EXPIRED
ORDER_NOT_FOUND
INVALID_ORDER_STATUS
PAYMENT_FAILED
SHIPPING_UNAVAILABLE
UNAUTHORIZED
FORBIDDEN
```

Errors returned to the client should be safe and understandable.

Internal technical details should not leak to users.

---

# Security Requirements

Never:

* trust prices from frontend;
* trust stock from frontend;
* trust customer IDs from frontend;
* trust payment confirmation from frontend;
* expose secrets;
* expose another customer's resources;
* allow arbitrary order status changes;
* allow unauthorized inventory changes.

---

# API Layer

Controllers/routes should remain thin.

Prefer:

```text
Request
  ↓
Validation
  ↓
Authorization
  ↓
Application Service
  ↓
Domain Logic
  ↓
Repository
  ↓
Database
```

Avoid putting all business logic inside controllers.

---

# Frontend Rules

Frontend should handle:

* presentation;
* interaction;
* local UI state;
* loading;
* errors;
* user feedback.

Frontend should not be the authoritative source for:

* price;
* stock;
* payment state;
* authorization;
* order state.

---

# Testing Requirements

Every important business rule should have automated tests.

Priority areas:

1. Pricing.
2. Coupons.
3. Inventory.
4. Orders.
5. Checkout.
6. Authorization.
7. Payment integration boundaries.

Test both:

```text
happy path
```

and:

```text
failure path
```

---

# Implementation Workflow

When implementing a new e-commerce feature:

## Step 1

Identify the domain entity or use case.

## Step 2

Identify business rules.

## Step 3

Identify affected modules.

## Step 4

Identify persistence changes.

## Step 5

Identify API changes.

## Step 6

Identify authorization requirements.

## Step 7

Identify external integrations.

## Step 8

Implement backend/domain logic.

## Step 9

Implement persistence.

## Step 10

Implement API.

## Step 11

Implement frontend.

## Step 12

Add automated tests.

## Step 13

Validate against `ACCEPTANCE-CRITERIA.md`.

## Step 14

Check for regressions.

---

# Anti-Patterns

Do not introduce:

* duplicated business rules;
* giant controllers;
* giant React components;
* direct database access from UI;
* provider-specific logic across the codebase;
* hardcoded categories;
* hardcoded product IDs;
* hardcoded prices;
* client-authoritative totals;
* arbitrary state transitions;
* unnecessary abstractions;
* unnecessary microservices;
* unnecessary dependencies.

---

# Definition of Done

An e-commerce domain feature is complete only when:

* [ ] Domain rule is clearly defined.
* [ ] Backend implementation exists.
* [ ] Persistence is correct.
* [ ] Validation exists.
* [ ] Authorization exists where required.
* [ ] External integrations are isolated.
* [ ] Error handling exists.
* [ ] Critical business rules have tests.
* [ ] Acceptance criteria pass.
* [ ] No known critical regression was introduced.

---

# Final Principle

The e-commerce platform must be treated as a real transactional system.

The architecture must prioritize:

```text
Correctness
    ↓
Security
    ↓
Consistency
    ↓
Maintainability
    ↓
Performance
    ↓
User Experience
```

A visually complete feature is not considered complete until its underlying business behavior is correct and verifiable.
