// API base URL
const API_BASE = 'http://localhost:8000';

// Load cart on page load
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
});

async function loadCart() {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user) {
    document.getElementById('cart-items').innerHTML = '<p>Please login to view your cart.</p>';
    document.getElementById('cart-total').textContent = '0.00';
    return;
  }
  try {
    const response = await fetch(`${API_BASE}/cart/${user.email}`);
    const cart = await response.json();
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    cartItems.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
      cartItems.innerHTML = '<p>Your cart is empty.</p>';
      cartTotal.textContent = '0.00';
      return;
    }

    cart.forEach((item, index) => {
      total += item.price;
      const itemDiv = `
        <div class="card mb-3">
          <div class="row g-0">
            <div class="col-md-4">
              <img src="${item.image}" class="img-fluid rounded-start" alt="${item.name}">
            </div>
            <div class="col-md-8">
              <div class="card-body">
                <h5 class="card-title">${item.name}</h5>
                <p class="card-text">$${item.price}</p>
                <button class="btn btn-danger" onclick="removeFromCart(${index})">Remove</button>
              </div>
            </div>
          </div>
        </div>
      `;
      cartItems.innerHTML += itemDiv;
    });

    cartTotal.textContent = total.toFixed(2);
  } catch (error) {
    console.error('Error loading cart:', error);
  }
}

async function removeFromCart(index) {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user) return;
  try {
    const response = await fetch(`${API_BASE}/cart/${user.email}/${index}`, {
      method: 'DELETE'
    });
    if (response.ok) {
      loadCart();
    }
  } catch (error) {
    console.error('Error removing from cart:', error);
  }
}

async function checkout() {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user) {
    alert('Please login first!');
    return;
  }
  try {
    const response = await fetch(`${API_BASE}/checkout/${user.email}`, {
      method: 'POST'
    });
    const result = await response.json();
    if (response.ok) {
      alert(`Order placed! Order ID: ${result.order_id}`);
      loadCart();
    } else {
      alert(result.error);
    }
  } catch (error) {
    console.error('Error during checkout:', error);
  }
}