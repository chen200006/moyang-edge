// Moyang Edge — sample B2B catalogue data.
// NOTE: figures and specs are illustrative sample data for layout & demo.
export const SITE = {
  name: "Moyang Edge",
  short: "MOYANG EDGE",
  tagline: "Yangjiang OEM / ODM cutlery & tools for global brands",
  base: "https://chen200006.github.io/moyang-edge/",
  email: "sales@moyangedge.com",
  location: "Yangdong District, Yangjiang, Guangdong, China",
  year: 2026,
};

export const STATS = [
  { n: "¥55B+", l: "Yangjiang cutlery cluster output" },
  { n: "75%", l: "of China's knife production" },
  { n: "85%", l: "of China's knife exports" },
  { n: "130+", l: "export markets reached" },
];

export const CATS = [
  {
    slug: "kitchen-knives",
    name: "Kitchen Knives",
    short: "Knives",
    img: "cat-kitchen.jpg",
    blurb: "Santoku, chef's and bread knives in German and high-carbon stainless steels.",
    desc: "The core of any kitchen range: a full-tang santoku for daily prep, an 8-inch chef's knife in German 1.4116 steel, and a serrated bread knife for crusts and bagels. All three share the same handle architecture so you can build a set around a single tooling.",
  },
  {
    slug: "shears",
    name: "Professional Shears",
    short: "Shears",
    img: "cat-shears.jpg",
    blurb: "Kitchen, tailor and poultry shears — forged, hardened and tested for clean cuts.",
    desc: "Hot-drop forged shears for the kitchen drawer, the cutting table and the poultry line. Built around a screwed pivot that can be re-tensioned, with handles in PP or lacquered steel.",
  },
  {
    slug: "outdoor-knives",
    name: "Outdoor Knives",
    short: "Outdoor",
    img: "cat-outdoor.jpg",
    blurb: "Fixed-blade, folding and hatchet profiles in 7Cr/8Cr stainless and 1045 carbon steel.",
    desc: "A compact three-model outdoor range: a full-tang fixed blade for camp and bushcraft, a liner-lock folder for everyday carry, and an 11-inch hatchet for splitting and chopping.",
  },
  {
    slug: "kitchen-gadgets",
    name: "Kitchen Gadgets",
    short: "Gadgets",
    img: "cat-gadgets.jpg",
    blurb: "High-volume add-ons: sharpeners, peelers and cutters to lift average order value.",
    desc: "Small-ticket items that fill container space and lift order value: a three-stage sharpener, a stainless Y-peeler and a pizza cutter. All are stocked in volume-friendly packaging options.",
  },
];

