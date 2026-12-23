const PRODUCTS = [
  {id:1,name:"Comet Cabin Trolley",category:"Trolley",price:1499,mrp:2199,rating:"4.5",badge:"BEST FOR WEEKENDS",image:"https://fr.delsey.com/cdn/shop/files/delsey-comete_20plus-00304180311-01_540x.jpg?v=1718723095",size:"Cabin · 20 inch",capacity:"Approx. 35 L",material:"Hard shell",description:"A compact cabin-style hard-shell trolley reference for short trips. Check airline cabin-size rules before buying.",colors:["Pearl white","Black"],sizes:["Cabin · 20 inch","Medium · 24 inch"],tag:"Cabin travel"},
  {id:2,name:"Wave Cabin Suitcase",category:"Trolley",price:1899,mrp:2699,rating:"4.6",badge:"POPULAR PICK",image:"https://globalluggage.co.uk/cdn/shop/files/TR-0212-WH-S_6938x6938_cfdce859-5da7-4528-a1a3-ff7c6bc00ade.jpg?v=1735742594&width=1080",size:"Cabin · 20 inch",capacity:"Approx. 38 L",material:"Hard shell",description:"A clean, modern cabin suitcase reference with spinner wheels and a telescopic handle.",colors:["White","Grey"],sizes:["Cabin · 20 inch","Medium · 24 inch"],tag:"Cabin travel"},
  {id:3,name:"Mint Check-in Trolley",category:"Trolley",price:2799,mrp:3599,rating:"4.7",badge:"TRAVEL READY",image:"https://www.packeasy.ch/cdn/shop/files/Mena_small_gru_en_Seite.jpg?v=1770720681&width=1200",size:"Cabin style",capacity:"Check product listing",material:"Hard shell",description:"A mint-coloured hard-shell trolley reference. Verify exact dimensions and features with the seller.",colors:["Mint green"],sizes:["Cabin","Medium","Large"],tag:"Colourful travel"},
  {id:4,name:"Marine Travel Backpack",category:"Backpack",price:1799,mrp:2499,rating:"4.6",badge:"EVERYDAY FAVOURITE",image:"https://eu.mous.co/cdn/shop/files/NELLIEMarine.jpg?v=1766418440",size:"40 L expandable",capacity:"40–45 L",material:"Technical fabric",description:"A structured travel backpack reference with organised compartments. Confirm laptop fit and dimensions before purchase.",colors:["Marine blue"],sizes:["One size"],tag:"Travel backpack"},
  {id:5,name:"Laptop Cabin Backpack",category:"Backpack",price:999,mrp:1499,rating:"4.4",badge:"UNDER ₹1,000",image:"https://www.falconbags.com/media/catalog/product/cache/1/thumbnail/9df78eab33525d08d6e5fb8d27136e95/i/s/is0215_1.jpg",size:"Laptop backpack",capacity:"Check product listing",material:"Polyester",description:"A practical laptop backpack reference for college, office and short commutes. Check laptop dimensions before ordering.",colors:["Slate grey"],sizes:["One size"],tag:"Daily use"},
  {id:6,name:"Pine Green Weekender Duffel",category:"Duffel",price:899,mrp:1299,rating:"4.3",badge:"WEEKEND PICK",image:"https://www.skywayluggage.com/cdn/shop/files/weekenderpinegreen.jpg?v=1748897233&width=720",size:"Weekender",capacity:"Check product listing",material:"Fabric",description:"A weekender-style duffel reference for short trips and gym essentials.",colors:["Pine green"],sizes:["One size"],tag:"Weekend travel"},
  {id:7,name:"Nomad Canvas Duffel",category:"Duffel",price:1299,mrp:1799,rating:"4.5",badge:"UTILITY STYLE",image:"https://kodiakleather.com/cdn/shop/products/KL-85L-NOMAD-GRN_whitebg_1_800x800.progressive.jpg?v=1675441716",size:"Large duffel",capacity:"85 L reference",material:"Canvas & leather trim",description:"A rugged canvas duffel reference with multiple pockets. The pictured reference may be priced differently from this BagKart demo price.",colors:["Olive"],sizes:["One size"],tag:"Large duffel"},
  {id:8,name:"Adventure Travel Backpack",category:"Backpack",price:1499,mrp:1999,rating:"4.5",badge:"ADVENTURE PICK",image:"https://carrypro.in/cdn/shop/files/GG_97a7cb99-81d7-4888-8403-08b919d71e4f.jpg?v=1773930533&width=2550",size:"40 L class",capacity:"Check product listing",material:"Travel fabric",description:"A large-capacity adventure backpack reference. Verify the seller's current specifications before purchase.",colors:["Mustard"],sizes:["One size"],tag:"Adventure"},
  {id:9,name:"Three-piece Luggage Set",category:"Travel Set",price:5499,mrp:6999,rating:"4.7",badge:"FAMILY TRAVEL",image:"https://www.packeasy.ch/cdn/shop/files/Mena_small_gru_en_Seite.jpg?v=1770720681&width=1200",size:"Set · 3 sizes",capacity:"Varies by size",material:"Hard shell",description:"A luggage-set demo listing. Replace this image with a genuine three-piece set photo before publishing.",colors:["Mint green"],sizes:["3-piece set"],tag:"Family travel"}
];

