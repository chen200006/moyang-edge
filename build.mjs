// Moyang Edge static site generator
import fs from "node:fs";
import path from "node:path";
import { SITE, STATS, CATS, PRODUCTS, POSTS } from "./data.mjs";

const ROOT = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const catBySlug = Object.fromEntries(CATS.map(c => [c.slug, c]));
const prodBySlug = Object.fromEntries(PRODUCTS.map(p => [p.slug, p]));
const page = (p) => (p === "index.html" ? "" : p);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function layout({ path: p, title, desc, body, active = "", jsonld = [], noindex = false }) {
  const depth = (p.match(/\//g) || []).length;
  const r = "../".repeat(depth);
  const canonical = SITE.base + page(p);
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.base,
    email: SITE.email,
    description: SITE.tagline,
    address: { "@type": "PostalAddress", addressLocality: "Yangjiang", addressRegion: "Guangdong", addressCountry: "CN" },
    sameAs: [],
  };
  const ld = [org, ...jsonld].map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n  ");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  ${noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${canonical}">`}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${SITE.base}assets/img/hero.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${r}assets/img/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${r}assets/css/style.css">
  <!-- Search Console verification: add <meta name="google-site-verification" content="..."> here before go-live -->
  ${ld}
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap nav-wrap">
      <a class="brand" href="${r}index.html" aria-label="${SITE.name} home">
        <svg class="brand-mark" width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="6" fill="#1b1e22"/><path d="M7 26 17 6l4 7-3 13H7Z" fill="#c8873a"/><path d="M17 6l10 20h-9l3-13Z" fill="#f4efe4" opacity=".85"/></svg>
        <span class="brand-text">MOYANG <em>EDGE</em></span>
      </a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="nav" aria-label="Toggle menu"><span></span><span></span></button>
      <nav class="nav" id="nav" aria-label="Main">
        <a href="${r}products.html"${active === "products" ? ' class="is-active"' : ""}>Products</a>
        <a href="${r}oem-odm.html"${active === "oem" ? ' class="is-active"' : ""}>OEM / ODM</a>
        <a href="${r}quality.html"${active === "quality" ? ' class="is-active"' : ""}>Quality</a>
        <a href="${r}blog.html"${active === "blog" ? ' class="is-active"' : ""}>Journal</a>
        <a href="${r}about.html"${active === "about" ? ' class="is-active"' : ""}>About</a>
        <a class="btn btn-primary nav-cta" href="${r}contact.html">Request a quote</a>
      </nav>
    </div>
  </header>

  <main id="main">
${body}
  </main>

  <footer class="site-footer">
    <div class="wrap foot-grid">
      <div class="foot-brand">
        <p class="brand-foot">MOYANG <em>EDGE</em></p>
        <p>Sourcing partner for Yangjiang cutlery: kitchen knives, shears, outdoor tools and gadgets — made to your spec, documented for your market.</p>
        <p class="foot-loc">${SITE.location}</p>
      </div>
      <div>
        <p class="foot-h">Products</p>
        <ul class="foot-links">
          ${CATS.map(c => `<li><a href="${r}products/${c.slug}.html">${c.name}</a></li>`).join("\n          ")}
        </ul>
      </div>
      <div>
        <p class="foot-h">Company</p>
        <ul class="foot-links">
          <li><a href="${r}oem-odm.html">OEM / ODM</a></li>
          <li><a href="${r}quality.html">Quality &amp; QC</a></li>
          <li><a href="${r}certifications.html">Certifications</a></li>
          <li><a href="${r}about.html">About</a></li>
          <li><a href="${r}blog.html">Journal</a></li>
          <li><a href="${r}faq.html">FAQ</a></li>
        </ul>
      </div>
      <div>
        <p class="foot-h">Contact</p>
        <ul class="foot-links">
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
          <li><a href="${r}contact.html">Request a quote</a></li>
          <li><a href="${r}privacy.html">Privacy</a></li>
          <li><a href="${r}terms.html">Terms</a></li>
        </ul>
      </div>
    </div>
    <div class="wrap foot-bottom">
      <p>© ${SITE.year} ${SITE.name}. All product specifications are indicative and confirmed at quotation.</p>
      <p class="foot-note">Sample storefront — catalogue data and imagery are illustrative pending verified factory data.</p>
    </div>
  </footer>
  <script src="${r}assets/js/main.js" defer></script>
</body>
</html>`;
}

const productCard = (p, r) => {
  const cat = catBySlug[p.cat];
  return `<article class="product-card" data-cat="${p.cat}">
  <a class="product-media" href="${r}products/${p.slug}.html" aria-label="${esc(p.name)}">
    <img src="${r}assets/img/${p.img}" alt="${esc(p.name)}" loading="lazy" width="800" height="800">
  </a>
  <div class="product-body">
    <p class="eyebrow">${cat.name} · ${p.model}</p>
    <h3><a href="${r}products/${p.slug}.html">${esc(p.name)}</a></h3>
    <p class="product-blurb">${esc(p.blurb)}</p>
    <p class="product-meta"><span>${esc(p.price)}</span><span>MOQ ${esc(p.moq.replace(" / SKU", ""))}</span></p>
  </div>
</article>`;
};

const crumbs = (items) => {
  // items: [{t, href}] last has no href
  return `<nav class="crumbs wrap" aria-label="Breadcrumb">${items.map((it, i) =>
    i === items.length - 1
      ? `<span aria-current="page">${esc(it.t)}</span>`
      : `<a href="${it.href}">${esc(it.t)}</a><span class="sep">/</span>`
  ).join("")}</nav>`;
};

// ---------- INDEX ----------
const featured = ["santoku-knife-7", "kitchen-shears", "folding-pocket-knife", "knife-sharpener"].map(s => prodBySlug[s]);
const indexBody = `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">OEM / ODM · YANGJIANG, GUANGDONG</p>
      <h1>From China's knife capital <em>to your brand.</em></h1>
      <p class="lede">Kitchen knives, shears, outdoor blades and gadgets — sourced from the Yangjiang cutlery cluster, made to your specification and documented for your market.</p>
      <div class="btn-row">
        <a class="btn btn-primary btn-lg" href="contact.html">Request a quote</a>
        <a class="btn btn-ghost btn-lg" href="products.html">Explore products</a>
      </div>
      <ul class="hero-tags">
        <li>OEM logo &amp; packaging</li>
        <li>FDA / LFGB-ready materials</li>
        <li>Samples in 5–10 days</li>
      </ul>
    </div>
    <figure class="hero-media">
      <img src="assets/img/hero.jpg" alt="A forged chef's knife and steel kitchen shears on a dark slate surface" width="1000" height="1250">
    </figure>
  </div>
</section>

<section class="stats-band">
  <div class="wrap stats-grid">
    ${STATS.map(s => `<div class="stat"><p class="stat-n">${s.n}</p><p class="stat-l">${s.l}</p></div>`).join("\n    ")}
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <p class="eyebrow">Product range</p>
      <h2>Four categories, one supply chain.</h2>
      <p class="section-lede">A focused catalogue built around the Yangjiang cluster's core strengths — so you can launch a range without chasing a dozen suppliers.</p>
    </div>
    <div class="cat-grid">
      ${CATS.map(c => `<a class="cat-card" href="products/${c.slug}.html">
        <div class="cat-img"><img src="assets/img/${c.img}" alt="${esc(c.name)}" loading="lazy" width="800" height="800"></div>
        <div class="cat-body"><h3>${c.name}</h3><p>${esc(c.blurb)}</p><span class="text-link">Browse ${c.short.toLowerCase()} →</span></div>
      </a>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="section-head row">
      <div>
        <p class="eyebrow">Featured SKUs</p>
        <h2>Ready to quote.</h2>
      </div>
      <a class="text-link" href="products.html">See all 12 products →</a>
    </div>
    <div class="product-grid">
      ${featured.map(p => productCard(p, "")).join("\n      ")}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap split">
    <div>
      <p class="eyebrow">How we work</p>
      <h2>A clear path from brief to container.</h2>
      <p class="section-lede">Every order runs through the same four gates, with a written reply at each step.</p>
      <ol class="steps">
        <li><span class="step-n">01</span><div><h3>Inquiry &amp; spec</h3><p>Send the model, steel, handle, packaging and target price. We reply with FOB price, MOQ, lead time and available test reports.</p></div></li>
        <li><span class="step-n">02</span><div><h3>Sample &amp; approval</h3><p>Pre-production sample in 5–10 days with measurement record and photos. Sample fee credited against the bulk order.</p></div></li>
        <li><span class="step-n">03</span><div><h3>Production &amp; QC</h3><p>Batch schedule, in-line check at 50% and final AQL inspection before packing.</p></div></li>
        <li><span class="step-n">04</span><div><h3>Ship &amp; documents</h3><p>FOB Shenzhen / Guangzhou or EXW Yangjiang. Commercial invoice, packing list, B/L and test reports per shipment.</p></div></li>
      </ol>
    </div>
    <aside class="quote-panel">
      <p class="eyebrow">Request for quotation</p>
      <h3>Have a spec sheet?</h3>
      <p>Send it over — model, quantity and destination market. We reply within one business day.</p>
      <ul class="check-list">
        <li>FOB price per SKU</li>
        <li>MOQ and lead time</li>
        <li>Sample fee and timeline</li>
        <li>Certification / test report list</li>
      </ul>
      <a class="btn btn-primary btn-block" href="contact.html">Request a quote →</a>
    </aside>
  </div>
</section>

<section class="section section-dark">
  <div class="wrap">
    <div class="quote-block">
      <p class="eyebrow">The Yangjiang advantage</p>
      <h2>“75% of China's knives, 85% of its knife exports — all within one cluster.”</h2>
      <p>Steel coils, forging, heat treatment, handles, finishing and retail packing sit within a short drive of each other. That is the supply chain behind every Moyang Edge line item.</p>
      <a class="btn btn-light" href="about.html">Why Yangjiang →</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <p class="eyebrow">Compliance</p>
      <h2>Documentation that travels with the goods.</h2>
      <p class="section-lede">Food-contact and conformity documents are confirmed against your destination market before tooling starts.</p>
    </div>
    <div class="cert-row">
      <div class="cert"><strong>FDA</strong><span>US food-contact</span></div>
      <div class="cert"><strong>LFGB</strong><span>Germany / EU food-contact</span></div>
      <div class="cert"><strong>CE</strong><span>EU conformity marking</span></div>
      <div class="cert"><strong>RoHS</strong><span>Restricted substances</span></div>
    </div>
    <p class="fine">Certificates and test reports are issued per material and per order; ask for the list that applies to your SKU.</p>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="section-head row">
      <div>
        <p class="eyebrow">Journal</p>
        <h2>Notes from the cluster.</h2>
      </div>
      <a class="text-link" href="blog.html">All articles →</a>
    </div>
    <div class="post-grid">
      ${POSTS.map(p => `<a class="post-card" href="blog/${p.slug}.html">
        <p class="eyebrow">${p.date} · ${p.read}</p>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.excerpt)}</p>
        <span class="text-link">Read article →</span>
      </a>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="cta-band">
  <div class="wrap cta-inner">
    <div>
      <h2>Have a spec sheet or a target price?</h2>
      <p>Tell us the model, quantity and destination market. We will come back with a costed quote within one business day.</p>
    </div>
    <a class="btn btn-primary btn-lg" href="contact.html">Start an RFQ →</a>
  </div>
</section>`;

// ---------- PRODUCTS ----------
const productsBody = `
${crumbs([{ t: "Home", href: "index.html" }, { t: "Products" }])}
<section class="section first">
  <div class="wrap">
    <p class="eyebrow">Catalogue · 2026</p>
    <h1>Products</h1>
    <p class="lede narrow">Twelve SKUs across four categories, each ready for logo, packaging and spec customisation. Browse by category or scan the full range.</p>
    <div class="filter-row" role="tablist" aria-label="Filter by category">
      <button class="chip is-active" data-filter="all">All <span>12</span></button>
      ${CATS.map(c => `<button class="chip" data-filter="${c.slug}">${c.name} <span>${PRODUCTS.filter(p => p.cat === c.slug).length}</span></button>`).join("\n      ")}
    </div>
    <div class="product-grid" id="product-grid">
      ${PRODUCTS.map(p => productCard(p, "")).join("\n      ")}
    </div>
  </div>
</section>`;

// ---------- CATEGORY ----------
function categoryPage(c) {
  const items = PRODUCTS.filter(p => p.cat === c.slug);
  const p = `products/${c.slug}.html`;
  const body = `
${crumbs([{ t: "Home", href: "../index.html" }, { t: "Products", href: "../products.html" }, { t: c.name }])}
<section class="section first">
  <div class="wrap">
    <p class="eyebrow">Category · ${items.length} SKUs</p>
    <h1>${c.name}</h1>
    <p class="lede narrow">${esc(c.desc)}</p>
  </div>
</section>
<section class="section pt0">
  <div class="wrap">
    <div class="product-grid">
      ${items.map(x => productCard(x, "../")).join("\n      ")}
    </div>
    <div class="cross-band">
      <p><strong>Looking for another category?</strong></p>
      <div class="cross-links">${CATS.filter(x => x.slug !== c.slug).map(x => `<a class="btn btn-ghost" href="../products/${x.slug}.html">${x.name}</a>`).join("")}</div>
    </div>
  </div>
</section>
<section class="cta-band">
  <div class="wrap cta-inner">
    <div><h2>Need a spec sheet for these SKUs?</h2><p>We quote FOB price, MOQ, lead time and sample fee per model.</p></div>
    <a class="btn btn-primary btn-lg" href="../contact.html">Request a quote →</a>
  </div>
</section>`;
  return {
    path: p,
    html: layout({
      path: p, active: "products",
      title: `${c.name} — OEM / ODM | ${SITE.name}`,
      desc: `${c.name} from Yangjiang, China: ${c.blurb} Custom logo, packaging and certifications available.`,
      body,
      jsonld: [{
        "@context": "https://schema.org", "@type": "CollectionPage",
        name: c.name, description: c.desc, url: SITE.base + p,
        hasPart: items.map(x => ({ "@type": "Product", name: x.name, sku: x.model, url: SITE.base + `products/${x.slug}.html` })),
      }],
    }),
  };
}

// ---------- PRODUCT ----------
function productPage(p) {
  const c = catBySlug[p.cat];
  const rel = PRODUCTS.filter(x => x.cat === p.cat && x.slug !== p.slug);
  const path_ = `products/${p.slug}.html`;
  const body = `
${crumbs([{ t: "Home", href: "../index.html" }, { t: "Products", href: "../products.html" }, { t: c.name, href: `../products/${c.slug}.html` }, { t: p.name }])}
<section class="section first pb0">
  <div class="wrap">
    <div class="pd-grid">
      <figure class="pd-media"><img src="../assets/img/${p.img}" alt="${esc(p.name)}" width="1000" height="1000"></figure>
      <div class="pd-info">
        <p class="eyebrow">${c.name} · ${p.model}</p>
        <h1>${esc(p.name)}</h1>
        <p class="lede">${esc(p.blurb)}</p>
        <dl class="pd-facts">
          <div><dt>Reference price</dt><dd>${esc(p.price)}</dd></div>
          <div><dt>MOQ</dt><dd>${esc(p.moq)}</dd></div>
          <div><dt>Lead time</dt><dd>${esc(p.lead)}</dd></div>
        </dl>
        <div class="btn-row">
          <a class="btn btn-primary btn-lg" href="../contact.html?product=${p.slug}">Request a quote</a>
          <a class="btn btn-ghost btn-lg" href="../oem-odm.html">OEM options</a>
        </div>
        <p class="fine">Specifications are indicative — final spec, price and test requirements are confirmed at quotation.</p>
      </div>
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap pd-more">
    <div>
      <h2>Specification</h2>
      <table class="spec-table">
        <tbody>
        ${p.specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("\n        ")}
        </tbody>
      </table>
    </div>
    <div>
      <h2>Details</h2>
      <ul class="check-list">
        ${p.features.map(f => `<li>${esc(f)}</li>`).join("\n        ")}
      </ul>
      <div class="oem-note">
        <p class="eyebrow">Customisation</p>
        <p>${esc(p.oem)}</p>
      </div>
    </div>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <div class="section-head row">
      <div><p class="eyebrow">More in ${c.name}</p><h2>Related products</h2></div>
      <a class="text-link" href="../products/${c.slug}.html">All ${c.name.toLowerCase()} →</a>
    </div>
    <div class="product-grid cols3">
      ${rel.map(x => productCard(x, "../")).join("\n      ")}
    </div>
  </div>
</section>
<section class="cta-band">
  <div class="wrap cta-inner">
    <div><h2>Quote ${esc(p.name)}</h2><p>Send your quantity, logo artwork and destination market — we reply within one business day.</p></div>
    <a class="btn btn-primary btn-lg" href="../contact.html?product=${p.slug}">Request a quote →</a>
  </div>
</section>`;
  return {
    path: path_,
    html: layout({
      path: path_, active: "products",
      title: `${p.name} (${p.model}) — ${c.name} OEM | ${SITE.name}`,
      desc: `${p.name}: ${p.blurb} MOQ ${p.moq}. FOB pricing and OEM options on request.`,
      body,
      jsonld: [
        {
          "@context": "https://schema.org", "@type": "Product",
          name: p.name, sku: p.model, category: c.name, description: p.blurb,
          image: SITE.base + "assets/img/" + p.img,
          brand: { "@type": "Brand", name: "Moyang Edge" },
          url: SITE.base + path_,
          additionalProperty: p.specs.map(([k, v]) => ({ "@type": "PropertyValue", name: k, value: v })),
        },
        {
          "@context": "https://schema.org", "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.base },
            { "@type": "ListItem", position: 2, name: "Products", item: SITE.base + "products.html" },
            { "@type": "ListItem", position: 3, name: c.name, item: SITE.base + "products/" + c.slug + ".html" },
            { "@type": "ListItem", position: 4, name: p.name },
          ],
        },
      ],
    }),
  };
}

// ---------- SIMPLE PAGES ----------
const simplePages = [];

// OEM / ODM
simplePages.push({
  path: "oem-odm.html", active: "oem",
  title: "OEM / ODM — Custom logo, packaging & spec | Moyang Edge",
  desc: "Customise any Moyang Edge SKU: laser-etched logos, handle colours, blade finishes, gift boxes and private-label packaging. Sample in 5–10 days.",
  body: `
<div class="page-hero"><div class="wrap"><p class="eyebrow">OEM / ODM</p><h1>Your brand on a Yangjiang blade.</h1><p class="lede narrow">Start from a catalogue SKU or bring your own spec. We handle the sample, the tooling questions and the packaging artwork — in writing.</p></div></div>
<div class="wrap public-body">
  <section>
    <h2>What you can customise</h2>
    <div class="feature-grid">
      <div class="feature"><h3>Blade</h3><p>Laser etch, silk-screen or metal stamp. Depth, placement and artwork file formats confirmed at proof stage.</p></div>
      <div class="feature"><h3>Handle</h3><p>Colour matching (Pantone), material swaps (PP, pakkawood, G10, micarta) and rivet finish.</p></div>
      <div class="feature"><h3>Finish</h3><p>Satin, mirror polish, stonewash, black oxide or PVD coating for blades.</p></div>
      <div class="feature"><h3>Packaging</h3><p>Gift box, sleeve, blister card, retail-ready carton, barcode and FNSKU labels.</p></div>
      <div class="feature"><h3>Specs</h3><p>Steel grade, hardness range, blade length, thickness and edge geometry to your target price.</p></div>
      <div class="feature"><h3>Compliance</h3><p>FDA, LFGB, CE and RoHS testing arranged for the destination market before tooling.</p></div>
    </div>
  </section>
  <section>
    <h2>Sample &amp; production timeline</h2>
    <table class="spec-table">
      <tbody>
        <tr><th scope="row">Artwork approval</th><td>1–2 days</td></tr>
        <tr><th scope="row">Pre-production sample</th><td>5–10 working days (knives may take 7–10)</td></tr>
        <tr><th scope="row">Sample fee</th><td>Charged at order; credited back against bulk order</td></tr>
        <tr><th scope="row">Bulk production</th><td>20–35 days depending on forging and packaging</td></tr>
        <tr><th scope="row">Custom gift boxes</th><td>+7–10 days on top of production</td></tr>
        <tr><th scope="row">Trade term</th><td>FOB Shenzhen / Guangzhou; EXW Yangjiang on request</td></tr>
      </tbody>
    </table>
  </section>
  <section>
    <h2>What we need from you</h2>
    <ul class="check-list">
      <li>Model or SKU, or your own spec sheet</li>
      <li>Quantity per SKU and per colour</li>
      <li>Destination market (drives testing) and retail channel</li>
      <li>Logo artwork (AI / SVG / PDF) and any package dielines</li>
      <li>Target price and ship date</li>
    </ul>
    <p><a class="btn btn-primary" href="contact.html?product=oem">Start an OEM inquiry →</a></p>
  </section>
</div>`,
});

// Quality
simplePages.push({
  path: "quality.html", active: "quality",
  title: "Quality & QC — In-line and final inspection | Moyang Edge",
  desc: "How we control quality: material verification, in-line checks, AQL final inspection, and test reports for FDA / LFGB / CE / RoHS.",
  body: `
<div class="page-hero"><div class="wrap"><p class="eyebrow">Quality</p><h1>Checked before it is packed.</h1><p class="lede narrow">Every order follows the same inspection gates — and you get the photos and records to prove it.</p></div></div>
<div class="wrap public-body">
  <section>
    <h2>Four quality gates</h2>
    <ol class="steps">
      <li><span class="step-n">01</span><div><h3>Material &amp; spec check</h3><p>Steel grade and hardness (HRC) verified against the approved sample; measurement record for length and thickness.</p></div></li>
      <li><span class="step-n">02</span><div><h3>In-line check</h3><p>Spot checks at roughly 50% of production for edge, finish and handle fit.</p></div></li>
      <li><span class="step-n">03</span><div><h3>Final inspection (AQL)</h3><p>Random sampling to AQL 2.5 for major defects; packaging and labelling audited against your artwork.</p></div></li>
      <li><span class="step-n">04</span><div><h3>Shipment check</h3><p>Carton count, weight and marks checked against the packing list; photos before container loading.</p></div></li>
    </ol>
  </section>
  <section>
    <h2>What a quality report includes</h2>
    <ul class="check-list">
      <li>HRC and dimensional records for the sampled pieces</li>
      <li>Photo sheet of defects found and quarantine counts</li>
      <li>Packaging and trilingual label check</li>
      <li>Copy of test reports applicable to the SKU</li>
    </ul>
    <p class="fine">Need a third-party inspection (SGS, BV, Intertek)? We book it to your schedule and share the report.</p>
  </section>
</div>`,
});

// Certifications
simplePages.push({
  path: "certifications.html", active: "quality",
  title: "Certifications — FDA, LFGB, CE, RoHS | Moyang Edge",
  desc: "Food-contact and conformity documentation for US and EU markets: FDA, LFGB, CE and RoHS test reports issued per material and per order.",
  body: `
<div class="page-hero"><div class="wrap"><p class="eyebrow">Compliance</p><h1>Papers for the market you sell into.</h1><p class="lede narrow">Test requirements depend on the material, finish and destination. We confirm the list before tooling — no surprises at the port.</p></div></div>
<div class="wrap public-body">
  <section>
    <div class="cert-row big">
      <div class="cert"><strong>FDA</strong><span>US food-contact compliance testing</span></div>
      <div class="cert"><strong>LFGB</strong><span>Germany / EU food-contact testing</span></div>
      <div class="cert"><strong>CE</strong><span>EU conformity for applicable items</span></div>
      <div class="cert"><strong>RoHS</strong><span>Restricted hazardous substances</span></div>
    </div>
    <p class="fine">Reports are issued for the specific material and finish of your SKU. Availability is confirmed in the quotation.</p>
  </section>
  <section>
    <h2>Also available</h2>
    <ul class="check-list">
      <li>REACH SVHC declaration upon request</li>
      <li>Prop 65 statement for California-bound goods</li>
      <li>BSCI / Sedex audit reports from partner factories (ask for the relevant one)</li>
      <li>Food-grade material certificate from the steel or handle supplier</li>
    </ul>
  </section>
</div>`,
});

// About
simplePages.push({
  path: "about.html", active: "about",
  title: "About — A sourcing partner inside Yangjiang's cutlery cluster | Moyang Edge",
  desc: "Moyang Edge connects overseas buyers with Yangjiang's cutlery cluster: qualified factories, standardised product data, English content and documented quotes.",
  body: `
<div class="page-hero"><div class="wrap"><p class="eyebrow">About</p><h1>We sit inside the cluster, on your side of the table.</h1><p class="lede narrow">Moyang Edge is a Yangjiang-based sourcing and brand-development partner for cutlery ranges.</p></div></div>
<div class="wrap public-body">
  <section>
    <h2>The idea</h2>
    <p>Yangjiang makes about 75% of China's knives and accounts for roughly 85% of Chinese knife exports. Yet most factories here still sell on price as anonymous OEMs, and many overseas buyers find the cluster hard to navigate: specs are informal, quotes are not comparable, and product data arrives in a dozen formats.</p>
    <p>Moyang Edge closes that gap. We work with qualified kitchen-knife, shear and outdoor-tool factories in the cluster, standardise each product into a single data sheet, write English product content, and quote in a format buyers can compare.</p>
  </section>
  <section>
    <h2>What we bring to a programme</h2>
    <div class="feature-grid">
      <div class="feature"><h3>Factory access</h3><p>Partner factories for kitchen knives, shears and outdoor tools — vetted on tooling, finishing and export packing.</p></div>
      <div class="feature"><h3>Product data</h3><p>One structured table per SKU: steel, hardness, dimensions, weight, packaging, MOQ and lead time.</p></div>
      <div class="feature"><h3>Content &amp; SEO</h3><p>English product pages and buying guides that help importers find and specify the right model.</p></div>
      <div class="feature"><h3>Documentation</h3><p>Spec sheets, sample records, inspection photos and test-report lists for the destination market.</p></div>
    </div>
  </section>
  <section>
    <h2>How to start</h2>
    <p>Send a model or a target price. We will return a costed quote with MOQ, lead time and the test reports available for that SKU.</p>
    <p><a class="btn btn-primary" href="contact.html">Request a quote →</a></p>
  </section>
</div>`,
});

// FAQ
const FAQS = [
  ["What is your MOQ?", "500 pieces per SKU for kitchen knives and shears, 300 for outdoor knives, 1,000–2,000 for small gadgets. Lower MOQs may be possible for stock colours and standard packaging."],
  ["Can I get a sample first?", "Yes. Pre-production samples take 5–10 working days after artwork approval. Sample fees are credited back against the bulk order."],
  ["How long is production?", "Bulk production is typically 20–35 days depending on forging and packaging; custom gift boxes add 7–10 days."],
  ["Which certifications can you provide?", "FDA and LFGB food-contact testing, CE where applicable, and RoHS. Reports are per material and per order — tell us your destination market."],
  ["Can you put our logo on the product and packaging?", "Yes. Blade etching or silk-screen, handle colour, gift box artwork, blister cards, labels and barcodes are all customisable."],
  ["Do you ship to Amazon FBA?", "We can pack to your FBA requirements — FNSKU labels, carton labels and box dimensions — and ship to the freight forwarder you nominate."],
  ["What are the trade terms?", "FOB Shenzhen / Guangzhou or EXW Yangjiang. Payment terms are normally 30% deposit with the order and 70% against a copy of the bill of lading."],
];
const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};
simplePages.push({
  path: "faq.html", active: "",
  title: "FAQ — MOQ, samples, lead times, certifications | Moyang Edge",
  desc: "Answers to the questions buyers ask first: MOQ, sampling, production time, certifications, logo and packaging, FBA and payment terms.",
  jsonld: [faqLd],
  body: `
<div class="page-hero"><div class="wrap"><p class="eyebrow">FAQ</p><h1>Before you send an RFQ.</h1><p class="lede narrow">The short answers to the questions that come up in every first call.</p></div></div>
<div class="wrap public-body narrow-body">
  ${FAQS.map(([q, a], i) => `<details class="faq-item"${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n  ")}
  <p class="fine">Not covered here? <a href="contact.html">Ask us directly</a>.</p>
</div>`,
});

// Contact
const prodOpts = [
  `<option value="">Not sure yet — recommend an SKU</option>`,
  ...CATS.map(c => `<optgroup label="${c.name}">${PRODUCTS.filter(p => p.cat === c.slug).map(p => `<option value="${p.model}">${esc(p.name)} (${p.model})</option>`).join("")}</optgroup>`),
  `<option value="OEM / custom spec">OEM / custom spec</option>`,
].join("");
simplePages.push({
  path: "contact.html", active: "",
  title: "Contact — Request a quote | Moyang Edge",
  desc: "Send an RFQ for kitchen knives, shears, outdoor knives or gadgets from Yangjiang. Reply within one business day with price, MOQ and lead time.",
  body: `
<div class="page-hero"><div class="wrap"><p class="eyebrow">Contact</p><h1>Request a quote.</h1><p class="lede narrow">Tell us the SKU, quantity and destination market. We reply within one business day with FOB price, MOQ, lead time and available test reports.</p></div></div>
<div class="wrap public-body contact-grid">
  <form id="rfq-form" class="rfq" novalidate>
    <div class="field-row">
      <label class="field"><span>Name *</span><input name="name" required autocomplete="name" placeholder="Your name"></label>
      <label class="field"><span>Company</span><input name="company" autocomplete="organization" placeholder="Company (optional)"></label>
    </div>
    <div class="field-row">
      <label class="field"><span>Work email *</span><input name="email" type="email" required autocomplete="email" placeholder="you@company.com"></label>
      <label class="field"><span>Country / market</span><input name="country" autocomplete="country-name" placeholder="e.g. United States"></label>
    </div>
    <div class="field-row">
      <label class="field"><span>Product / SKU</span><select name="product"><option value="">Not sure yet — recommend an SKU</option>${CATS.map(c => `<optgroup label="${c.name}">${PRODUCTS.filter(p => p.cat === c.slug).map(p => `<option value="${p.model}" data-slug="${p.slug}">${esc(p.name)} (${p.model})</option>`).join("")}</optgroup>`).join("")}<option value="OEM / custom spec">OEM / custom spec</option></select></label>
      <label class="field"><span>Quantity</span><input name="qty" placeholder="e.g. 500 pcs"></label>
    </div>
    <label class="field"><span>Message *</span><textarea name="message" rows="5" required placeholder="Spec, logo/packaging needs, destination port, target price…"></textarea></label>
    <button class="btn btn-primary btn-lg btn-block" type="submit">Send RFQ →</button>
    <p class="fine">This form opens your email client addressed to ${SITE.email}. Prefer email? Write to <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
    <p class="form-note" id="form-note" role="status" hidden></p>
  </form>
  <aside class="contact-side">
    <div class="side-card">
      <p class="eyebrow">Direct</p>
      <p><a href="mailto:${SITE.email}">${SITE.email}</a></p>
      <p>We reply within one business day (Mon–Sat, GMT+8).</p>
    </div>
    <div class="side-card">
      <p class="eyebrow">Location</p>
      <p>${SITE.location}</p>
      <p>Factories within a 30-minute drive of the office.</p>
    </div>
    <div class="side-card">
      <p class="eyebrow">What to include</p>
      <ul class="check-list">
        <li>SKU or spec sheet</li>
        <li>Quantity per SKU / colour</li>
        <li>Destination market</li>
        <li>Logo artwork (AI / SVG / PDF)</li>
      </ul>
    </div>
  </aside>
</div>`,
});

// Privacy
simplePages.push({
  path: "privacy.html", active: "",
  title: "Privacy Policy | Moyang Edge", desc: "How Moyang Edge handles information you send through this website.",
  body: `<div class="page-hero"><div class="wrap"><p class="eyebrow">Legal</p><h1>Privacy Policy</h1></div></div><div class="wrap public-body narrow-body"><p>Last updated: December 2026.</p>
  <p>This website does not set tracking cookies. If you contact us by email or through the RFQ form, we use the details you provide (name, company, email, country, product interest, message) solely to respond to your enquiry and manage a potential order.</p>
  <p>We do not sell or share your information with third parties except as required to fulfil an order you place (for example, sharing a delivery address with a freight forwarder).</p>
  <p>Email correspondence is stored in our business mailbox. You may ask us to delete your enquiry data by writing to ${SITE.email}.</p></div>`,
});

// Terms
simplePages.push({
  path: "terms.html", active: "",
  title: "Terms of Use | Moyang Edge", desc: "Terms for using the Moyang Edge website and requesting quotations.",
  body: `<div class="page-hero"><div class="wrap"><p class="eyebrow">Legal</p><h1>Terms of Use</h1></div></div><div class="wrap public-body narrow-body"><p>Last updated: December 2026.</p>
  <p>Product descriptions, specifications, reference prices and imagery on this site are indicative and provided for evaluation. Final specifications, pricing, lead times and compliance requirements are set out in the written quotation and order confirmation.</p>
  <p>Reference prices are FOB and exclude freight, insurance, duties and taxes. Sample fees, MOQ and payment terms are stated in the quotation.</p>
  <p>All trademarks and brand names remain the property of their respective owners. Content on this site may not be copied for commercial use without permission.</p></div>`,
});

// 404
simplePages.push({
  path: "404.html", active: "", noindex: true,
  title: "Page not found | Moyang Edge", desc: "The page you were looking for does not exist.",
  body: `<div class="page-hero"><div class="wrap"><p class="eyebrow">404</p><h1>That page isn't here.</h1><p class="lede narrow">The link may be old, or the page moved.</p><p><a class="btn btn-primary" href="index.html">Back to home →</a></p></div></div>`,
});

// ---------- BLOG ----------
function blogIndex() {
  return {
    path: "blog.html",
    html: layout({
      path: "blog.html", active: "blog",
      title: "Journal — Sourcing notes from Yangjiang | Moyang Edge",
      desc: "Buying guides and sourcing notes for kitchen knives and cutlery from Yangjiang: steel grades, MOQ, sampling and lead times.",
      body: `
<div class="page-hero"><div class="wrap"><p class="eyebrow">Journal</p><h1>Notes from the cluster.</h1><p class="lede narrow">Practical sourcing guides for buyers building a cutlery range in Yangjiang.</p></div></div>
<div class="wrap public-body">
  <div class="post-grid cols3">
    ${POSTS.map(p => `<a class="post-card" href="blog/${p.slug}.html">
      <p class="eyebrow">${p.date} · ${p.read}</p>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.excerpt)}</p>
      <span class="text-link">Read article →</span>
    </a>`).join("\n      ")}
  </div>
</div>`,
    }),
  };
}

