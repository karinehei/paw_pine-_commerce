(function () {
  function showEmpty(section) {
    var empty = section.querySelector("[data-recommendations-empty]");
    var grid = section.querySelector("[data-recommendations-grid]");
    if (grid) {
      grid.hidden = true;
    }
    if (empty) {
      empty.hidden = false;
    }
  }

  function loadRecommendations(section) {
    if (!section || section.dataset.recommendationsBound === "true") {
      return;
    }

    var source = section.dataset.source;
    if (source !== "shopify_related" && source !== "shopify_complementary") {
      var merchantGrid = section.querySelector("[data-recommendations-grid]");
      if (merchantGrid && merchantGrid.children.length === 0) {
        showEmpty(section);
      }
      section.dataset.recommendationsBound = "true";
      return;
    }

    var url = section.dataset.url;
    if (!url) {
      showEmpty(section);
      section.dataset.recommendationsBound = "true";
      return;
    }

    fetch(url)
      .then(function (response) {
        if (!response.ok) {
          throw new Error("recommendations_unavailable");
        }
        return response.text();
      })
      .then(function (text) {
        var parsed = new DOMParser().parseFromString(text, "text/html");
        var next = parsed.querySelector("[data-product-recommendations]");
        if (!next) {
          showEmpty(section);
          return;
        }
        section.innerHTML = next.innerHTML;
        var grid = section.querySelector("[data-recommendations-grid]");
        if (!grid || grid.children.length === 0) {
          showEmpty(section);
        }
      })
      .catch(function () {
        showEmpty(section);
      });

    section.dataset.recommendationsBound = "true";
  }

  function init(rootNode) {
    var scope = rootNode || document;
    scope.querySelectorAll("[data-product-recommendations]").forEach(loadRecommendations);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      init(document);
    });
  } else {
    init(document);
  }

  document.addEventListener("shopify:section:load", function (event) {
    var section = event.target.querySelector("[data-product-recommendations]") || event.target;
    if (section && section.matches && section.matches("[data-product-recommendations]")) {
      section.dataset.recommendationsBound = "false";
    }
    init(event.target);
  });
})();