const money = n => "₹" + Number(n).toLocaleString("en-IN");
const $ = id => document.getElementById(id);
let cart = JSON.parse(localStorage.getItem("bagkart-cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("bagkart-wishlist") || "[]");
let activeProduct = null;

function safeImage(img, fallback="https://placehold.co/600x500/f1f2f0/102b46?text=BagKart+Product"){
  img.onerror = () => { img.onerror = null; img.src = fallback; };
}

function getFilteredProducts(){
  const q = $("search-input").value.trim().toLowerCase();
  const cat = $("category-filter").value;
  const max = $("price-filter").value;
  let list = PRODUCTS.filter(p =>
    (!q || (p.name+" "+p.category+" "+p.tag).toLowerCase().includes(q)) &&
    (cat === "All" || p.category === cat) &&
    (max === "all" || p.price < Number(max))
  );
  const sort = $("sort-filter").value;
  if(sort==="low") list.sort((a,b)=>a.price-b.price);
  if(sort==="high") list.sort((a,b)=>b.price-a.price);
  if(sort==="name") list.sort((a,b)=>a.name.localeCompare(b.name));
  return list;
}

function renderProducts(){
  const list = getFilteredProducts();
  $("result-count").textContent = `${list.length} ${list.length===1?"product":"products"}`;
  $("active-filter-label").textContent = list.length===PRODUCTS.length ? "Showing all bags" : `Showing ${list.length} matching bags`;
  $("product-grid").innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-photo">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="product-badge">${p.badge}</span>
        <button class="wish-btn ${wishlist.includes(p.id)?"saved":""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button>
      </div>
      <div class="product-info">
        <div class="product-type">${p.category}</div>
        <h3>${p.name}</h3>
        <div class="product-meta"><span>${p.size}</span><span class="rating">★ ${p.rating}</span></div>
        <div class="product-price"><strong>${money(p.price)}</strong><span class="old-price">${money(p.mrp)}</span><span class="discount">${Math.round((1-p.price/p.mrp)*100)}% OFF</span></div>
        <div class="card-actions"><button class="view-btn" data-view="${p.id}">Quick view</button><button class="add-btn" data-add="${p.id}">Add to cart +</button></div>
      </div>
    </article>`).join("");
  $("empty-state").hidden = list.length !== 0;
  $("product-grid").hidden = list.length === 0;
  document.querySelectorAll(".product-photo img").forEach(img=>safeImage(img));
  $("clear-search").style.display = $("search-input").value ? "block" : "none";
}

function persist(){
  localStorage.setItem("bagkart-cart",JSON.stringify(cart));
  localStorage.setItem("bagkart-wishlist",JSON.stringify(wishlist));
}

function toast(message){
  $("toast").textContent=message;
  $("toast").classList.add("show");
  clearTimeout(toast.timer);
  toast.timer=setTimeout(()=>$("toast").classList.remove("show"),2200);
}

function addToCart(id, options={}){
  const p=PRODUCTS.find(x=>x.id===id);
  const existing=cart.find(x=>x.id===id && x.size===(options.size||p.sizes[0]) && x.color===(options.color||p.colors[0]));
  if(existing) existing.qty++;
  else cart.push({id,qty:1,size:options.size||p.sizes[0],color:options.color||p.colors[0]});
  persist();renderCart();toast(`${p.name} added to cart`);
}

function changeQty(index,delta){
  cart[index].qty+=delta;
  if(cart[index].qty<=0)cart.splice(index,1);
  persist();renderCart();
}
function removeCartItem(index){cart.splice(index,1);persist();renderCart();toast("Item removed from cart");}

function cartTotal(){return cart.reduce((sum,item)=>sum+PRODUCTS.find(p=>p.id===item.id).price*item.qty,0);}
function renderCart(){
  const count=cart.reduce((s,i)=>s+i.qty,0), total=cartTotal();
  $("cart-count").textContent=count;$("drawer-cart-count").textContent=`(${count})`;
  $("cart-subtotal").textContent=money(total);$("checkout-total").textContent=money(total);
  $("cart-items").innerHTML=cart.length?cart.map((item,index)=>{
    const p=PRODUCTS.find(x=>x.id===item.id);
    return `<div class="drawer-product"><img src="${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><small>${item.size} · ${item.color}</small><p>${money(p.price)}</p><div class="qty-control"><button data-qty="${index}" data-delta="-1">−</button><span>${item.qty}</span><button data-qty="${index}" data-delta="1">+</button></div><button class="remove-item" data-remove="${index}">Remove</button></div><b>${money(p.price*item.qty)}</b></div>`;
  }).join(""):`<div class="drawer-empty"><b>🛒</b>Your cart is waiting for its first bag.<br>Explore the collection to get started.</div>`;
  const progress=Math.min(total/1499*100,100);
  $("delivery-progress").style.width=progress+"%";
  $("delivery-copy").textContent=total>=1499?"You've unlocked free delivery!":`Add ${money(1499-total)} more for free delivery`;
  document.querySelectorAll(".drawer-product img").forEach(img=>safeImage(img));
}

