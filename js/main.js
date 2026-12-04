/* Shared site behavior: age-gate enforcement, nav, toast, misc. */

const AGE_KEY = "psc_age_verified";

function isAgeVerified(){
  return sessionStorage.getItem(AGE_KEY) === "yes";
}

/* Call on every page except index.html (the gate itself). */
function enforceAgeGate(){
  if(!isAgeVerified()){
    const ret = encodeURIComponent(location.pathname.replace(/^\//,"") + location.search);
    location.replace(`index.html?return=${ret}`);
  }
}

function initNavToggle(){
  const btn = document.querySelector(".nav-toggle");
  const nav = document.querySelector("nav.links");
  if(!btn || !nav) return;
  btn.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
}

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
  t._timer = setTimeout(() => t.classList.remove("show"), 3200);
}

function initAccordion(){
  document.querySelectorAll(".accordion-item").forEach(item => {
    const q = item.querySelector(".q");
    const a = item.querySelector(".a");
    q.addEventListener("click", () => {
      const open = item.classList.contains("open");
      document.querySelectorAll(".accordion-item.open").forEach(other => {
        if(other !== item){
          other.classList.remove("open");
          other.querySelector(".a").style.maxHeight = null;
        }
      });
      item.classList.toggle("open", !open);
      a.style.maxHeight = !open ? a.scrollHeight + "px" : null;
    });
  });
}

function initNewsletterForm(){
  const form = document.getElementById("newsletter-form");
  if(!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    showToast("Thanks for subscribing! (demo form — wire this up to your email provider)");
    form.reset();
  });
}

function initContactForm(){
  const form = document.getElementById("contact-form");
  if(!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    showToast("Message sent! (demo form — wire this up to your email/CRM)");
    form.reset();
  });
}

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

document.addEventListener("DOMContentLoaded", () => {
  initNavToggle();
  initAccordion();
  initNewsletterForm();
  initContactForm();
  initCategoryFilter();
});