export const PRODUCTS = [
  {
    slug: "santoku-knife-7",
    name: "7″ Santoku Knife",
    cat: "kitchen-knives",
    model: "ME-K01",
    img: "p-santoku.jpg",
    blurb: "A three-purpose everyday blade — slicing, dicing and mincing — with a hollow-ground edge that releases food cleanly.",
    price: "FOB USD 4.20 – 6.80 / pc",
    moq: "500 pcs / SKU",
    lead: "Sample 7–10 days · Bulk 30–35 days",
    specs: [
      ["Material", "67-layer Damascus-style cladding, VG10 core"],
      ["Hardness", "60 ± 1 HRC"],
      ["Blade", "180 mm (7″) × 2.2 mm"],
      ["Handle", "Pakkawood, full tang, 3 rivets"],
      ["Edge", "Hollow-ground (granton)"],
      ["Packaging", "Gift box / custom sleeve / PVC-free"],
    ],
    features: [
      "67-layer pattern-welded cladding with a VG10 cutting core",
      "Full-tang pakkawood handle for balance and stability",
      "Hollow-ground edge reduces sticking on wet ingredients",
      "Blade logo laser-etch or silk-screen available (OEM)",
    ],
    oem: "Blade etching, handle colour, bolster finish and gift-box artwork can all be customised. Sample lead time 7–10 days.",
  },
  {
    slug: "chef-knife-8",
    name: "8″ Chef's Knife",
    cat: "kitchen-knives",
    model: "ME-K02",
    img: "p-chef.jpg",
    blurb: "The workhorse of every kitchen — a forged German-steel blade with a soft-grip handle built for long prep shifts.",
    price: "FOB USD 2.90 – 4.60 / pc",
    moq: "500 pcs / SKU",
    lead: "Sample 7–10 days · Bulk 25–35 days",
    specs: [
      ["Material", "German 1.4116 stainless steel"],
      ["Hardness", "56 ± 1 HRC"],
      ["Blade", "200 mm (8″) × 2.5 mm"],
      ["Handle", "Ergonomic PP with soft-grip insert"],
      ["Finish", "Satin polish"],
      ["Packaging", "Gift box / blister / custom"],
    ],
    features: [
      "Forged 1.4116 blade steel with a satin finish",
      "Curved belly for rocking herbs and fine dice",
      "Soft-grip handle reduces fatigue during long shifts",
      "Handle colour, logo and packaging to your brief",
    ],
    oem: "Custom handle colour, steel spec and packaging tooling available. MOQ 500 pcs per SKU.",
  },
  {
    slug: "bread-knife-8",
    name: "8″ Bread & Bagel Knife",
    cat: "kitchen-knives",
    model: "ME-K03",
    img: "p-bread.jpg",
    blurb: "A long serrated blade with a clean scallop pattern for crusty loaves, bagels and soft fruit.",
    price: "FOB USD 2.60 – 3.90 / pc",
    moq: "500 pcs / SKU",
    lead: "Sample 7–10 days · Bulk 25–35 days",
    specs: [
      ["Material", "5Cr15MoV stainless steel"],
      ["Hardness", "56 ± 1 HRC"],
      ["Blade", "200 mm (8″) × 1.8 mm"],
      ["Edge", "Serrated, wave tooth"],
      ["Handle", "Pakkawood, triple rivet"],
      ["Packaging", "Gift box / sleeve / custom"],
    ],
    features: [
      "Long serrated edge slices crusty bread without crushing the crumb",
      "5Cr15MoV blade takes a sharp tooth and resists staining",
      "Warm pakkawood handle with riveted construction",
      "Blade length, tooth pattern and handle colour customisable",
    ],
    oem: "Tooth pattern and blade length tooling available at MOQ 500 pcs.",
  },
  {
    slug: "kitchen-shears",
    name: "8.5″ Multi-Purpose Kitchen Shears",
    cat: "shears",
    model: "ME-S01",
    img: "p-kitchen-shears.jpg",
    blurb: "A kitchen workhorse with a built-in bottle opener and nutcracker — cuts herbs, poultry and packaging in one motion.",
    price: "FOB USD 1.40 – 2.40 / pc",
    moq: "1,000 pcs / SKU",
    lead: "Sample 5–7 days · Bulk 25–30 days",
    specs: [
      ["Material", "3Cr13 stainless steel"],
      ["Hardness", "52 ± 1 HRC"],
      ["Length", "220 mm (8.5″)"],
      ["Handle", "PP, built-in bottle opener & nutcracker"],
      ["Blade", "Micro-serrated, 3.0 mm"],
      ["Packaging", "Blister card / gift box"],
    ],
    features: [
      "Micro-serrated blades grip slippery leaves and poultry skin",
      "Built-in bottle opener and nutcracker on the handle",
      "Higher ergonomic loop handle for larger hands",
      "Logo on handle, card and packaging available",
    ],
    oem: "Handle colour, blade coating and retail card design customisable at MOQ 1,000 pcs.",
  },
  {
    slug: "tailor-shears-9",
    name: "9″ Tailor's Shears",
    cat: "shears",
    model: "ME-S02",
    img: "p-tailor-shears.jpg",
    blurb: "Long, heavy blades with a secure pivot for clean cuts through fabric, leather and upholstery.",
    price: "FOB USD 1.80 – 3.20 / pc",
    moq: "600 pcs / SKU",
    lead: "Sample 5–7 days · Bulk 25–30 days",
    specs: [
      ["Material", "4Cr13MoV stainless steel"],
      ["Hardness", "56 ± 1 HRC"],
      ["Length", "230 mm (9″)"],
      ["Handle", "Black lacquered steel, enamel finish"],
      ["Weight", "240 g"],
      ["Packaging", "Sleeve / hung card / custom"],
    ],
    features: [
      "Hot-drop forged blades for edge retention on dense fabric",
      "Re-tensionable screw pivot, adjustable by the tailor",
      "Black enamel handle with classic silhouette",
      "Blade engraving and handle colour on request",
    ],
    oem: "Custom engraving, plating and handle colour at MOQ 600 pcs.",
  },
  {
    slug: "poultry-shears",
    name: "9.5″ Poultry Shears",
    cat: "shears",
    model: "ME-S03",
    img: "p-poultry-shears.jpg",
    blurb: "Spring-assisted shears for spatchcocking and quartering, with a notch for bone and a lock for storage.",
    price: "FOB USD 2.20 – 3.60 / pc",
    moq: "500 pcs / SKU",
    lead: "Sample 5–7 days · Bulk 25–30 days",
    specs: [
      ["Material", "3Cr14 stainless steel"],
      ["Hardness", "54 ± 1 HRC"],
      ["Length", "240 mm (9.5″)"],
      ["Handle", "PP grip, spring-loaded, safety lock"],
      ["Feature", "Bone notch + 2-section blade"],
      ["Packaging", "Blister card / gift box"],
    ],
    features: [
      "Spring return reduces hand fatigue during extended use",
      "Notched blade holds bone for steady cuts",
      "Safety lock keeps the shears closed in the drawer",
      "Thumb rest and multiple grip zones",
    ],
    oem: "Blade finish, handle colour and packaging customisable.",
  },
  {
    slug: "fixed-blade-camping-knife",
    name: "4.5″ Fixed-Blade Camping Knife",
    cat: "outdoor-knives",
    model: "ME-O01",
    img: "p-camping-knife.jpg",
    blurb: "A full-tang camp knife with a drop-point blade, G10 scales and a moulded sheath for belt carry.",
    price: "FOB USD 4.80 – 8.50 / pc",
    moq: "300 pcs / SKU",
    lead: "Sample 7–10 days · Bulk 30–35 days",
    specs: [
      ["Material", "7Cr17MoV stainless steel"],
      ["Hardness", "57 ± 1 HRC"],
      ["Blade", "115 mm (4.5″) × 3.5 mm, drop point"],
      ["Handle", "G10 or micarta, full tang"],
      ["Sheath", "Moulded PP with belt loop included"],
      ["Packaging", "Gift box / polybag"],
    ],
    features: [
      "Full-tang construction for batoning and utility work",
      "Drop-point profile with a sharpened 90° spine option",
      "G10 scales in black, olive and tan",
      "Moulded sheath included; custom lanyard and box available",
    ],
    oem: "Blade coating (stonewash / black PVD), scale colour and sheath colour at MOQ 300 pcs.",
  },
  {
    slug: "folding-pocket-knife",
    name: "3.5″ Folding Pocket Knife",
    cat: "outdoor-knives",
    model: "ME-O02",
    img: "p-folding-knife.jpg",
    blurb: "A compact liner-lock folder for everyday carry — one-hand thumb stud, pocket clip and a grippy G10 handle.",
    price: "FOB USD 3.50 – 6.00 / pc",
    moq: "300 pcs / SKU",
    lead: "Sample 7–10 days · Bulk 30–35 days",
    specs: [
      ["Material", "8Cr14MoV stainless steel"],
      ["Hardness", "58 ± 1 HRC"],
      ["Blade", "90 mm (3.5″) × 2.8 mm"],
      ["Lock", "Liner lock, ceramic detent option"],
      ["Handle", "G10 with steel liners, pocket clip"],
      ["Packaging", "Gift box / display box"],
    ],
    features: [
      "One-hand thumb stud opening on a smooth washer pivot",
      "Liner lock with a steel interface for solid lock-up",
      "Pocket clip reversible left / right on request",
      "Logo engraved on blade or clip",
    ],
    oem: "Blade finish, handle colour and clip printing customisable at MOQ 300 pcs.",
  },
  {
    slug: "outdoor-hatchet",
    name: "11″ Outdoor Hatchet",
    cat: "outdoor-knives",
    model: "ME-O03",
    img: "p-hatchet.jpg",
    blurb: "A compact hatchet for splitting kindling and camp chores, with a forged head and fibreglass-reinforced handle.",
    price: "FOB USD 5.50 – 9.00 / pc",
    moq: "300 pcs / SKU",
    lead: "Sample 7–10 days · Bulk 30–35 days",
    specs: [
      ["Material", "1045 carbon steel head"],
      ["Hardness", "56 ± 1 HRC (edge)"],
      ["Length", "280 mm (11″)"],
      ["Head", "Forged, 600 g, polished edge"],
      ["Handle", "Fibreglass-reinforced nylon, rubber grip"],
      ["Packaging", "Head sleeve / gift box"],
    ],
    features: [
      "Forged 1045 head with a polished cutting edge",
      "Fibreglass-reinforced handle with over-moulded grip",
      "Balanced for one-hand use around the fire pit",
      "Head and handle colour combinations to your brief",
    ],
    oem: "Head finish (polished / black oxide) and handle colour at MOQ 300 pcs.",
  },
  {
    slug: "knife-sharpener",
    name: "3-Stage Knife Sharpener",
    cat: "kitchen-gadgets",
    model: "ME-G01",
    img: "p-sharpener.jpg",
    blurb: "Tungsten carbide, diamond and ceramic stages in one compact base — restores an edge in about ten strokes.",
    price: "FOB USD 0.90 – 1.60 / pc",
    moq: "1,000 pcs / SKU",
    lead: "Sample 5–7 days · Bulk 20–25 days",
    specs: [
      ["Wheels", "Tungsten carbide / diamond / ceramic"],
      ["Body", "PP + TPR non-slip base"],
      ["Length", "200 mm"],
      ["Colour", "Black / grey / custom"],
      ["Packaging", "Blister card / colour box"],
      ["Carton", "100 pcs / carton, 0.055 CBM"],
    ],
    features: [
      "Three stages: coarse repair, fine sharpening, polish",
      "Non-slip TPR base for safe use on the counter",
      "Works on stainless and high-carbon kitchen knives",
      "Retail-ready blister card or colour box",
    ],
    oem: "Private-label card, colour and barcode printing at MOQ 1,000 pcs.",
  },
  {
    slug: "y-peeler",
    name: "Stainless Y-Peeler",
    cat: "kitchen-gadgets",
    model: "ME-G02",
    img: "p-peeler.jpg",
    blurb: "A swivel-blade Y-peeler with a 3Cr13 blade and a comfortable handle — a staple add-on for any kitchen range.",
    price: "FOB USD 0.25 – 0.45 / pc",
    moq: "2,000 pcs / SKU",
    lead: "Sample 5–7 days · Bulk 18–25 days",
    specs: [
      ["Blade", "3Cr13 stainless steel, swivel"],
      ["Handle", "PP, hang hole"],
      ["Length", "180 mm"],
      ["Colour", "Black / green / custom"],
      ["Packaging", "Polybag / header card"],
      ["Carton", "200 pcs / carton"],
    ],
    features: [
      "Swivel blade follows the contour of the vegetable",
      "Left- or right-hand use",
      "Dishwasher-safe stainless blade",
      "Logo pad printed on handle",
    ],
    oem: "Handle colour, logo pad print and header card at MOQ 2,000 pcs.",
  },
  {
    slug: "pizza-cutter",
    name: "4″ Pizza Cutter Wheel",
    cat: "kitchen-gadgets",
    model: "ME-G03",
    img: "p-pizza-cutter.jpg",
    blurb: "A balanced stainless wheel with a riveted handle — cuts cleanly through deep-dish and thin crust alike.",
    price: "FOB USD 0.60 – 1.10 / pc",
    moq: "1,000 pcs / SKU",
    lead: "Sample 5–7 days · Bulk 20–25 days",
    specs: [
      ["Blade", "3Cr13 stainless steel, 100 mm"],
      ["Handle", "PP or beech wood"],
      ["Length", "200 mm"],
      ["Feature", "Removable wheel for cleaning"],
      ["Packaging", "Polybag / colour box"],
      ["Carton", "100 pcs / carton"],
    ],
    features: [
      "Sharp 100 mm wheel with a steel guard",
      "Comfortable grip for repeat cuts",
      "Removable wheel for easy cleaning",
      "Wood or PP handle options",
    ],
    oem: "Handle material, colour and gift box customisable at MOQ 1,000 pcs.",
  },
];

