/* ============================================================
   Peptide Science Co. — shared site behavior
   ============================================================ */

const AGE_KEY = "psc_age_verified";

function isAgeVerified(){
  return sessionStorage.getItem(AGE_KEY) === "yes";
}

/* ---- haptic helper (mobile vibration) ---- */
function haptic(ms){ if(navigator.vibrate) navigator.vibrate(ms); }

/* ---- toast ---- */
function showToast(msg){
  let t = document.getElementById("toast");
  if(!t){
    t = document.createElement("div");
    t.id = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 3400);
}

/* ============================================================
   CART STATE
   ============================================================ */
const Cart = (() => {
  const items = [];

  function findItem(id, tierLabel){
    return items.find(i => i.id === id && i.tierLabel === tierLabel);
  }

  function _persist(){
    sessionStorage.setItem("psc_cart_state", JSON.stringify(items));
  }

  function _restore(){
    try {
      const saved = JSON.parse(sessionStorage.getItem("psc_cart_state") || "[]");
      if(Array.isArray(saved) && saved.length){
        items.length = 0;
        saved.forEach(i => items.push(i));
      }
    } catch(e){}
  }

  function add(product, tier){
    const existing = findItem(product.id, tier.label);
    if(existing){ existing.qty++; }
    else{ items.push({ id: product.id, name: product.name, category: product.category, qty: 1, tierLabel: tier.label, tierPrice: tier.price }); }
    _persist();
    _renderBadges();
    _renderDrawerItems();
    haptic(40);
  }

  function remove(id, tierLabel){
    const idx = items.findIndex(i => i.id === id && i.tierLabel === tierLabel);
    if(idx > -1) items.splice(idx, 1);
    _persist();
    _renderBadges();
    _renderDrawerItems();
    haptic(30);
  }

  function updateQty(id, tierLabel, delta){
    const item = findItem(id, tierLabel);
    if(!item) return;
    item.qty += delta;
    if(item.qty <= 0){ remove(id, tierLabel); return; }
    _persist();
    _renderBadges();
    _renderDrawerItems();
    haptic(15);
  }

  function clear(){
    items.length = 0;
    sessionStorage.removeItem("psc_cart_state");
    sessionStorage.removeItem("psc_cart");
    _renderBadges();
    _renderDrawerItems();
  }

  function getCount(){ return items.reduce((s,i) => s + i.qty, 0); }

  function getTotal(){
    return items.reduce((s,i) => s + parseFloat(i.tierPrice.replace(/[$,]/g,"")) * i.qty, 0);
  }

  function _renderBadges(){
    const n = getCount();
    document.querySelectorAll(".cart-count").forEach(el => {
      el.textContent = n;
      el.dataset.zero = n === 0 ? "true" : "false";
    });
  }

  function _renderDrawerItems(){
    const container = document.getElementById("cart-items");
    if(!container) return;
    if(!items.length){
      container.innerHTML = `<div class="cart-empty"><p>Your research cart is empty.</p><a href="products.html" class="btn btn-outline" style="display:inline-flex;margin-top:4px;">Browse Compounds</a></div>`;
    } else {
      container.innerHTML = items.map(i => `
        <div class="cart-item" data-id="${i.id}" data-tier="${i.tierLabel}">
          <div class="cart-item-info">
            <span class="cart-item-name">${i.name}</span>
            <span class="cart-item-tier">${i.tierLabel}</span>
          </div>
          <div class="cart-item-right">
            <span class="cart-item-price">${i.tierPrice}</span>
            <div class="cart-qty-row">
              <button class="cart-qty-btn" data-action="dec" aria-label="Decrease quantity">−</button>
              <span class="cart-qty-num">${i.qty}</span>
              <button class="cart-qty-btn" data-action="inc" aria-label="Increase quantity">+</button>
              <button class="cart-item-remove" aria-label="Remove item">×</button>
            </div>
          </div>
        </div>`).join("");

      container.querySelectorAll(".cart-item").forEach(el => {
        const id = el.dataset.id;
        const tier = el.dataset.tier;
        el.querySelector(".cart-item-remove").addEventListener("click", () => { remove(id, tier); haptic(30); });
        el.querySelector("[data-action='dec']").addEventListener("click", () => updateQty(id, tier, -1));
        el.querySelector("[data-action='inc']").addEventListener("click", () => updateQty(id, tier, 1));
      });
    }
    const totalEl = document.getElementById("cart-total");
    if(totalEl) totalEl.textContent = `$${getTotal().toFixed(2)}`;
  }

  function initBadges(){
    _restore();
    _renderBadges();
  }

  function getItems(){ return items.map(i => ({...i})); }

  return { add, remove, updateQty, clear, getCount, getTotal, getItems, initBadges, renderDrawerItems: _renderDrawerItems };
})();

