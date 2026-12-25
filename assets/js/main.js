// Moyang Edge — nav, product filter, RFQ form
(function () {
  "use strict";

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Category filter on /products.html
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip[data-filter]"));
  var grid = document.getElementById("product-grid");
  if (chips.length && grid) {
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var f = chip.getAttribute("data-filter");
        chips.forEach(function (c) { c.classList.toggle("is-active", c === chip); });
        Array.prototype.forEach.call(grid.children, function (card) {
          var cat = card.getAttribute("data-cat");
          card.classList.toggle("is-hidden", !(f === "all" || cat === f));
        });
      });
    });
  }

  // RFQ form: prefill product, then open a pre-filled email
  var form = document.getElementById("rfq-form");
  if (!form) return;
  var select = form.querySelector('select[name="product"]');
  var params = new URLSearchParams(location.search);
  var want = params.get("product");
  if (want && select) {
    Array.prototype.forEach.call(select.options, function (o) {
      var oSlug = o.getAttribute("data-slug");
      if (oSlug === want || o.value === want) select.value = o.value;
    });
  }

  var note = document.getElementById("form-note");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var get = function (name) {
      var el = form.querySelector('[name="' + name + '"]');
      return el ? String(el.value || "").trim() : "";
    };
    var subject = "RFQ — " + (get("product") || "Catalogue enquiry") + (get("company") ? " — " + get("company") : "");
    var lines = [
      "Name: " + get("name"),
      "Company: " + get("company"),
      "Email: " + get("email"),
      "Country / market: " + get("country"),
      "Product / SKU: " + get("product"),
      "Quantity: " + get("qty"),
      "",
      "Message:",
      get("message"),
      "",
      "— Sent from moyangedge.com RFQ form"
    ];
    var mailto = "mailto:sales@moyangedge.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
    if (note) {
      note.hidden = false;
      note.textContent = "Opening your email app with the RFQ filled in… If nothing happens, write to sales@moyangedge.com.";
    }
    window.location.href = mailto;
  });
})();
