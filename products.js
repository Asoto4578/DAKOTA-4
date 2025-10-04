// API base URL
const API_BASE = 'http://localhost:8000';

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
});

async function loadProducts() {
  try {
    const response = await fetch(`${API_BASE}/products`);
    const products = await response.json();
    const productsList = document.getElementById('products-list');
    products.forEach(product => {
      const productCard = `
        <div class="col-md-4 mb-4">
          <div class="card">
            <img src="${product.image}" class="card-img-top" alt="${product.name}">
            <div class="card-body">
              <h5 class="card-title">${product.name}</h5>
              <p class="card-text">$${product.price}</p>
              <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
          </div>
        </div>
      `;
      productsList.innerHTML += productCard;
    });
  } catch (error) {
    console.error('Error loading products:', error);
  }
}

async function addToCart(productId) {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user) {
    alert('Please login first!');
    window.location.href = 'login.html';
    return;
  }
  try {
    const response = await fetch(`${API_BASE}/cart/${user.email}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ product_id: productId })
    });
    const result = await response.json();
    if (response.ok) {
      alert('Added to cart!');
    } else {
      alert(result.error);
    }
  } catch (error) {
    console.error('Error adding to cart:', error);
  }
}