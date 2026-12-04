/* Shared product catalog data — edit freely, this is placeholder content. */
const PRODUCTS = [
  { id:"bpc-157", name:"BPC-157", category:"Recovery", size:"5mg vial", price:"$54.99",
    desc:"A stable gastric pentadecapeptide studied in-vitro for tissue and gut-lining research models." },
  { id:"tb-500", name:"TB-500", category:"Recovery", size:"5mg vial", price:"$59.99",
    desc:"Synthetic fragment of Thymosin Beta-4 used in cell-migration and wound-model research." },
  { id:"semax", name:"Semax", category:"Cognitive", size:"10mg vial", price:"$64.99",
    desc:"Heptapeptide derived from ACTH(4-10), widely studied in neurotrophic research models." },
  { id:"selank", name:"Selank", category:"Cognitive", size:"10mg vial", price:"$64.99",
    desc:"Synthetic analog of tuftsin studied for anxiolytic-model research in rodents." },
  { id:"ipamorelin", name:"Ipamorelin", category:"Growth", size:"5mg vial", price:"$49.99",
    desc:"Selective growth-hormone secretagogue used in pulsatile-release research models." },
  { id:"cjc-1295", name:"CJC-1295", category:"Growth", size:"5mg vial", price:"$57.99",
    desc:"Long-acting GHRH analog studied for sustained GH-axis research applications." },
  { id:"ghk-cu", name:"GHK-Cu", category:"Skin", size:"50mg vial", price:"$44.99",
    desc:"Copper-binding tripeptide studied in-vitro for dermal fibroblast and collagen research." },
  { id:"melanotan-ii", name:"Melanotan II", category:"Skin", size:"10mg vial", price:"$39.99",
    desc:"Melanocortin analog used in pigmentation-pathway research models." },
  { id:"aod-9604", name:"AOD-9604", category:"Weight", size:"5mg vial", price:"$52.99",
    desc:"Modified fragment of hGH(176-191) studied in lipolysis research models." },
  { id:"mots-c", name:"MOTS-c", category:"Weight", size:"10mg vial", price:"$69.99",
    desc:"Mitochondrial-derived peptide studied for metabolic-regulation research." },
  { id:"epithalon", name:"Epithalon", category:"Recovery", size:"10mg vial", price:"$47.99",
    desc:"Synthetic tetrapeptide studied in telomerase-activity and cellular-aging models." },
  { id:"pt-141", name:"PT-141", category:"Growth", size:"10mg vial", price:"$58.99",
    desc:"Melanocortin-receptor agonist used in neuroendocrine pathway research." },
];

const CATEGORIES = ["All","Growth","Recovery","Cognitive","Skin","Weight"];

function vialIcon(){
  return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 2h6M10 2v5.5L5.5 16a3 3 0 0 0 2.6 4.5h7.8a3 3 0 0 0 2.6-4.5L14 7.5V2"
      stroke="#d4af6a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M7 15h10" stroke="#d4af6a" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`;
}

function productCard(p){
  return `
  <div class="card" data-cat="${p.category}">
    <div class="thumb"><span class="ribbon">Research Use Only</span>${vialIcon()}</div>
    <div class="body">
      <span class="cat-label">${p.category}</span>
      <h3>${p.name}</h3>
      <p class="desc">${p.desc}</p>
      <div class="meta-row">
        <span class="price">${p.price}</span>
        <span class="size">${p.size}</span>
      </div>
      <div class="buy-row">
        <button class="btn btn-primary" onclick="addToCart('${p.name}')">Add to Cart</button>
      </div>
    </div>
  </div>`;
}

function renderProducts(targetId, list){
  const el = document.getElementById(targetId);
  if(!el) return;
  el.innerHTML = list.map(productCard).join("");
}

function addToCart(name){
  showToast(`${name} added to cart (demo only — connect a payment processor to go live).`);
}
