import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const section = readFileSync(join(root, "sections/product-recommendations.liquid"), "utf8");
const template = JSON.parse(readFileSync(join(root, "templates/product.json"), "utf8"));

describe("product recommendations section", () => {
  it("is included on the product JSON template", () => {
    assert.equal(template.sections.recommendations.type, "product-recommendations");
    assert.equal(template.order.includes("recommendations"), true);
  });

  it("renders product cards from Shopify recommendation objects", () => {
    assert.match(section, /recommendations\.performed\?/);
    assert.match(section, /recommendations\.products/);
    assert.match(section, /render 'product-card'/);
  });

  it("includes an empty state when no products are available", () => {
    assert.match(section, /data-recommendations-empty/);
    assert.match(section, /empty_message/);
  });

  it("supports merchant-selected products and Shopify recommendation intents", () => {
    assert.match(section, /merchant_selected/);
    assert.match(section, /shopify_related/);
    assert.match(section, /shopify_complementary/);
    assert.match(section, /product_list/);
  });
});
