# Paw & Pine Liquid theme demo

Independent Shopify Online Store 2.0 companion theme for the Paw & Pine Commerce portfolio. It does not replace the Next.js storefront.

## Two portfolio versions

- Headless shop: [https://paw-pine-commerce.vercel.app/fi](https://paw-pine-commerce.vercel.app/fi)
- Liquid theme store: [https://paw-pine-commerce-dev.myshopify.com/](https://paw-pine-commerce-dev.myshopify.com/)

The Shopify store is password protected. Use the storefront password from **Online Store → Preferences**. Do not commit that password.

GitHub README screenshots of this theme: [liquid-home-1440](../docs/screenshots/liquid-home-1440.png) · [liquid-product-1440](../docs/screenshots/liquid-product-1440.png).

If this theme is still a draft named **shopify-theme-demo**, preview it from **Online Store → Themes**. Publishing it changes only the Shopify storefront.

## Preview with Shopify CLI

Use a development theme or unpublished draft unless you explicitly want this theme live on the Shopify store. Publishing does not replace the Vercel shop.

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
