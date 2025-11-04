const PRODUCTS = [
  {id:1,title:"Classic Watch",price:1299,desc:"Minimal analog watch",color:"#fbe8e6"},
  {id:2,title:"Canvas Sneakers",price:1899,desc:"Comfortable everyday shoes",color:"#e8f9fb"},
  {id:3,title:"Leather Wallet",price:799,desc:"Slim bifold wallet",color:"#fff3e0"},
  {id:4,title:"Wireless Earbuds",price:2499,desc:"Low-latency audio",color:"#eef7fa"},
  {id:5,title:"Backpack",price:2199,desc:"Water-resistant backpack",color:"#f3f7e6"},
  {id:6,title:"Sunglasses",price:999,desc:"UV-protected lenses",color:"#f0eef7"},
  {id:7,title:"Desk Lamp",price:599,desc:"Adjustable LED lamp",color:"#fff2f8"},
  {id:8,title:"Coffee Mug",price:299,desc:"Ceramic 350ml",color:"#f7fff1"},
  {id:9,title:"Notebook",price:199,desc:"Hardcover, 200 pages",color:"#f8fbff"}
];

function q(sel){return document.querySelector(sel)}
function qs(sel){return Array.from(document.querySelectorAll(sel))}

function loadProducts(){
  // If products stored in localStorage use them, else use default
  if(!localStorage.getItem('mini_products')){
    localStorage.setItem('mini_products', JSON.stringify(PRODUCTS));
  }
  renderProducts('');
}

function renderProducts(filter=''){
  const list = JSON.parse(localStorage.getItem('mini_products')||'[]');
  const out = document.getElementById('products');
  if(!out) return;
  const f = filter.trim().toLowerCase();
  const filtered = list.filter(p => (p.title+p.desc).toLowerCase().includes(f));
  out.innerHTML = filtered.map(p => productCard(p)).join('\n');
  // attach listeners
  qs('.add-btn').forEach(btn=>{
    btn.onclick = (e)=>{
      const id = Number(btn.dataset.id);
      addToCart(id);
    };
  });
}

function productCard(p){
  const img = svgDataURI(p.title, p.color);
  return `<article class="card">
    <div class="prod-image" style="background:${p.color}">
      <img src="${img}" alt="${p.title}" style="max-width:60%;height:auto"/>
    </div>
    <h3 class="prod-title">${p.title}</h3>
    <p class="prod-desc">${p.desc}</p>
    <div class="prod-row">
      <div class="price">₹${p.price.toFixed(2)}</div>
      <button class="btn add-btn" data-id="${p.id}">Add</button>
    </div>
  </article>`;
}

function svgDataURI(text, bg){
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='200'>
    <rect rx='12' width='100%' height='100%' fill='${bg}' />
    <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='22' fill='#222' font-family='Arial'>${text}</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

/* CART logic */
function getCart(){ return JSON.parse(localStorage.getItem('mini_cart')||'[]'); }
function saveCart(c){ localStorage.setItem('mini_cart', JSON.stringify(c)); updateCartCount(); }

function addToCart(id){
  const products = JSON.parse(localStorage.getItem('mini_products')||'[]');
  const p = products.find(x=>x.id===id);
  if(!p) return alert('Product not found');
  const cart = getCart();
  const existing = cart.find(x=>x.id===id);
  if(existing){ existing.qty += 1; } else { cart.push({id:p.id,title:p.title,price:p.price,qty:1}); }
  saveCart(cart);
  alert(p.title + ' added to cart');
}

function updateCartCount(){
  const c = getCart();
  const count = c.reduce((s,i)=>s+i.qty,0);
  const el = document.getElementById('cart-count');
  if(el) el.textContent = count;
}

/* Cart page rendering */
function renderCartPage(){
  const container = document.getElementById('cart-items');
  if(!container) return;
  const cart = getCart();
  if(cart.length===0){
    container.innerHTML = '<p>Your cart is empty. <a href="index.html">Continue shopping</a></p>';
    document.getElementById('cart-total').textContent = '0.00';
    updateCartCount();
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div style="width:84px;height:64px;border-radius:8px;background:#fff;display:flex;align-items:center;justify-content:center">
        <div style="font-weight:700">${item.title.split(' ')[0]}</div>
      </div>
      <div class="meta">
        <div style="font-weight:700">${item.title}</div>
        <div style="color:#666">₹${item.price.toFixed(2)}</div>
      </div>
      <div class="qty-controls">
        <button onclick="changeQty(${item.id}, -1)">−</button>
        <div>${item.qty}</div>
        <button onclick="changeQty(${item.id}, 1)">+</button>
      </div>
      <div style="width:90px;text-align:right">₹${(item.price*item.qty).toFixed(2)}</div>
      <div><button onclick="removeItem(${item.id})" style="border:none;background:transparent;cursor:pointer;color:#c33">Remove</button></div>
    </div>
  `).join('\n');
  document.getElementById('cart-total').textContent = cart.reduce((s,i)=>s+i.price*i.qty,0).toFixed(2);
  updateCartCount();
}

function changeQty(id, delta){
  const cart = getCart();
  const item = cart.find(x=>x.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty<=0) {
    const idx = cart.findIndex(x=>x.id===id);
    cart.splice(idx,1);
  }
  saveCart(cart);
  renderCartPage();
}

function removeItem(id){
  const cart = getCart().filter(x=>x.id!==id);
  saveCart(cart);
  renderCartPage();
}

// Expose some functions to global (cart page buttons rely on them)
window.changeQty = changeQty;
window.removeItem = removeItem;
window.renderProducts = renderProducts;
window.renderCartPage = renderCartPage;
window.loadProducts = loadProducts;
window.updateCartCount = updateCartCount;
