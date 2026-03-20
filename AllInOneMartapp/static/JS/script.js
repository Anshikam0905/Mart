/*
  Minimal static app logic:
  - seed demo products & categories
  - render pages based on filename
  - simple in-memory cart (localStorage)
*/

(() => {
  // Demo data
  const categories = [
    { id: 'cat-groceries', name: 'Grocery' },
    { id: 'cat-electronics', name: 'Electronics' },
    { id: 'cat-fashion', name: 'Fashion' },
    { id: 'cat-home', name: 'Home & Living' }
  ];

  const products = [
    { id: 'p1', name: 'Organic Apples (1kg)', category: 'cat-groceries', price: 199, image: 'https://via.placeholder.com/600x400?text=Apples', description: 'Fresh organic apples.' , stock: 20},
    { id: 'p2', name: 'Wireless Headphones', category: 'cat-electronics', price: 2599, image: 'https://via.placeholder.com/600x400?text=Headphones', description: 'Noise cancelling headphones.', stock: 10},
    { id: 'p3', name: 'Denim Jacket', category: 'cat-fashion', price: 1499, image: 'https://via.placeholder.com/600x400?text=Jacket', description: 'Classic denim jacket.', stock: 6},
    { id: 'p4', name: 'Ceramic Vase', category: 'cat-home', price: 799, image: 'https://via.placeholder.com/600x400?text=Vase', description: 'Handmade ceramic vase.', stock: 12},
    { id: 'p5', name: 'Olive Oil (500ml)', category: 'cat-groceries', price: 499, image: 'https://via.placeholder.com/600x400?text=Olive+Oil', description: 'Extra virgin olive oil.', stock: 30},
    { id: 'p6', name: 'Smart Watch', category: 'cat-electronics', price: 3499, image: 'https://via.placeholder.com/600x400?text=Smart+Watch', description: 'Fitness tracker + notifications.', stock: 9},
  ];

  // storage helpers
  const getCart = () => JSON.parse(localStorage.getItem('cart_demo') || '[]');
  const setCart = (c) => localStorage.setItem('cart_demo', JSON.stringify(c));
  const addToCart = (productId, qty=1) => {
    const cart = getCart();
    const existing = cart.find(i => i.id === productId);
    if(existing) existing.qty += qty;
    else cart.push({ id: productId, qty });
    setCart(cart);
    updateCartCount();
  };
  const removeFromCart = (productId) => {
    const cart = getCart().filter(i => i.id !== productId);
    setCart(cart);
    updateCartCount();
    renderCart();
  };

  // UI helpers
  window.updateCartCount = function(){
    const count = getCart().reduce((s,i) => s + i.qty, 0);
    document.querySelectorAll('[id^="cartCount"]').forEach(el => el.textContent = count);
    const badge = document.getElementById('cartCount');
    if(badge) badge.textContent = count;
  };

  // page rendering
  function renderHome(){
    const grid = document.getElementById('productGrid');
    if(!grid) return;
    grid.innerHTML = '';
    products.forEach(p => {
      const col = document.createElement('div'); col.className = 'col-sm-6 col-md-4 col-lg-3';
      col.innerHTML = `
        <div class="card product-card h-100 shadow-sm">
          <img src="${p.image}" class="card-img-top" alt="${escapeHtml(p.name)}">
          <div class="card-body d-flex flex-column">
            <h6 class="card-title"><a href="product.html?id=${p.id}" class="stretched-link text-decoration-none">${escapeHtml(p.name)}</a></h6>
            <p class="mb-2 text-muted small">${getCategoryName(p.category)}</p>
            <div class="mt-auto d-flex justify-content-between align-items-center">
              <div class="fw-bold">₹${p.price}</div>
              <button class="btn btn-sm btn-primary" onclick="location.href='product.html?id=${p.id}'">View</button>
            </div>
          </div>
        </div>
      `;
      grid.appendChild(col);
    });
  }

  function renderCategories(){
    const grid = document.getElementById('categoriesGrid');
    if(!grid) return;
    grid.innerHTML = '';
    categories.forEach(c => {
      const col = document.createElement('div'); col.className = 'col-6 col-md-3';
      col.innerHTML = `
        <a href="category.html?cat=${c.id}" class="card text-center p-3 text-decoration-none h-100 shadow-sm category-card">
          <div class="fw-semibold">${escapeHtml(c.name)}</div>
          <div class="text-muted small">${products.filter(p => p.category === c.id).length} products</div>
        </a>
      `;
      grid.appendChild(col);
    });
  }

  function renderCategoryPage(){
    const params = new URLSearchParams(location.search);
    const catId = params.get('cat');
    const cat = categories.find(c => c.id === catId) || categories[0];
    if(!cat) return;
    document.getElementById('categoryTitle').textContent = cat.name;
    document.getElementById('categorySubtitle').textContent = `Browse products in ${cat.name}`;
    const target = document.getElementById('categoryProducts');
    target.innerHTML = '';
    const catProducts = products.filter(p => p.category === cat.id);
    if(catProducts.length === 0){
      target.innerHTML = '<div class="col-12"><p class="text-muted">No products in this category yet.</p></div>';
      return;
    }
    catProducts.forEach(p => {
      const col = document.createElement('div'); col.className = 'col-sm-6 col-md-4 col-lg-3';
      col.innerHTML = `
        <div class="card product-card h-100 shadow-sm">
          <img src="${p.image}" class="card-img-top" alt="${escapeHtml(p.name)}">
          <div class="card-body d-flex flex-column">
            <h6 class="card-title"><a href="product.html?id=${p.id}" class="stretched-link text-decoration-none">${escapeHtml(p.name)}</a></h6>
            <div class="mt-auto d-flex justify-content-between align-items-center">
              <div class="fw-bold">₹${p.price}</div>
              <button class="btn btn-sm btn-primary" onclick="location.href='product.html?id=${p.id}'">View</button>
            </div>
          </div>
        </div>
      `;
      target.appendChild(col);
    });
  }

  function renderProductPage(){
    const params = new URLSearchParams(location.search);
    const id = params.get('id') || products[0].id;
    const p = products.find(x => x.id === id);
    if(!p) return;
    const wrap = document.getElementById('productImageWrap');
    wrap.innerHTML = `<img src="${p.image}" class="img-fluid rounded shadow-sm" alt="${escapeHtml(p.name)}">`;
    document.getElementById('productName').textContent = p.name;
    document.getElementById('productCategory').textContent = getCategoryName(p.category);
    document.getElementById('productCategory').href = 'category.html?cat=' + p.category;
    document.getElementById('productPrice').textContent = '₹' + p.price;
    document.getElementById('productDesc').textContent = p.description;
    document.getElementById('productStock').textContent = p.stock;
    window.addToCartFromProduct = function(){
      const qty = Math.max(1, parseInt(document.getElementById('qtyInput').value || 1));
      addToCart(p.id, qty);
      alert('Added to cart');
    };
  }

  function renderCart(){
    const area = document.getElementById('cartArea');
    if(!area) return;
    const cart = getCart();
    if(cart.length === 0){
      area.innerHTML = `<p class="text-muted">Your cart is empty.</p><a class="btn btn-outline-primary" href="index.html">Continue shopping</a>`;
      document.getElementById('checkoutBtn')?.classList.add('disabled');
      document.getElementById('cartTotal').textContent = '0.00';
      updateCartCount();
      return;
    }
    const rows = cart.map(item => {
      const p = products.find(x => x.id === item.id);
      const line = (p.price * item.qty).toFixed(2);
      return `
        <tr>
          <td>
            <div class="d-flex align-items-center">
              <img src="${p.image}" width="64" class="me-3 rounded" alt="">
              <div>${escapeHtml(p.name)}</div>
            </div>
          </td>
          <td>₹${p.price}</td>
          <td>${item.qty}</td>
          <td>₹${line}</td>
          <td><button class="btn btn-sm btn-danger" onclick="removeFromCart('${p.id}')">Remove</button></td>
        </tr>
      `;
    }).join('');
    const total = cart.reduce((s,i) => {
      const p = products.find(x => x.id === i.id); return s + p.price * i.qty;
    }, 0).toFixed(2);
    area.innerHTML = `
      <div class="table-responsive">
        <table class="table align-middle">
          <thead>
            <tr><th>Product</th><th>Price</th><th>Qty</th><th>Line total</th><th></th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
    document.getElementById('cartTotal').textContent = total;
    document.getElementById('checkoutBtn')?.classList.remove('disabled');
    updateCartCount();
  }

  window.placeOrder = function(){
    const cart = getCart();
    if(cart.length === 0){ alert('Cart empty'); return; }
    const name = document.getElementById('fullName').value.trim();
    const addr = document.getElementById('address').value.trim();
    const phone = document.getElementById('phone').value.trim();
    if(!name || !addr || !phone){ alert('Please complete form'); return; }
    // simulate order
    localStorage.removeItem('cart_demo');
    updateCartCount();
    document.getElementById('orderSuccess').classList.remove('d-none');
    document.getElementById('orderSuccess').textContent = `Thank you ${name}! Your order has been placed.`;
    renderOrderSummary();
  };

  function renderOrderSummary(){
    const list = document.getElementById('orderSummary');
    if(!list) return;
    const cart = getCart(); // after placeOrder it's empty - for demo we will read a snapshot or empty
    if(cart.length === 0){
      list.innerHTML = `<li class="list-group-item">No items (demo)</li>`;
      document.getElementById('orderTotal').textContent = '0.00';
      return;
    }
  }

  function renderCheckoutSummary(){
    const cart = getCart();
    const list = document.getElementById('orderSummary');
    if(!list) return;
    list.innerHTML = '';
    let total = 0;
    cart.forEach(i => {
      const p = products.find(x => x.id === i.id);
      const line = (p.price * i.qty).toFixed(2);
      total += p.price * i.qty;
      const li = document.createElement('li');
      li.className = 'list-group-item d-flex justify-content-between align-items-center';
      li.innerHTML = `${escapeHtml(p.name)} <span>₹${line}</span>`;
      list.appendChild(li);
    });
    document.getElementById('orderTotal').textContent = total.toFixed(2);
  }

  // search/filter
  window.filterProducts = function(){
    const q = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
    const grid = document.getElementById('productGrid');
    if(!grid) return;
    grid.querySelectorAll('.card').forEach(card => {
      const name = card.querySelector('.card-title')?.textContent?.toLowerCase() || '';
      card.parentElement.style.display = name.includes(q) ? '' : 'none';
    });
  };

  // small helpers
  function getCategoryName(catId){ return (categories.find(c=>c.id===catId)||{name:'Unknown'}).name; }
  function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

  // bootstrap global access for remove
  window.removeFromCart = removeFromCart;

  // initialize page-specific renderers
  function init(){
    updateCartCount();
    const page = document.location.pathname.split('/').pop() || 'index.html';
    if(page === '' || page.endsWith('index.html')) renderHome();
    if(page === 'categories.html') renderCategories();
    if(page === 'category.html') renderCategoryPage();
    if(page === 'product.html') renderProductPage();
    if(page === 'cart.html') renderCart();
    if(page === 'checkout.html') { renderCart(); renderCheckoutSummary(); }
  }

  // run
  document.addEventListener('DOMContentLoaded', init);
})();