function blogPost(p) {
  const path_ = `blog/${p.slug}.html`;
  const ld = {
    "@context": "https://schema.org", "@type": "Article",
    headline: p.title, datePublished: p.date,
    author: { "@type": "Organization", name: "Moyang Edge" },
    publisher: { "@type": "Organization", name: "Moyang Edge" },
    mainEntityOfPage: SITE.base + path_,
    description: p.excerpt,
  };
  return {
    path: path_,
    html: layout({
      path: path_, active: "blog",
      title: `${p.title} | ${SITE.name}`,
      desc: p.excerpt,
      body: `
${crumbs([{ t: "Home", href: "../index.html" }, { t: "Journal", href: "../blog.html" }, { t: p.title }])}
<article class="wrap article">
  <p class="eyebrow">${p.date} · ${p.read} read</p>
  <h1>${esc(p.title)}</h1>
  <p class="lede">${esc(p.excerpt)}</p>
  ${p.body}
  <hr>
  <p class="fine">Have a sourcing question this article didn't cover? <a href="../contact.html">Send it to us</a> — we answer in one business day.</p>
  <p><a class="btn btn-ghost" href="../blog.html">← All articles</a></p>
</article>`,
      jsonld: [ld],
    }),
  };
}

// ---------- SITEMAP ----------
const allPaths = [
  "index.html", "products.html", ...CATS.map(c => `products/${c.slug}.html`),
  ...PRODUCTS.map(p => `products/${p.slug}.html`),
  "oem-odm.html", "quality.html", "certifications.html", "about.html", "contact.html",
  "faq.html", "blog.html", ...POSTS.map(p => `blog/${p.slug}.html`), "privacy.html", "terms.html",
];