function renderWishlist(){
  $("wishlist-count").textContent=wishlist.length;
  const items=PRODUCTS.filter(p=>wishlist.includes(p.id));
  $("wishlist-items").innerHTML=items.length?items.map(p=>`<div class="drawer-product"><img src="${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><small>${p.category}</small><p>${money(p.price)}</p><button class="remove-item" data-unwish="${p.id}">Remove</button></div><button class="wish-btn saved" data-unwish="${p.id}">♥</button></div>`).join(""):`<div class="drawer-empty"><b>♡</b>No saved bags yet.<br>Tap the heart on a product to save it here.</div>`;
  document.querySelectorAll("#wishlist-items img").forEach(img=>safeImage(img));
}

function toggleWishlist(id){
  wishlist.includes(id)?wishlist=wishlist.filter(x=>x!==id):wishlist.push(id);
  persist();renderProducts();renderWishlist();
  toast(wishlist.includes(id)?"Added to wishlist":"Removed from wishlist");
}

function openDrawer(which){
  closeModal();$("scrim").classList.add("show");
  $("cart-drawer").classList.toggle("open",which==="cart");
  $("wishlist-drawer").classList.toggle("open",which==="wishlist");
  document.body.style.overflow="hidden";
}
function closeDrawers(){
  $("scrim").classList.remove("show");
  $("cart-drawer").classList.remove("open");$("wishlist-drawer").classList.remove("open");
  document.body.style.overflow="";
}
function openProduct(id){
  activeProduct=PRODUCTS.find(p=>p.id===id);
  const p=activeProduct;
  $("product-modal-content").innerHTML=`
    <div class="product-detail">
      <div class="detail-image"><img src="${p.image}" alt="${p.name}"></div>
      <div class="detail-copy"><div class="eyebrow">${p.category} / BAGKART EDIT</div><h2>${p.name}</h2><div class="rating">★ ${p.rating} <span class="muted"> · Sample display rating</span></div><div class="detail-price">${money(p.price)} <span class="old-price">${money(p.mrp)}</span></div><p>${p.description}</p>
      <div class="detail-options"><label>Choose colour</label><div class="swatches">${p.colors.map((c,i)=>`<button class="swatch ${i===0?"selected":""}" data-color="${c}">${c}</button>`).join("")}</div></div>
      <div class="detail-options"><label>Choose size / style</label><select class="detail-select" id="detail-size">${p.sizes.map(s=>`<option>${s}</option>`).join("")}</select></div>
      <div class="detail-specs"><span>📦 ${p.capacity}</span><span>◈ ${p.material}</span></div>
      <button class="btn btn-primary btn-full" id="detail-add">Add to cart — ${money(p.price)}</button>
      <p class="muted">Demo listing: verify the actual product, price, size and seller details before purchase.</p></div>
    </div>`;
  safeImage($("product-modal-content").querySelector("img"));
  $("product-modal").classList.add("show");document.body.style.overflow="hidden";
}
function closeModal(){$("product-modal").classList.remove("show");document.body.style.overflow="";}
function closeCheckout(){$("checkout-modal").classList.remove("show");document.body.style.overflow="";}

