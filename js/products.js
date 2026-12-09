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
    "GLP-1":              {a:"#52c8ea",b:"#0e7ab8",accent:"#1595cc"},
    "Healing & Recovery": {a:"#52d888",b:"#0f8c3e",accent:"#12a84a"},
    "Growth Hormone":     {a:"#f7d060",b:"#c07808",accent:"#daa000"},
    "Anti-Aging":         {a:"#c898f0",b:"#7030c0",accent:"#9540d8"},
    "Nootropic":          {a:"#52b4f2",b:"#0e58c8",accent:"#1272e0"},
    "Skin & Tanning":     {a:"#f0a870",b:"#c03820",accent:"#d44818"},
  };
  const c = cols[category] || {a:"#d4af6a",b:"#8a5c10",accent:"#b08020"};
  const label = name || "PEPTIDE";
  const sz = size || "10mg";
  const nlen = label.length;
  const nfs = nlen>=11?5.5:nlen>=9?7.0:nlen>=7?8.5:nlen>=5?10.5:13;
  const tla = nlen>=6?' textLength="38" lengthAdjust="spacingAndGlyphs"':'';
  return `<svg viewBox="0 0 80 140" fill="none" xmlns="http://www.w3.org/2000/svg">
<defs>
  <linearGradient id="liq-${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="${c.a}" stop-opacity=".88"/>
    <stop offset="100%" stop-color="${c.b}" stop-opacity=".97"/>
  </linearGradient>
  <linearGradient id="gls-${id}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="white" stop-opacity=".52"/>
    <stop offset="16%" stop-color="white" stop-opacity=".06"/>
    <stop offset="84%" stop-color="white" stop-opacity=".02"/>
    <stop offset="100%" stop-color="white" stop-opacity=".26"/>
  </linearGradient>
  <linearGradient id="body-${id}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="rgba(210,228,250,.55)"/>
    <stop offset="45%" stop-color="rgba(235,245,255,.22)"/>
    <stop offset="100%" stop-color="rgba(205,222,245,.48)"/>
  </linearGradient>
  <linearGradient id="capH-${id}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#484848"/>
    <stop offset="20%" stop-color="#b8b8b8"/>
    <stop offset="55%" stop-color="#909090"/>
    <stop offset="100%" stop-color="#383838"/>
  </linearGradient>
  <linearGradient id="capV-${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="white" stop-opacity=".3"/>
    <stop offset="100%" stop-color="black" stop-opacity=".2"/>
  </linearGradient>
  <linearGradient id="neck-${id}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="rgba(195,215,240,.7)"/>
    <stop offset="30%" stop-color="rgba(235,246,255,.5)"/>
    <stop offset="100%" stop-color="rgba(188,208,235,.65)"/>
  </linearGradient>
  <filter id="shd-${id}" x="-25%" y="-8%" width="150%" height="125%">
    <feDropShadow dx="2" dy="5" stdDeviation="4.5" flood-color="rgba(0,0,0,.22)"/>
  </filter>
  <clipPath id="clip-${id}"><rect x="15" y="18" width="50" height="116" rx="9"/></clipPath>
</defs>
<ellipse cx="40" cy="136" rx="19" ry="3" fill="rgba(0,0,0,.1)"/>
<rect x="15" y="18" width="50" height="116" rx="9" fill="url(#body-${id})" filter="url(#shd-${id})"/>
<g clip-path="url(#clip-${id})">
  <rect x="15" y="92" width="50" height="42" fill="url(#liq-${id})"/>
  <ellipse cx="40" cy="92" rx="25" ry="2.8" fill="${c.a}" opacity=".55"/>
  <rect x="17" y="94" width="5" height="36" rx="2.5" fill="rgba(255,255,255,.18)"/>
</g>
<rect x="17" y="40" width="46" height="62" rx="2.5" fill="white" stroke="rgba(0,0,0,.07)" stroke-width=".5"/>
<rect x="17" y="40" width="46" height="8" rx="2.5" fill="${c.accent}"/>
<rect x="17" y="45" width="46" height="3" fill="${c.accent}"/>
<text x="40" y="57.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="3.8" font-weight="700" fill="#999" letter-spacing=".55">PEPTIDE SCIENCE CO.</text>
<line x1="23" y1="61" x2="57" y2="61" stroke="#ececec" stroke-width=".5"/>
<text x="40" y="76" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="${nfs}" font-weight="700" fill="#0d1b2a"${tla}>${label}</text>
<text x="40" y="85.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="4.5" fill="#777">${sz} · 99%+ Purity</text>
<line x1="23" y1="88.5" x2="57" y2="88.5" stroke="#ececec" stroke-width=".5"/>
<text x="40" y="96.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="3.5" fill="#c0c0c0" letter-spacing=".4">FOR RESEARCH USE ONLY</text>
<rect x="15" y="18" width="50" height="116" rx="9" fill="url(#gls-${id})"/>
<rect x="17" y="20" width="7" height="112" rx="3.5" fill="rgba(255,255,255,.4)"/>
<rect x="61" y="20" width="4" height="112" rx="2" fill="rgba(10,30,60,.05)"/>
<ellipse cx="40" cy="30" rx="18" ry="3.5" fill="rgba(255,255,255,.18)"/>
<rect x="23" y="13" width="34" height="7" rx="2" fill="url(#neck-${id})"/>
<rect x="25" y="14" width="8" height="5" rx="2.5" fill="rgba(255,255,255,.42)"/>
<rect x="20" y="3" width="40" height="13" rx="3.5" fill="url(#capH-${id})"/>
<rect x="20" y="3" width="40" height="13" rx="3.5" fill="url(#capV-${id})"/>
<rect x="22" y="4" width="36" height="3" rx="1.5" fill="rgba(255,255,255,.22)"/>
<line x1="20" y1="10" x2="60" y2="10" stroke="rgba(0,0,0,.14)" stroke-width=".6"/>
<rect x="28" y="4" width="24" height="11" rx="2.5" fill="${c.accent}" opacity=".9"/>
<rect x="28" y="4" width="24" height="4.5" rx="2" fill="rgba(255,255,255,.22)"/>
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
