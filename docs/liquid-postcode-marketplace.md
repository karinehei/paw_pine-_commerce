# Postal-code availability for a multi-vendor installation marketplace

This note describes how the Liquid theme demo’s postal-code availability pattern could be adapted later for a marketplace in which regional installation partners fulfil services. It is a design sketch. **Webkul, or any other marketplace app, is not integrated in this repository.**

## What the demo already proves

The companion theme in `shopify-theme-demo/` shows a merchant-configurable product-page check:

- Finnish five-digit postal codes are validated in the browser
- Region rules are Shopify section blocks: name, prefix or range, availability, optional indicative price, and customer-facing description
- Overlapping rules use deterministic precedence
- Prices and coverage are labelled as demonstration data
- The postal code is not stored

That is enough to demonstrate the customer experience and the merchant configuration model. It is not a live installer network.

## Marketplace adaptation

A multi-vendor installation marketplace would keep the same shopper question — “Can this service be fulfilled at my postal code?” — and change the source of the answer.

| Demo theme today | Marketplace later |
| --- | --- |
| Section blocks edited in the theme editor | Partner coverage records owned by the marketplace or each vendor |
| One merchant catalogue | Many vendors, each with products and service areas |
| Simulated prices | Partner quotes, travel fees, or “from” prices |
| Browser-only rule evaluation | Server-side lookup so unpublished partner data is not shipped to the browser |
| No booking | Optional installation slot or lead form after a positive match |

A practical sequence:

1. Keep the product-page form, validation, empty/invalid/unavailable states, and accessibility pattern.
2. Replace theme blocks with a coverage API keyed by product or vendor, postal code, and service type.
3. Return only the matching partner options the shopper is allowed to see.
4. Keep checkout, payment, and order records in Shopify unless the marketplace platform owns those flows.
5. Label estimates until a partner confirms capacity.

## Rule precedence still matters

Marketplace coverage overlaps in the same way as the demo:

- A partner may cover all of Finland
- Another partner may cover Helsinki prefixes
- A third partner may exclude Åland or islands

The demo precedence remains a useful default:

1. Reject invalid or empty postal codes before lookup
2. Prefer the most specific geographic match
3. If several partners share that specificity, show them as peer options in a stable merchant-defined order
4. A more specific “unavailable” rule overrides a broader “available” rule

## What this repository does not claim

- No Webkul Multi Vendor Marketplace integration
- No live installer directory, booking calendar, or partner payout
- No Posti or Matkahuolto contract
- No persistence of shopper postal codes

The Next.js storefront remains the public headless demo. The Liquid theme remains a native Shopify demonstration of the same business question.
