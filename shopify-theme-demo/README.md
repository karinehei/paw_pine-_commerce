# Paw & Pine Liquid theme demo

Independent Shopify Online Store 2.0 companion theme for the Paw & Pine Commerce portfolio. It does not replace the Next.js storefront.

## Preview with Shopify CLI

Use a **development theme** only. Do not publish this theme, overwrite a live theme, or change store settings unless you explicitly intend to.

From the repository root:

```bash
cd shopify-theme-demo
npx --yes @shopify/cli theme dev --store paw-pine-commerce-dev.myshopify.com
```

Shopify CLI will prompt for store login if needed. Open the preview URL it prints, then open any product page.

Development stores keep Online Store password protection. Use the password from **Online Store → Preferences**. Do not commit that password.

To run Theme Check:

```bash
npm run theme:check
```

To run the postal-code rule tests:

```bash
npm run theme:test
```

## What this theme demonstrates

- Product page with native Liquid product objects, media, price, and `{% form 'product' %}`
- Merchant-configurable postal-code availability rules
- Shopify related / complementary recommendations, plus merchant-selected products
- JSON templates, section schema, snippets, locales, and vanilla JavaScript

Delivery prices and regional availability in the postcode section are **demonstration data**.

`tests/preview-fixture.html` exercises the postal-code script without a Shopify session. It is not a substitute for `theme dev`.