export const POSTS = [
  {
    slug: "knife-steel-guide",
    title: "5Cr15MoV, 1.4116 or VG10? A buyer's guide to kitchen knife steel",
    date: "2026-11-18",
    read: "6 min",
    excerpt:
      "What the grade on a knife spec sheet actually means — and how to match steel to price point, market and blade geometry.",
    body: `
<p>Every knife range starts with a steel decision. It drives edge retention, corrosion resistance, price and — ultimately — how your customer describes the product. Here is how the common grades compare for an OEM/ODM range.</p>
<h2>5Cr15MoV — the volume workhorse</h2>
<p>A Chinese martensitic stainless steel with roughly 0.5% carbon, 15% chromium, molybdenum and vanadium. It takes a keen edge, sharpens easily and holds up to normal kitchen use. It is the cost-effective default for chef's knives and bread knives sold at retail price points under $25.</p>
<h2>1.4116 — the German standard</h2>
<p>1.4116 (X50CrMoV15) is the steel behind most forged European-style kitchen knives. It is tougher than 5Cr15MoV and slightly more corrosion-resistant, at a higher material cost. It is the right call when your brief says “forged, German steel” and the target market is Europe or North America.</p>
<h2>VG10 — the premium core</h2>
<p>VG10 is a high-carbon stainless steel with cobalt and vanadium, typically hardened to 60–61 HRC. Used as a core with 33 or 67 layers of softer cladding, it gives a dramatic Damascus pattern and excellent edge retention. It suits premium private-label ranges and gift-box programmes.</p>
<h2>What to specify</h2>
<ul>
<li><strong>Hardness (HRC)</strong> — 54–56 for softer, tougher household knives; 58–61 for premium edges.</li>
<li><strong>Thickness</strong> — 2.0–2.5 mm for santoku/chef; 1.8 mm for bread; 3.0 mm+ for outdoor blades.</li>
<li><strong>Corrosion spec</strong> — ask for a salt-spray or lemon-acid test if your market is humid.</li>
<li><strong>Certification path</strong> — confirm food-contact testing (FDA / LFGB) for the target market before tooling.</li>
</ul>
<h2>Test before you commit</h2>
<p>Ask every supplier for the same sample set: one knife in each steel, measured HRC, a 30-day cutting test and a written material declaration. Samples cost less than a recall. We quote steel, hardness and testing per SKU in every RFQ reply.</p>
    `,
  },
  {
    slug: "sourcing-from-yangjiang",
    title: "Sourcing knives from Yangjiang: MOQ, sampling and lead times explained",
    date: "2026-11-02",
    read: "5 min",
    excerpt:
      "A practical checklist for first-time importers: what to ask for, what to expect in a sample, and where orders usually go wrong.",
    body: `
<p>Yangjiang in western Guangdong is China's largest cutlery cluster. But “factory-direct” means different things to different suppliers. This is the practical checklist we walk through with every buyer before a sample is approved.</p>
<h2>1. Confirm the model, not just the category</h2>
<p>“Santoku knife” covers a dozen blade lengths, steel choices and handle constructions. A useful RFQ names the SKU, steel grade, hardness range, blade length, handle material and packaging. Without that, two quotes are never comparable.</p>
<h2>2. MOQ is usually per model, per colour</h2>
<p>Typical MOQs in the cluster: kitchen knives 500 pcs per SKU, shears 500–1,000 pcs, outdoor knives 300 pcs, small gadgets 1,000–2,000 pcs. MOQ can drop when you accept stocked handle colours and standard packaging.</p>
<h2>3. Sampling: 5–10 working days</h2>
<p>A pre-production sample is normally 5–10 days after artwork approval. Ask for: actual measurement (blade length, thickness, HRC record), a written bill of materials, and photos of packaging before dispatch. Sample fees are typically refunded against the bulk order.</p>
<h2>4. Production lead time</h2>
<p>Bulk production runs 20–35 days depending on forging, heat treatment and packaging. Add 7–10 days for custom gift boxes. Add time for third-party inspection (AQL) if your retailer requires it.</p>
<h2>5. Where orders go wrong</h2>
<ul>
<li>Approving a photo instead of a physical sample.</li>
<li>Not agreeing the acceptance criteria for the finish (satin vs mirror is subjective).</li>
<li>Readiness of artwork for packaging last — it delays shipment more often than production does.</li>
<li>Assuming “FDA” covers “LFGB”: they are different tests for different markets.</li>
</ul>
<h2>What an RFQ response should look like</h2>
<p>You should receive: price (FOB or EXW), MOQ, lead time, sample fee, packaging options and the test reports available. If a supplier replies with just a price, ask the rest. We list all of these in our quote sheet.</p>
    `,
  },
  {
    slug: "yangjiang-knife-capital",
    title: "Inside China's knife capital: why 85% of China's knife exports start in Yangjiang",
    date: "2026-10-15",
    read: "4 min",
    excerpt:
      "A 55-billion-yuan cluster, 1,000+ factories and a full supply chain from steel to packing — what the Yangjiang ecosystem means for buyers.",
    body: `
<p>Yangjiang, a coastal city in western Guangdong, produces an estimated 75% of China's knives and accounts for about 85% of Chinese knife exports, according to municipal government figures. The local cutlery cluster's output value exceeds 55 billion yuan (about US$7.6 billion).</p>
<h2>Why the cluster exists</h2>
<p>It starts with a complete industrial chain: alloy steel coils and strip, die and mould making, heat-treatment shops, handle makers, electroplating and polishing lines, and packaging converters — all within a short drive of each other. Yangdong District alone is home to more than 1,000 cutlery enterprises, over 100 of them above-scale manufacturers.</p>
<h2>What that means for a buyer</h2>
<p>You're not looking for a single factory that can do everything. You are tapping a network that already produces for global brands: forging, stamping, heat treatment, handle moulding, surface finishing and retail packing are each done by specialists within one cluster.</p>
<h2>The gap: from product to brand</h2>
<p>The same cluster that manufactures world-class blades still does a large share of low-price OEM work. “A knife that leaves a Yangjiang factory at ¥400 after finishing can sell for ¥4,000 under a European brand” is how one local founder describes it. The value is created after the blade is made — in brand, presentation and customer trust.</p>
<h2>What we do</h2>
<p>Moyang Edge works as a sourcing partner inside this cluster: qualified knife, shear and outdoor-tool factories, a standard product-data template, English product content and a quotation path that puts engineering specs in writing. The goal is simple: give buyers in North America and Europe a reliable way to source from Yangjiang without building a local office.</p>
    `,
  },
];