$("product-grid").addEventListener("click",e=>{
  const view=e.target.closest("[data-view]"),add=e.target.closest("[data-add]"),wish=e.target.closest("[data-wish]");
  if(view)openProduct(Number(view.dataset.view));
  if(add)addToCart(Number(add.dataset.add));
  if(wish)toggleWishlist(Number(wish.dataset.wish));
});
$("cart-items").addEventListener("click",e=>{
  const qty=e.target.closest("[data-qty]"),remove=e.target.closest("[data-remove]");
  if(qty)changeQty(Number(qty.dataset.qty),Number(qty.dataset.delta));
  if(remove)removeCartItem(Number(remove.dataset.remove));
});
$("wishlist-items").addEventListener("click",e=>{const b=e.target.closest("[data-unwish]");if(b)toggleWishlist(Number(b.dataset.unwish));});
$("product-modal-content").addEventListener("click",e=>{
  const sw=e.target.closest("[data-color]");
  if(sw){document.querySelectorAll(".swatch").forEach(x=>x.classList.remove("selected"));sw.classList.add("selected");}
  if(e.target.id==="detail-add"){
    const color=document.querySelector(".swatch.selected")?.dataset.color||activeProduct.colors[0];
    addToCart(activeProduct.id,{color,size:$("detail-size").value});closeModal();
  }
});

["search-input","category-filter","price-filter","sort-filter"].forEach(id=>$(id).addEventListener(id==="search-input"?"input":"change",renderProducts));
$("clear-search").addEventListener("click",()=>{$("search-input").value="";renderProducts();});
function resetFilters(){$("search-input").value="";$("category-filter").value="All";$("price-filter").value="all";$("sort-filter").value="featured";renderProducts();}
$("reset-filters").addEventListener("click",resetFilters);$("empty-reset").addEventListener("click",resetFilters);
document.querySelectorAll(".category-card").forEach(btn=>btn.addEventListener("click",()=>{$("category-filter").value=btn.dataset.category;renderProducts();$("shop").scrollIntoView({behavior:"smooth"});}));

$("cart-open").addEventListener("click",()=>openDrawer("cart"));
$("wishlist-open").addEventListener("click",()=>openDrawer("wishlist"));
$("scrim").addEventListener("click",closeDrawers);
document.querySelectorAll("[data-close-drawer]").forEach(b=>b.addEventListener("click",closeDrawers));
document.querySelectorAll("[data-close-modal]").forEach(b=>b.addEventListener("click",closeModal));
document.querySelectorAll("[data-close-checkout]").forEach(b=>b.addEventListener("click",closeCheckout));
$("checkout-open").addEventListener("click",()=>{
  if(!cart.length){toast("Your cart is empty");return;}
  closeDrawers();$("checkout-modal").classList.add("show");$("checkout-total").textContent=money(cartTotal());document.body.style.overflow="hidden";
});
$("checkout-form").addEventListener("submit",e=>{
  e.preventDefault();
  const orderId="BK"+Math.floor(100000+Math.random()*900000);
  const name=$("customer-name").value.trim();
  alert(`Thank you, ${name}!\nDemo order ID: ${orderId}\nOrder total: ${money(cartTotal())}\n\nThis is a frontend demonstration only. No order or payment was sent to a store.`);
  cart=[];persist();renderCart();closeCheckout();e.target.reset();toast("Demo order completed");
});
$("menu-toggle").addEventListener("click",()=>$("main-nav").classList.toggle("show"));
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>$("main-nav").classList.remove("show")));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeDrawers();closeModal();closeCheckout();}});
renderProducts();renderCart();renderWishlist();
