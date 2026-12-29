Captured from the demo production build (Playwright). English routes (`/en`) so labels stay stable in hiring screenshots.

```bash
bash scripts/capture-screenshots.sh
```

Cookie banner is dismissed. Cart and wishlist are seeded with Oakwood Chew Ring before capture.

|            | 375px                                    | 768px                                    | 1440px                                     |
| ---------- | ---------------------------------------- | ---------------------------------------- | ------------------------------------------ |
| Home       | [home-375.png](home-375.png)             | [home-768.png](home-768.png)             | [home-1440.png](home-1440.png)             |
| Collection | [collection-375.png](collection-375.png) | [collection-768.png](collection-768.png) | [collection-1440.png](collection-1440.png) |
| Product    | [product-375.png](product-375.png)       | [product-768.png](product-768.png)       | [product-1440.png](product-1440.png)       |
| Cart       | [cart-375.png](cart-375.png)             | [cart-768.png](cart-768.png)             | [cart-1440.png](cart-1440.png)             |
| Wishlist   | [wishlist-375.png](wishlist-375.png)     | [wishlist-768.png](wishlist-768.png)     | [wishlist-1440.png](wishlist-1440.png)     |
| Search     | [search-375.png](search-375.png)         | [search-768.png](search-768.png)         | [search-1440.png](search-1440.png)         |
| Cookies    | [cookies-375.png](cookies-375.png)       | [cookies-768.png](cookies-768.png)       | [cookies-1440.png](cookies-1440.png)       |
| Analytics  | [analytics-375.png](analytics-375.png)   | [analytics-768.png](analytics-768.png)   | [analytics-1440.png](analytics-1440.png)   |
| Case study | [case-study-375.png](case-study-375.png) | [case-study-768.png](case-study-768.png) | [case-study-1440.png](case-study-1440.png) |

Liquid theme demo, captured from the password-protected development store so the GitHub README can show that implementation without a login:

| | 375px | 1440px |
| --- | --- | --- |
| Liquid home | [liquid-home-375.png](liquid-home-375.png) | [liquid-home-1440.png](liquid-home-1440.png) |
| Liquid product | [liquid-product-375.png](liquid-product-375.png) | [liquid-product-1440.png](liquid-product-1440.png) |

```bash
node scripts/capture-liquid-screenshots.mjs
```
