
const translations={
tr:{search:"Ürün, mağaza veya kategori ara...",login:"Giriş Yap",signup:"Üye Ol",categories:"Kategoriler",deals:"Fırsatlar",stores:"Mağazalar",blog:"Blog",help:"Yardım",shop:"Alışverişe Başla",openStore:"Mağaza Aç",popular:"Popüler Kategoriler",featured:"Öne Çıkan Ürünler",all:"Tümünü Gör",cart:"Sepet",dashboard:"Hesabım",seller:"Satıcı Paneli"},
en:{search:"Search products, stores or categories...",login:"Log in",signup:"Sign up",categories:"Categories",deals:"Deals",stores:"Stores",blog:"Blog",help:"Help",shop:"Start Shopping",openStore:"Open a Store",popular:"Popular Categories",featured:"Featured Products",all:"View All",cart:"Cart",dashboard:"My Account",seller:"Seller Center"},
de:{search:"Produkte, Shops oder Kategorien suchen...",login:"Anmelden",signup:"Registrieren",categories:"Kategorien",deals:"Angebote",stores:"Shops",blog:"Blog",help:"Hilfe",shop:"Jetzt einkaufen",openStore:"Shop eröffnen",popular:"Beliebte Kategorien",featured:"Empfohlene Produkte",all:"Alle anzeigen",cart:"Warenkorb",dashboard:"Mein Konto",seller:"Verkäuferbereich"},
fr:{search:"Rechercher des produits, boutiques ou catégories...",login:"Connexion",signup:"Créer un compte",categories:"Catégories",deals:"Offres",stores:"Boutiques",blog:"Blog",help:"Aide",shop:"Commencer les achats",openStore:"Ouvrir une boutique",popular:"Catégories populaires",featured:"Produits en vedette",all:"Tout voir",cart:"Panier",dashboard:"Mon compte",seller:"Espace vendeur"}};

function setLang(lang){
 localStorage.setItem("creativeLang",lang);document.documentElement.lang=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(translations[lang]?.[k])el.textContent=translations[lang][k]});
 document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{const k=el.dataset.i18nPlaceholder;if(translations[lang]?.[k])el.placeholder=translations[lang][k]});
 const s=document.querySelector("#language");if(s)s.value=lang;
}
function initLang(){setLang(localStorage.getItem("creativeLang")||"tr")}
function addCart(name,price){let c=JSON.parse(localStorage.getItem("creativeCart")||"[]");c.push({name,price});localStorage.setItem("creativeCart",JSON.stringify(c));updateCart();alert("Ürün sepete eklendi.")}
function updateCart(){const c=JSON.parse(localStorage.getItem("creativeCart")||"[]");document.querySelectorAll("[data-cart-count]").forEach(e=>e.textContent=c.length)}

function futuristicInteractions(){
 const header=document.querySelector(".header");
 window.addEventListener("scroll",()=>{if(header)header.style.boxShadow=scrollY>8?"0 10px 35px rgba(7,26,56,.10)":"none"},{passive:true});

 document.querySelectorAll(".card,.cat,.store").forEach(el=>{
   el.addEventListener("mousemove",e=>{
     if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
     const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
     el.style.transform=`translateY(-6px) perspective(800px) rotateX(${y*-1.5}deg) rotateY(${x*1.5}deg)`;
   });
   el.addEventListener("mouseleave",()=>el.style.transform="");
 });
}
document.addEventListener("DOMContentLoaded",()=>{initLang();updateCart();futuristicInteractions()});


/* Creative Marketplace V3 interactions */
document.addEventListener("DOMContentLoaded", () => {
  const wrap = document.querySelector(".mega-wrap");
  const trigger = document.querySelector(".mega-trigger");
  const tabs = document.querySelectorAll(".mega-tab");
  const panels = document.querySelectorAll(".mega-panel");

  const closeMega = () => {
    if (!wrap) return;
    wrap.classList.remove("open");
    trigger?.setAttribute("aria-expanded","false");
  };
  trigger?.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = wrap.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(open));
  });
  tabs.forEach(tab => tab.addEventListener("mouseenter", () => {
    const id = tab.dataset.mega;
    tabs.forEach(t => t.classList.toggle("active", t === tab));
    panels.forEach(p => p.classList.toggle("active", p.dataset.panel === id));
  }));
  document.addEventListener("click", e => {
    if (wrap && !wrap.contains(e.target)) closeMega();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeMega();
  });

  document.querySelectorAll(".add-cart").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.classList.add("added");
      btn.textContent = "✓ Sepete Eklendi";
      setTimeout(() => {
        btn.classList.remove("added");
        btn.textContent = "Sepete Ekle";
      }, 1600);
    });
  });

  const search = document.querySelector(".search input");
  if (search) {
    const suggestions = document.createElement("div");
    suggestions.className = "search-suggestions";
    suggestions.innerHTML = `
      <div class="suggest-head">Hızlı keşfet</div>
      <a href="category.html"><span>⌕</span> iphone</a>
      <a href="category.html"><span>⌕</span> kadın giyim</a>
      <a href="category.html"><span>⌕</span> kulaklık</a>
      <a href="stores.html"><span>◈</span> mağaza ara</a>`;
    search.parentElement.appendChild(suggestions);
    search.addEventListener("focus", () => search.parentElement.classList.add("search-open"));
    search.addEventListener("input", () => search.parentElement.classList.toggle("search-has-text", search.value.length > 0));
    document.addEventListener("click", e => {
      if (!search.parentElement.contains(e.target)) search.parentElement.classList.remove("search-open");
    });
  }
});