/* ============================================================
   CART DRAWER
   ============================================================ */
let _drawerBuilt = false;

function buildCartDrawer(){
  if(_drawerBuilt) return;
  _drawerBuilt = true;
  document.body.insertAdjacentHTML("beforeend", `
    <div class="cart-backdrop" id="cart-backdrop"></div>
    <aside class="cart-drawer" id="cart-drawer" aria-label="Research cart">
      <div class="cart-drawer-header">
        <h3>Research Cart</h3>
        <button class="cart-drawer-close" id="cart-drawer-close" aria-label="Close cart">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <div class="cart-items" id="cart-items"></div>
      <div class="cart-drawer-footer">
        <div class="cart-total-row">
          <span>Subtotal</span>
          <span id="cart-total">$0.00</span>
        </div>
        <button class="btn btn-primary" style="width:100%;" onclick="goToCheckout()">Proceed to Checkout</button>
        <p class="cart-fine">Research use only — not for human or veterinary use.<br><a href="legal.html" style="color:var(--gold);">Research-Use Terms</a></p>
      </div>
    </aside>`);

  document.getElementById("cart-backdrop").addEventListener("click", closeCartDrawer);
  document.getElementById("cart-drawer-close").addEventListener("click", closeCartDrawer);
  document.addEventListener("keydown", e => { if(e.key === "Escape") closeCartDrawer(); });
  Cart.renderDrawerItems();
}

function goToCheckout(){
  if(!Cart.getCount()){ showToast("Your cart is empty."); return; }
  sessionStorage.setItem("psc_cart", JSON.stringify(Cart.getItems()));
  window.location.href = "checkout.html";
}

