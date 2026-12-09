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

function vialIcon(uid, category){
  const id = uid ? String(uid).replace(/[^a-zA-Z0-9]/g,'-') : 'v'+(Math.random()*1e6|0);
  const cols = {
    "GLP-1":              {a:"#52c8ea",b:"#1278b2"},
    "Healing & Recovery": {a:"#52d888",b:"#149448"},
    "Growth Hormone":     {a:"#f5c432",b:"#c07808"},
    "Anti-Aging":         {a:"#c098ea",b:"#7832b8"},
    "Nootropic":          {a:"#52b4f2",b:"#1468c2"},
    "Skin & Tanning":     {a:"#f0a870",b:"#c04828"},
  };
  const c = cols[category] || {a:"#d4af6a",b:"#8a5c10"};
  return `<svg viewBox="0 0 80 134" fill="none" xmlns="http://www.w3.org/2000/svg">
<defs>
  <linearGradient id="gls-${id}" x1="20" y1="0" x2="60" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0%" stop-color="rgba(192,208,232,.97)"/>
    <stop offset="28%" stop-color="rgba(238,246,255,.94)"/>
    <stop offset="68%" stop-color="rgba(220,234,252,.91)"/>
    <stop offset="100%" stop-color="rgba(180,198,224,.88)"/>
  </linearGradient>
  <linearGradient id="liq-${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="${c.a}" stop-opacity=".88"/>
    <stop offset="100%" stop-color="${c.b}" stop-opacity=".96"/>
  </linearGradient>
  <linearGradient id="cap-${id}" x1="24" y1="8" x2="56" y2="18" gradientUnits="userSpaceOnUse">
    <stop offset="0%" stop-color="#d2d8e8"/>
    <stop offset="100%" stop-color="#9eaabf"/>
  </linearGradient>
  <clipPath id="cl-${id}"><rect x="20" y="24" width="40" height="82" rx="11"/></clipPath>
</defs>
<rect x="24" y="9" width="32" height="9" rx="1.5" fill="url(#cap-${id})"/>
<ellipse cx="40" cy="9" rx="16" ry="3" fill="#c2cad6"/>
<rect x="27" y="2" width="26" height="13" rx="4.5" fill="#252530"/>
<ellipse cx="40" cy="2" rx="13" ry="4" fill="#303040"/>
<rect x="29" y="17" width="22" height="9" rx="3" fill="url(#gls-${id})"/>
<rect x="20" y="24" width="40" height="82" rx="11" fill="url(#gls-${id})"/>
<ellipse cx="40" cy="106" rx="20" ry="5.5" fill="rgba(180,198,224,.9)"/>
<rect x="22" y="60" width="36" height="46" clip-path="url(#cl-${id})" fill="url(#liq-${id})"/>
<ellipse cx="40" cy="60" rx="18" ry="3.5" clip-path="url(#cl-${id})" fill="${c.a}" opacity=".65"/>
<rect x="23" y="36" width="34" height="28" rx="2" fill="rgba(255,255,255,.92)"/>
<rect x="27" y="41" width="22" height="2.5" rx="1.25" fill="rgba(28,40,65,.52)"/>
<rect x="27" y="47" width="16" height="1.5" rx=".75" fill="rgba(28,40,65,.28)"/>
<rect x="27" y="51" width="20" height="1.5" rx=".75" fill="rgba(28,40,65,.28)"/>
<rect x="27" y="55" width="13" height="1.5" rx=".75" fill="rgba(28,40,65,.18)"/>
<rect x="22" y="26" width="6.5" height="78" rx="5" fill="rgba(255,255,255,.33)" clip-path="url(#cl-${id})"/>
<rect x="52" y="32" width="3.5" height="52" rx="2" fill="rgba(255,255,255,.11)" clip-path="url(#cl-${id})"/>
<rect x="30" y="18" width="4" height="7" rx="2" fill="rgba(255,255,255,.28)"/>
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
      ${vialIcon(p.id, p.category)}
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
