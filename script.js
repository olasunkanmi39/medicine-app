const products = [
    { id: 1, name: "Paracetamol", price: 500 },
    { id: 2, name: "Vitamin C", price: 1200 },
    { id: 3, name: "Cough Syrup", price: 2500 },
    { id: 4, name: "Ibuprofen", price: 800 }
];

let cart = [];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

function displayProducts() {
    products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("product-card");
        card.innerHTML = `
            <h3>${product.name}</h3>
            <p>₦${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productList.appendChild(card);
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement("div");
        div.innerHTML = `${item.name} - ₦${item.price} <button onclick="removeFromCart(${index})">❌</button>`;
        cartItems.appendChild(div);
    });
    cartTotal.textContent = total;
    cartCount.textContent = cart.length;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function toggleCart() {
    document.getElementById("cart").classList.toggle("active");
}

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
    document.getElementById("navLinks").classList.remove("active");
}

function openConsultation() {
    document.getElementById("consultation-modal").style.display = "flex";
}

function closeConsultation() {
    document.getElementById("consultation-modal").style.display = "none";
}

displayProducts();