function openCartDrawer(){
  buildCartDrawer();
  document.getElementById("cart-drawer").classList.add("open");
  document.getElementById("cart-backdrop").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCartDrawer(){
  const d = document.getElementById("cart-drawer");
  const b = document.getElementById("cart-backdrop");
  if(d) d.classList.remove("open");
  if(b) b.classList.remove("open");
  document.body.style.overflow = "";
}

function initCartIcon(){
  document.querySelectorAll("[aria-label='Cart']").forEach(el => {
    el.addEventListener("click", e => { e.preventDefault(); openCartDrawer(); });
  });
}

/* ============================================================
   PRODUCT MODAL
   ============================================================ */
let _modalBuilt = false;
let _modalProduct = null;
let _modalTierIdx = 0;

function getProductTiers(p){
  const base = parseFloat(p.price.replace("$",""));
  return [
    { label:"1 unit",  price:p.price,                             savings:"",                     saveBadge:"" },
    { label:"2-for-1", price:p.price,                             savings:"Pay for 1, receive 2", saveBadge:"2-for-1" },
    { label:"10-pack", price:`$${(base*10*0.6).toFixed(2)}`,      savings:"Save 40%",             saveBadge:"−40%" },
    { label:"50-pack", price:`$${(base*50*0.5).toFixed(2)}`,      savings:"Save 50%",             saveBadge:"−50%" },
  ];
}

function buildModal(){
  if(_modalBuilt) return;
  _modalBuilt = true;
  document.body.insertAdjacentHTML("beforeend", `
    <div class="modal-overlay" id="modal-overlay" aria-hidden="true">
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-name">
        <button class="modal-close" id="modal-close" aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
        <div class="modal-inner">
          <div class="modal-vial" id="modal-vial"></div>
          <div class="modal-details">
            <span class="cat-label" id="modal-cat"></span>
            <h2 id="modal-name"></h2>
            <p class="modal-desc" id="modal-desc"></p>
            <div class="qty-block">
              <div class="qty-label">Select quantity</div>
              <div class="qty-pills" id="qty-pills"></div>
            </div>
            <div class="modal-price-row">
              <div>
                <span class="price-from" style="display:block;font-size:.7rem;color:var(--ink-soft);">Total</span>
                <span class="modal-price" id="modal-price"></span>
              </div>
              <span class="modal-savings" id="modal-savings"></span>
            </div>
            <button class="btn btn-primary modal-add-btn" id="modal-add">Add to Research Cart</button>
            <p class="modal-fine">For in vitro / laboratory research use only. <a href="legal.html" style="color:var(--gold);text-decoration:underline;">Terms</a></p>
          </div>
        </div>
      </div>
    </div>`);

  document.getElementById("modal-overlay").addEventListener("click", e => {
    if(e.target.id === "modal-overlay") closeModal();
  });
  document.getElementById("modal-close").addEventListener("click", closeModal);
}

function openModal(product){
  buildModal();
  _modalProduct = product;
  _modalTierIdx = 0;
  const tiers = getProductTiers(product);

  document.getElementById("modal-cat").textContent = product.category;
  document.getElementById("modal-name").textContent = product.name;
  document.getElementById("modal-desc").textContent = product.desc;

  const vialEl = document.getElementById("modal-vial");
  vialEl.innerHTML = (typeof vialIcon === "function") ? vialIcon(product.id + '-m', product.category, product.name, product.size) : "";

  const pillsEl = document.getElementById("qty-pills");
  pillsEl.innerHTML = tiers.map((t, i) => `
    <button class="qty-pill${i===0?" active":""}" data-idx="${i}">
      <span class="pill-qty">${t.label}</span>
      <span class="pill-price">${t.price}</span>
      ${t.saveBadge ? `<span class="pill-save">${t.saveBadge}</span>` : ""}
    </button>`).join("");

  function updatePrice(){
    const t = tiers[_modalTierIdx];
    document.getElementById("modal-price").textContent = t.price;
    document.getElementById("modal-savings").textContent = t.savings;
  }
  updatePrice();

  pillsEl.querySelectorAll(".qty-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      pillsEl.querySelectorAll(".qty-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      _modalTierIdx = parseInt(btn.dataset.idx);
      haptic(20);
      updatePrice();
    });
  });

  document.getElementById("modal-add").onclick = () => {
    Cart.add(_modalProduct, tiers[_modalTierIdx]);
    closeModal();
    openCartDrawer();
    showToast(`${_modalProduct.name} added to research cart.`);
  };

  const overlay = document.getElementById("modal-overlay");
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
  document.addEventListener("keydown", _escModal);
}

function _escModal(e){ if(e.key === "Escape") closeModal(); }

