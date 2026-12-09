/* Research compound catalog — edit freely, placeholder content. */
const PRODUCTS = [
  { id:"retatrutide",   name:"Retatrutide",   category:"GLP-1",              size:"10mg", price:"$69.99", priceRange:"$69.99 – $1,499.99",
    desc:"Triple GLP-1/GIP/glucagon receptor agonist studied in metabolic-pathway and energy-balance research models." },
  { id:"semaglutide",   name:"Semaglutide",   category:"GLP-1",              size:"10mg", price:"$64.99", priceRange:"$64.99 – $1,399.99",
    desc:"GLP-1 receptor agonist widely studied in glucose-regulation and metabolic research models." },
  { id:"tirzepatide",   name:"Tirzepatide",   category:"GLP-1",              size:"10mg", price:"$64.99", priceRange:"$64.99 – $1,399.99",
    desc:"Dual GLP-1/GIP receptor agonist used in insulin-sensitivity and metabolic research." },
  { id:"bpc-157",       name:"BPC-157",       category:"Healing & Recovery", size:"10mg", price:"$39.99", priceRange:"$39.99 – $999.99",
    desc:"Stable gastric pentadecapeptide studied in-vitro for tissue and gut-lining research models." },
  { id:"tb-500",        name:"TB-500",        category:"Healing & Recovery", size:"10mg", price:"$39.99", priceRange:"$39.99 – $999.99",
    desc:"Synthetic fragment of Thymosin Beta-4 used in cell-migration and wound-healing research models." },
  { id:"kpv",           name:"KPV",           category:"Healing & Recovery", size:"10mg", price:"$44.99", priceRange:"$44.99 – $1,099.99",
    desc:"Alpha-MSH-derived tripeptide studied for anti-inflammatory signaling in in-vitro models." },
  { id:"ipamorelin",    name:"Ipamorelin",    category:"Growth Hormone",     size:"5mg",  price:"$49.99", priceRange:"$49.99 – $1,199.99",
    desc:"Selective growth-hormone secretagogue used in pulsatile-release research models." },
  { id:"cjc-1295",      name:"CJC-1295",      category:"Growth Hormone",     size:"5mg",  price:"$57.99", priceRange:"$57.99 – $1,299.99",
    desc:"Long-acting GHRH analog studied for sustained GH-axis research applications." },
  { id:"tesamorelin",   name:"Tesamorelin",   category:"Growth Hormone",     size:"2mg",  price:"$49.99", priceRange:"$49.99 – $1,199.99",
    desc:"GHRH analog studied for somatotropic-axis and visceral adiposity research models." },
  { id:"igf-1-lr3",     name:"IGF-1 LR3",     category:"Growth Hormone",     size:"1mg",  price:"$57.99", priceRange:"$57.99 – $1,299.99",
    desc:"Long R3 analog of insulin-like growth factor 1, used in cell-proliferation research." },
  { id:"epithalon",     name:"Epithalon",     category:"Anti-Aging",         size:"10mg", price:"$47.99", priceRange:"$47.99 – $1,199.99",
    desc:"Synthetic tetrapeptide studied in telomerase-activity and cellular-aging research models." },
  { id:"nad-plus",      name:"NAD+",          category:"Anti-Aging",         size:"500mg",price:"$69.99", priceRange:"$69.99 – $1,499.99",
    desc:"Nicotinamide adenine dinucleotide studied for cellular energy and sirtuin-pathway research." },
  { id:"mots-c",        name:"MOTS-c",        category:"Anti-Aging",         size:"10mg", price:"$69.99", priceRange:"$69.99 – $1,499.99",
    desc:"Mitochondrial-derived peptide studied for metabolic-regulation and longevity research." },
  { id:"aod-9604",      name:"AOD-9604",      category:"Anti-Aging",         size:"5mg",  price:"$52.99", priceRange:"$52.99 – $1,249.99",
    desc:"Modified fragment of hGH(176-191) studied in lipolysis and adipogenesis research models." },
  { id:"semax",         name:"Semax",         category:"Nootropic",          size:"10mg", price:"$64.99", priceRange:"$64.99 – $1,249.99",
    desc:"Heptapeptide derived from ACTH(4-10), widely studied in neurotrophic research models." },
  { id:"selank",        name:"Selank",        category:"Nootropic",          size:"10mg", price:"$64.99", priceRange:"$64.99 – $1,249.99",
    desc:"Synthetic analog of tuftsin studied for anxiolytic-model and GABAergic research." },
  { id:"dihexa",        name:"Dihexa",        category:"Nootropic",          size:"50mg", price:"$74.99", priceRange:"$74.99 – $1,599.99",
    desc:"Hepatocyte growth-factor fragment studied in synaptogenesis and cognitive research models." },
  { id:"ghk-cu",        name:"GHK-Cu",        category:"Skin & Tanning",     size:"50mg", price:"$57.99", priceRange:"$57.99 – $1,299.99",
    desc:"Copper-binding tripeptide studied in-vitro for dermal fibroblast and collagen research." },
  { id:"melanotan-ii",  name:"Melanotan II",  category:"Skin & Tanning",     size:"10mg", price:"$39.99", priceRange:"$39.99 – $999.99",
    desc:"Melanocortin analog used in pigmentation-pathway and MC receptor research models." },
  { id:"snap-8",        name:"SNAP-8",        category:"Skin & Tanning",     size:"100mg",price:"$52.99", priceRange:"$52.99 – $1,249.99",
    desc:"Octapeptide analog studied for myorelaxant signaling in dermal research models." },
];

