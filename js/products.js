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

function vialIcon(){
  return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 2h6M10 2v5.5L5.5 16a3 3 0 0 0 2.6 4.5h7.8a3 3 0 0 0 2.6-4.5L14 7.5V2"
      stroke="#d4af6a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M7 15h10" stroke="#d4af6a" stroke-width="1.2" stroke-linecap="round"/>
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
      ${vialIcon()}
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