function closeModal(){
  const overlay = document.getElementById("modal-overlay");
  if(!overlay) return;
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
  document.removeEventListener("keydown", _escModal);
}

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
function initScrollReveal(){
  if(!("IntersectionObserver" in window)) return;
  const sel = ".section-head,.cat-card,.card,.feature,.pricing-tier,.accordion-item,.form-card,.newsletter,.disclaimer-box,.page-header h1,.page-header p";
  const els = document.querySelectorAll(sel);
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold:0.07, rootMargin:"0px 0px -30px 0px" });

  els.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${Math.min((i % 4) * 0.08, 0.24)}s`;
    obs.observe(el);
  });
}

/* ============================================================
   HEADER SCROLL STATE
   ============================================================ */
function initHeaderScroll(){
  const header = document.querySelector("header.site");
  if(!header) return;
  const handler = () => header.classList.toggle("scrolled", window.scrollY > 50);
  window.addEventListener("scroll", handler, { passive:true });
  handler();
}

/* ============================================================
   BACK TO TOP
   ============================================================ */
function initBackToTop(){
  const btn = document.createElement("button");
  btn.className = "back-to-top";
  btn.setAttribute("aria-label","Back to top");
  btn.innerHTML = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 15l-6-6-6 6"/></svg>`;
  document.body.appendChild(btn);
  window.addEventListener("scroll", () => btn.classList.toggle("visible", window.scrollY > 300), { passive:true });
  btn.addEventListener("click", () => { window.scrollTo({ top:0, behavior:"smooth" }); haptic(30); });
}

/* ============================================================
   NOTICE BAR CLOSE
   ============================================================ */
function initNoticeBar(){
  const bar = document.querySelector(".notice-bar");
  if(!bar) return;
  const closeBtn = document.createElement("button");
  closeBtn.className = "notice-close";
  closeBtn.setAttribute("aria-label","Dismiss");
  closeBtn.textContent = "×";
  closeBtn.addEventListener("click", () => { bar.style.display = "none"; });
  bar.appendChild(closeBtn);
}

/* ============================================================
   NAV TOGGLE (mobile)
   ============================================================ */
function initNavToggle(){
  const btn = document.querySelector(".nav-toggle");
  const nav = document.querySelector("nav.links");
  if(!btn || !nav) return;
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    haptic(20);
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    btn.setAttribute("aria-expanded","false");
    document.body.style.overflow = "";
  }));
}

/* ============================================================
   ACCORDION
   ============================================================ */
function initAccordion(){
  document.querySelectorAll(".accordion-item").forEach(item => {
    const q = item.querySelector(".q");
    const a = item.querySelector(".a");
    if(!q || !a) return;
    /* open items that have .open already (set in HTML) */
    if(item.classList.contains("open")){
      a.style.maxHeight = a.scrollHeight + "px";
    }
    q.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".accordion-item.open").forEach(other => {
        if(other !== item){
          other.classList.remove("open");
          other.querySelector(".a").style.maxHeight = null;
        }
      });
      item.classList.toggle("open", !isOpen);
      a.style.maxHeight = !isOpen ? a.scrollHeight + "px" : null;
      haptic(15);
    });
  });
}

/* ============================================================
   FORMS
   ============================================================ */
function initNewsletterForm(){
  const form = document.getElementById("newsletter-form");
  if(!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    showToast("You're subscribed — we'll notify you of new lots.");
    form.reset();
  });
}

/* ============================================================
   CATEGORY FILTER CHIPS (home page chips, if any)
   ============================================================ */
function initCategoryFilter(){
  const chips = document.querySelectorAll(".chip");
  if(!chips.length) return;
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      const cat = chip.dataset.cat;
      document.querySelectorAll("#product-grid .card").forEach(card => {
        card.style.display = (cat === "All" || card.dataset.cat === cat) ? "" : "none";
      });
    });
  });
}

/* ============================================================
   PRODUCT SEARCH (products page)
   ============================================================ */
function initProductSearch(){
  const input = document.getElementById("product-search");
  if(!input) return;
  input.addEventListener("input", () => {
    if(typeof window._rerenderProducts === "function") window._rerenderProducts();
  });
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  Cart.initBadges();
  initCartIcon();
  initNavToggle();
  initAccordion();
  initNewsletterForm();
  initCategoryFilter();
  initScrollReveal();
  initHeaderScroll();
  initBackToTop();
  initNoticeBar();
  initProductSearch();
});