const out = [];
out.push({ path: "index.html", html: layout({
  path: "index.html",
  title: "Moyang Edge — Yangjiang OEM/ODM Kitchen Knives, Shears & Outdoor Tools",
  desc: "Yangjiang-sourced kitchen knives, professional shears, outdoor knives and gadgets for global brands. OEM logo, packaging, FDA/LFGB-ready materials, quote in one business day.",
  body: indexBody,
  jsonld: [{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.base }],
}) });
out.push({ path: "products.html", html: layout({
  path: "products.html", active: "products",
  title: "Products — Kitchen Knives, Shears, Outdoor Knives & Gadgets | Moyang Edge",
  desc: "The full Moyang Edge catalogue: 12 OEM/ODM SKUs across kitchen knives, professional shears, outdoor knives and kitchen gadgets.",
  body: productsBody,
  jsonld: [{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Products", url: SITE.base + "products.html" }],
}) });
for (const c of CATS) out.push(categoryPage(c));
for (const p of PRODUCTS) out.push(productPage(p));
for (const s of simplePages) out.push({ path: s.path, html: layout({ path: s.path, active: s.active, title: s.title, desc: s.desc, body: s.body, jsonld: s.jsonld || [], noindex: !!s.noindex }) });
out.push(blogIndex());
for (const p of POSTS) out.push(blogPost(p));

for (const { path: p, html } of out) {
  const f = path.join(ROOT, p);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html, "utf8");
}

const urls = allPaths.map(p => `  <url><loc>${SITE.base + page(p)}</loc><changefreq>monthly</changefreq><priority>${p === "index.html" ? "1.0" : p.startsWith("products/") && p.endsWith(".html") ? "0.8" : "0.6"}</priority></url>`).join("\n");
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.base}sitemap.xml\n`);

console.log("built", out.length, "pages; sitemap urls", allPaths.length);
