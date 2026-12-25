(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.PawPinePostcode = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  var FINNISH_POSTAL_CODE_PATTERN = /^[0-9]{5}$/;

  function normalisePostalCode(value) {
    return String(value == null ? "" : value)
      .replace(/\s+/g, "")
      .trim();
  }

  function isFinnishPostalCode(value) {
    return FINNISH_POSTAL_CODE_PATTERN.test(normalisePostalCode(value));
  }

  function digitsOnly(value) {
    return String(value == null ? "" : value).replace(/\s+/g, "");
  }

  function parseRangeBound(value) {
    var digits = digitsOnly(value);
    if (!FINNISH_POSTAL_CODE_PATTERN.test(digits)) {
      return null;
    }
    return Number(digits);
  }

  function isUsableRule(rule) {
    if (!rule || !String(rule.name || "").trim()) {
      return false;
    }
    if (rule.matchType === "range") {
      return parseRangeBound(rule.rangeStart) != null && parseRangeBound(rule.rangeEnd) != null;
    }
    return /^[0-9]{1,5}$/.test(digitsOnly(rule.prefix));
  }

  function matchesRule(postalCode, rule) {
    if (rule.matchType === "range") {
      var start = parseRangeBound(rule.rangeStart);
      var end = parseRangeBound(rule.rangeEnd);
      if (start == null || end == null) {
        return false;
      }
      var min = Math.min(start, end);
      var max = Math.max(start, end);
      var code = Number(postalCode);
      return code >= min && code <= max;
    }
    return postalCode.indexOf(digitsOnly(rule.prefix)) === 0;
  }

  /**
   * Specificity is deterministic:
   * - exact 5-digit prefix or a range of one code: 5
   * - prefix: prefix length (1-4)
   * - range: 4 if width <= 10, 3 if <= 100, 2 if <= 1000, otherwise 1
   */
  function specificity(rule) {
    if (rule.matchType === "range") {
      var start = parseRangeBound(rule.rangeStart);
      var end = parseRangeBound(rule.rangeEnd);
      if (start == null || end == null) {
        return 0;
      }
      var width = Math.abs(end - start) + 1;
      if (width === 1) {
        return 5;
      }
      if (width <= 10) {
        return 4;
      }
      if (width <= 100) {
        return 3;
      }
      if (width <= 1000) {
        return 2;
      }
      return 1;
    }
    return digitsOnly(rule.prefix).length;
  }

  function evaluateAvailability(input, rules) {
    var postalCode = normalisePostalCode(input);
    if (!postalCode) {
      return { status: "empty", postalCode: "", matches: [], options: [] };
    }
    if (!isFinnishPostalCode(postalCode)) {
      return { status: "invalid", postalCode: postalCode, matches: [], options: [] };
    }

    var usableRules = (rules || []).filter(isUsableRule);
    if (usableRules.length === 0) {
      return { status: "missing_config", postalCode: postalCode, matches: [], options: [] };
    }

    var matches = usableRules
      .map(function (rule, index) {
        return {
          rule: rule,
          index: index,
          specificity: specificity(rule),
        };
      })
      .filter(function (entry) {
        return matchesRule(postalCode, entry.rule);
      });

    if (matches.length === 0) {
      return { status: "unmatched", postalCode: postalCode, matches: [], options: [] };
    }

    var winningSpecificity = matches.reduce(function (max, entry) {
      return Math.max(max, entry.specificity);
    }, 0);

    var winners = matches
      .filter(function (entry) {
        return entry.specificity === winningSpecificity;
      })
      .sort(function (a, b) {
        return a.index - b.index;
      });

    var options = winners.map(function (entry) {
      return entry.rule;
    });
    var availableOptions = options.filter(function (rule) {
      return Boolean(rule.available);
    });

    if (availableOptions.length === 0) {
      return {
        status: "unavailable",
        postalCode: postalCode,
        matches: options,
        options: options,
        winningSpecificity: winningSpecificity,
      };
    }

    return {
      status: "available",
      postalCode: postalCode,
      matches: options,
      options: options,
      availableOptions: availableOptions,
      winningSpecificity: winningSpecificity,
    };
  }

  function readRules(container) {
    var script = container.querySelector("[data-postcode-rules]");
    if (!script) {
      return [];
    }
    try {
      var parsed = JSON.parse(script.textContent || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function setStatus(statusNode, message, isError) {
    statusNode.textContent = message || "";
    statusNode.classList.toggle("status--error", Boolean(isError));
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderOptions(listNode, result, labels) {
    listNode.innerHTML = "";
    if (!result.options.length) {
      listNode.hidden = true;
      return;
    }

    result.options.forEach(function (rule) {
      var item = document.createElement("li");
      item.className = rule.available ? "option-card" : "option-card option-card--unavailable";
      var price = String(rule.price || "").trim();
      var description = String(rule.description || "").trim();
      item.innerHTML =
        "<strong>" +
        escapeHtml(rule.name) +
        "</strong>" +
        "<p>" +
        escapeHtml(rule.available ? labels.available : labels.unavailable) +
        "</p>" +
        (price
          ? "<p>" + escapeHtml(labels.pricePrefix) + " " + escapeHtml(price) + "</p>"
          : "") +
        (description ? "<p class='muted'>" + escapeHtml(description) + "</p>" : "");
      listNode.appendChild(item);
    });
    listNode.hidden = false;
  }

  function messageFor(result, labels) {
    if (result.status === "empty") {
      return { text: labels.empty, error: true };
    }
    if (result.status === "invalid") {
      return { text: labels.invalid, error: true };
    }
    if (result.status === "missing_config") {
      return { text: labels.missingConfig, error: true };
    }
    if (result.status === "unmatched") {
      return { text: labels.unmatched, error: false };
    }
    if (result.status === "unavailable") {
      return { text: labels.unavailableRegion, error: false };
    }
    return { text: labels.availableRegion, error: false };
  }

  function bindSection(section) {
    if (!section || section.dataset.postcodeBound === "true") {
      return;
    }

    var form = section.querySelector("[data-postcode-form]");
    var input = section.querySelector("[data-postcode-input]");
    var statusNode = section.querySelector("[data-postcode-status]");
    var listNode = section.querySelector("[data-postcode-results]");
    if (!form || !input || !statusNode || !listNode) {
      return;
    }

    var labels = {
      empty: section.dataset.emptyMessage,
      invalid: section.dataset.invalidMessage,
      missingConfig: section.dataset.missingConfigMessage,
      unmatched: section.dataset.unmatchedMessage,
      unavailableRegion: section.dataset.unavailableMessage,
      availableRegion: section.dataset.availableMessage,
      available: section.dataset.optionAvailableLabel,
      unavailable: section.dataset.optionUnavailableLabel,
      pricePrefix: section.dataset.pricePrefix,
    };

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var result = evaluateAvailability(input.value, readRules(section));
      var message = messageFor(result, labels);
      input.setAttribute("aria-invalid", message.error ? "true" : "false");
      setStatus(statusNode, message.text, message.error);
      renderOptions(listNode, result, labels);
    });

    section.dataset.postcodeBound = "true";
  }

  function init(rootNode) {
    var scope = rootNode || document;
    scope.querySelectorAll("[data-postcode-availability]").forEach(bindSection);
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        init(document);
      });
    } else {
      init(document);
    }

    document.addEventListener("shopify:section:load", function (event) {
      init(event.target);
    });
  }

  return {
    normalisePostalCode: normalisePostalCode,
    isFinnishPostalCode: isFinnishPostalCode,
    isUsableRule: isUsableRule,
    matchesRule: matchesRule,
    specificity: specificity,
    evaluateAvailability: evaluateAvailability,
    init: init,
  };
});
