import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { describe, it } from "node:test";

const require = createRequire(import.meta.url);
const postcode = require("../assets/postcode-availability.js");

const demoRules = [
  {
    name: "Helsinki parcel locker",
    matchType: "prefix",
    prefix: "00",
    available: true,
    price: "5.90",
  },
  {
    name: "Helsinki installation",
    matchType: "prefix",
    prefix: "00",
    available: true,
    price: "49.00",
  },
  {
    name: "Helsinki centre installation",
    matchType: "prefix",
    prefix: "001",
    available: true,
    price: "39.00",
  },
  {
    name: "Åland installation",
    matchType: "prefix",
    prefix: "22",
    available: false,
    price: "",
  },
  {
    name: "Finland parcel locker",
    matchType: "range",
    rangeStart: "00000",
    rangeEnd: "99999",
    available: true,
    price: "5.90",
  },
  {
    name: "Finland installation",
    matchType: "range",
    rangeStart: "00000",
    rangeEnd: "99999",
    available: false,
    price: "",
  },
];

describe("Finnish postal code validation", () => {
  it("accepts a five-digit code and ignores surrounding spaces", () => {
    assert.equal(postcode.isFinnishPostalCode("00100"), true);
    assert.equal(postcode.normalisePostalCode(" 00100 "), "00100");
  });

  it("rejects invalid and empty values", () => {
    assert.equal(postcode.isFinnishPostalCode("0010"), false);
    assert.equal(postcode.isFinnishPostalCode("0010A"), false);
    assert.equal(postcode.isFinnishPostalCode(""), false);
  });
});

describe("postcode availability evaluation", () => {
  it("returns available services for a valid Helsinki postal code", () => {
    const result = postcode.evaluateAvailability("00200", demoRules);
    assert.equal(result.status, "available");
    assert.deepEqual(
      result.options.map((rule) => rule.name),
      ["Helsinki parcel locker", "Helsinki installation"],
    );
  });

  it("returns unavailable when the winning regional rule is unavailable", () => {
    const result = postcode.evaluateAvailability("22100", demoRules);
    assert.equal(result.status, "unavailable");
    assert.equal(result.options[0].name, "Åland installation");
  });

  it("rejects an invalid postal code", () => {
    const result = postcode.evaluateAvailability("0010", demoRules);
    assert.equal(result.status, "invalid");
  });

  it("rejects empty input", () => {
    const result = postcode.evaluateAvailability("   ", demoRules);
    assert.equal(result.status, "empty");
  });

  it("lets a longer overlapping prefix win over broader rules", () => {
    const result = postcode.evaluateAvailability("00100", demoRules);
    assert.equal(result.status, "available");
    assert.equal(result.winningSpecificity, 3);
    assert.deepEqual(
      result.options.map((rule) => rule.name),
      ["Helsinki centre installation"],
    );
  });

  it("reports missing configuration when no usable rules exist", () => {
    const result = postcode.evaluateAvailability("00100", []);
    assert.equal(result.status, "missing_config");
  });

  it("uses the nationwide range when no more specific prefix matches", () => {
    const result = postcode.evaluateAvailability("33100", demoRules);
    assert.equal(result.status, "available");
    assert.deepEqual(
      result.options.map((rule) => rule.name),
      ["Finland parcel locker", "Finland installation"],
    );
  });
});
