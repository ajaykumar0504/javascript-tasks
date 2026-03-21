let allProducts = [];
let cart = [];

let productContainer = document.getElementById('product-container');
let cartCount = document.getElementById('cart-count');
let searchInput = document.getElementById('search-input');
let categoryFilter = document.getElementById('category-filter');

function fetchProducts() {
    fetch('https://fakestoreapi.com/products')
        .then(res => {
            if (!res.ok) throw new Error('Failed to fetch data');
            return res.json();
        })
        .then(data => {
            allProducts = data;
            displayProducts(allProducts);
        })
        .catch(err => {
            productContainer.innerHTML = `<p class="error">Error: ${err.message}</p>`;
        });
}

function displayProducts(products) {
    if (products.length === 0) {
        productContainer.innerHTML = '<p>No products found.</p>';
        return;
    }

    productContainer.innerHTML = products.map(product => `
        <div class="card">
            <img src="${product.image}" alt="${product.title}">
            <div class="category">${product.category}</div>
            <h3>${product.title.substring(0, 50)}...</h3>
            <div class="price">$${product.price}</div>
            <div class="rating">⭐ ${product.rating.rate} (${product.rating.count})</div>
            <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `).join('');
}

function filterProducts() {
    let searchTerm = searchInput.value.toLowerCase();
    let category = categoryFilter.value;

    let filtered = allProducts.filter(p => {
        let matchesSearch = p.title.toLowerCase().includes(searchTerm) || 
                              p.category.toLowerCase().includes(searchTerm);
        let matchesCategory = category === 'all' || p.category === category;
        return matchesSearch && matchesCategory;
    });

    displayProducts(filtered);
}

searchInput.addEventListener('input', filterProducts);
categoryFilter.addEventListener('change', filterProducts);


function sortProducts(order) {
    let sorted = [...allProducts].sort((a, b) => {
        return order === 'low' ? a.price - b.price : b.price - a.price;
    });
    displayProducts(sorted);
}


function addToCart(id) {
    let product = allProducts.find(p => p.id === id);
    let existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
}

function updateCartUI() {
    cartCount.innerText = cart.length;

    let cartItemsContainer = document.getElementById('cart-items');
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <strong>${item.title.substring(0, 20)}...</strong><br>
                $${item.price} x ${item.quantity}
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');

    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cart-total').innerText = `Total: $${total.toFixed(2)}`;
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}


function toggleCart() {
    let modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

fetchProducts();