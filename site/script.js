const products = [
    { id: 1, name: "Ordinateur Portable Pro", category: "informatique", price: 450000, img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80" },
    { id: 2, name: "Casque Sans Fil ANC", category: "audio", price: 65000, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80" },
    { id: 3, name: "Clavier Mécanique RGB", category: "accessoires", price: 35000, img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80" },
    { id: 4, name: "Souris Ergonomique", category: "accessoires", price: 15000, img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80" },
    { id: 5, name: "Écran 27 Pouces 4K", category: "informatique", price: 180000, img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80" },
    { id: 6, name: "Enceinte Bluetooth", category: "audio", price: 25000, img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80" }
];

// 2. État du panier (sauvegardé dans le navigateur)
let cart = JSON.parse(localStorage.getItem('tp_cart')) || [];

// 3. Affichage des produits
function displayProducts(items) {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = items.map(product => `
        <div class="product-card">
            <img src="${product.img}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <div>
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-price">${product.price.toLocaleString()} FCFA</p>
                </div>
                <button class="add-btn" onclick="addToCart(${product.id})">Ajouter au panier</button>
            </div>
        </div>
    `).join('');
}

// 4. Filtrage par catégorie
function filterProducts(category, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

// 5. Gestion du panier
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCart();
}

function changeQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }
    updateCart();
}

function updateCart() {
    localStorage.setItem('tp_cart', JSON.stringify(cart));

    // Mise à jour du compteur
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = totalItems;

    // Mise à jour de la liste visuelle
    const cartContainer = document.getElementById('cart-items');
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p style="text-align:center; color:#64748b; margin-top:2rem;">Votre panier est vide.</p>';
    } else {
        cartContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>${item.price.toLocaleString()} FCFA</small>
                </div>
                <div class="item-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        `).join('');
    }

    // Mise à jour du prix total
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cart-total').textContent = totalPrice.toLocaleString() + ' FCFA';
}

function toggleCart() {
    const overlay = document.getElementById('cart-overlay');
    overlay.style.display = overlay.style.display === 'flex' ? 'none' : 'flex';
}

function checkout() {
    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return;
    }
    alert("Commande validée avec succès ! Merci pour votre achat.");
    cart = [];
    updateCart();
    toggleCart();
}

// Initialisation au chargement de la page
displayProducts(products);
updateCart();