const CATEGORIES = ["All", "GLP-1", "Healing & Recovery", "Growth Hormone", "Anti-Aging", "Nootropic", "Skin & Tanning"];
const BESTSELLERS = ["bpc-157", "tb-500", "retatrutide", "ghk-cu", "semax"];

function vialIcon(uid, category, name, size){
  const id = uid ? String(uid).replace(/[^a-zA-Z0-9]/g,'-') : 'v'+(Math.random()*1e6|0);
  const cols = {
    "GLP-1":              {a:"#60d4f0",b:"#0a7ac8",accent:"#1298d8"},
    "Healing & Recovery": {a:"#50e090",b:"#099440",accent:"#0dc050"},
    "Growth Hormone":     {a:"#fad060",b:"#c87800",accent:"#e0a000"},
    "Anti-Aging":         {a:"#cc9cf8",b:"#7028cc",accent:"#9830e0"},
    "Nootropic":          {a:"#58b8f8",b:"#0c54cc",accent:"#1070e8"},
    "Skin & Tanning":     {a:"#f8a868",b:"#c43218",accent:"#d84a18"},
  };
  const c = cols[category] || {a:"#d4af6a",b:"#8a5c10",accent:"#b08020"};
  const lbl = name || "PEPTIDE";
  const sz  = size || "10mg";
  const nl  = lbl.length;
  const nfs = nl>=12?5.8:nl>=11?6.2:nl>=9?7.5:nl>=7?9.0:nl>=5?11.5:14;
  const tla = nl>=6?' textLength="40" lengthAdjust="spacingAndGlyphs"':'';
  const lot = lbl.substring(0,3).toUpperCase()+'-'+(lbl.split('').reduce((a,c)=>a+c.charCodeAt(0),0)%9000+1000);
  return `<svg viewBox="0 0 68 190" fill="none" xmlns="http://www.w3.org/2000/svg">
<defs>
  <linearGradient id="liq-${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="${c.a}" stop-opacity=".82"/>
    <stop offset="100%" stop-color="${c.b}" stop-opacity=".97"/>
  </linearGradient>
  <linearGradient id="gls-${id}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%"   stop-color="rgba(215,232,255,.72)"/>
    <stop offset="10%"  stop-color="rgba(238,248,255,.28)"/>
    <stop offset="50%"  stop-color="rgba(225,240,255,.05)"/>
    <stop offset="90%"  stop-color="rgba(205,225,250,.2)"/>
    <stop offset="100%" stop-color="rgba(185,208,240,.62)"/>
  </linearGradient>
  <linearGradient id="capH-${id}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%"   stop-color="#383838"/>
    <stop offset="16%"  stop-color="#c4c4c4"/>
    <stop offset="44%"  stop-color="#8c8c8c"/>
    <stop offset="78%"  stop-color="#6c6c6c"/>
    <stop offset="100%" stop-color="#2c2c2c"/>
  </linearGradient>
  <linearGradient id="capV-${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%"   stop-color="white" stop-opacity=".38"/>
    <stop offset="45%"  stop-color="white" stop-opacity=".04"/>
    <stop offset="100%" stop-color="black" stop-opacity=".28"/>
  </linearGradient>
  <linearGradient id="neck-${id}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%"   stop-color="rgba(210,228,252,.75)"/>
    <stop offset="25%"  stop-color="rgba(242,250,255,.55)"/>
    <stop offset="100%" stop-color="rgba(195,218,248,.65)"/>
  </linearGradient>
  <filter id="shd-${id}" x="-28%" y="-5%" width="156%" height="118%">
    <feDropShadow dx="1.5" dy="5" stdDeviation="4" flood-color="rgba(0,0,0,.38)"/>
  </filter>
  <clipPath id="clip-${id}"><rect x="9" y="24" width="50" height="152" rx="9"/></clipPath>
</defs>

<!-- ground shadow -->
<ellipse cx="34" cy="185" rx="20" ry="3.5" fill="rgba(0,0,0,.2)"/>

<!-- glass body -->
<rect x="9" y="24" width="50" height="152" rx="9" fill="rgba(215,232,255,.18)" filter="url(#shd-${id})"/>

<!-- liquid -->
<g clip-path="url(#clip-${id})">
  <rect x="9" y="130" width="50" height="46" fill="url(#liq-${id})"/>
  <ellipse cx="34" cy="130" rx="25" ry="3.2" fill="${c.a}" opacity=".52"/>
  <rect x="11" y="134" width="5.5" height="40" rx="2.75" fill="rgba(255,255,255,.24)"/>
  <rect x="51" y="136" width="3"   height="36" rx="1.5"  fill="rgba(255,255,255,.1)"/>
  <ellipse cx="34" cy="174" rx="20" ry="3" fill="${c.b}" opacity=".28"/>
</g>

<!-- label -->
<rect x="11" y="48" width="46" height="86" rx="2.5" fill="white" stroke="rgba(0,0,0,.055)" stroke-width=".4"/>
<rect x="11" y="48" width="46" height="9"  rx="2.5" fill="${c.accent}"/>
<rect x="11" y="54" width="46" height="3"  fill="${c.accent}"/>
<text x="34" y="67"  text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="3.8" font-weight="700" fill="#aaa" letter-spacing=".5">PEPTIDE SCIENCE CO.</text>
<line x1="17" y1="70.5" x2="51" y2="70.5" stroke="#f0f0f0" stroke-width=".4"/>
<text x="34" y="84"  text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="${nfs}" font-weight="700" fill="#0d1b2a"${tla}>${lbl}</text>
<text x="34" y="97"  text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="4.2" fill="#888">${sz} · 99%+ Purity</text>
<line x1="17" y1="100.5" x2="51" y2="100.5" stroke="#f0f0f0" stroke-width=".4"/>
<text x="34" y="109" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="3.4" fill="#ccc" letter-spacing=".35">FOR RESEARCH USE ONLY</text>
<text x="34" y="120" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="3.2" fill="#ddd" letter-spacing=".2">LOT: ${lot}</text>

<!-- glass overlay -->
<rect x="9" y="24" width="50" height="152" rx="9" fill="url(#gls-${id})"/>
<!-- primary specular highlight -->
<rect x="10.5" y="26" width="7"   height="148" rx="3.5" fill="rgba(255,255,255,.54)"/>
<!-- secondary inner highlight -->
<rect x="19"   y="26" width="2.5" height="148" rx="1.25" fill="rgba(255,255,255,.12)"/>
<!-- right edge shadow -->
<rect x="55"   y="26" width="3"   height="148" rx="1.5"  fill="rgba(10,30,70,.07)"/>
<!-- shoulder arc reflection -->
<ellipse cx="34" cy="34" rx="18" ry="4.5" fill="rgba(255,255,255,.2)"/>
<!-- bottom dome -->
<ellipse cx="34" cy="174" rx="20" ry="3" fill="rgba(200,220,255,.28)"/>

<!-- neck -->
<rect x="20" y="17" width="28" height="9" rx="2.5" fill="url(#neck-${id})"/>
<rect x="22" y="18" width="8"  height="7" rx="2"   fill="rgba(255,255,255,.46)"/>

<!-- crimped cap -->
<rect x="14" y="2"  width="40" height="17" rx="4" fill="url(#capH-${id})"/>
<rect x="14" y="2"  width="40" height="17" rx="4" fill="url(#capV-${id})"/>
<rect x="16" y="3"  width="36" height="3"  rx="1.5" fill="rgba(255,255,255,.32)"/>
<line x1="14" y1="12" x2="54" y2="12" stroke="rgba(0,0,0,.2)" stroke-width=".8"/>
<rect x="22" y="3"  width="24" height="13" rx="3"  fill="${c.accent}" opacity=".92"/>
<rect x="22" y="3"  width="24" height="5.5" rx="2.5" fill="rgba(255,255,255,.26)"/>
<rect x="22" y="3"  width="2"  height="13" rx="1"  fill="rgba(0,0,0,.12)"/>
<rect x="44" y="3"  width="2"  height="13" rx="1"  fill="rgba(0,0,0,.18)"/>
</svg>`;
}

function productCard(p){
  const isBest = BESTSELLERS.includes(p.id);
  return `
  <div class="card" data-cat="${p.category}">
    <div class="thumb">
      <span class="ribbon${isBest ? " bestseller" : ""}">
        ${isBest ? "Best Seller" : "Research Use Only"}
      </span>
      ${vialIcon(p.id, p.category, p.name, p.size)}
    </div>
    <div class="body">
      <span class="cat-label">${p.category}</span>
      <h3>${p.name}</h3>
      <p class="desc">${p.desc}</p>
      <div class="meta-row">
        <div>
          <span class="price-from">From</span>
          <span class="price">${p.price}</span>
          <div class="bulk-hint">2-for-1 included · 10+ saves 40%</div>
        </div>
        <span class="size">${p.size}</span>
      </div>
      <div class="buy-row">
        <button class="btn btn-primary" onclick="openProductModal('${p.id}')">Select Options</button>
      </div>
    </div>
  </div>`;
}

function renderProducts(targetId, list){
  const el = document.getElementById(targetId);
  if(!el) return;
  el.innerHTML = list.map(productCard).join("");
}

function openProductModal(id){
  const product = PRODUCTS.find(p => p.id === id);
  if(!product) return;
  if(typeof openModal === "function"){ openModal(product); }
}
