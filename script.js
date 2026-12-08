// ================= PRODUCTS =================

const products = [

    {
        id: 1,
        name: "MacBook Pro M3",
        category: "دیجیتال",
        price: 89900000,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
    },

    {
        id: 2,
        name: "هدفون Wireless Pro",
        category: "دیجیتال",
        price: 4990000,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
    },

    {
        id: 3,
        name: "Gaming Controller",
        category: "گیمینگ",
        price: 3290000,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&w=800&q=80"
    },

    {
        id: 4,
        name: "Mechanical Keyboard",
        category: "گیمینگ",
        price: 4590000,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80"
    },

    {
        id: 5,
        name: "Smart Watch X",
        category: "دیجیتال",
        price: 6790000,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
    },

    {
        id: 6,
        name: "Minimal Chair",
        category: "خانه",
        price: 8900000,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80"
    },

    {
        id: 7,
        name: "Premium Camera",
        category: "دیجیتال",
        price: 74900000,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80"
    },

    {
        id: 8,
        name: "Gaming Mouse",
        category: "گیمینگ",
        price: 1890000,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80"
    }

];


// ================= VARIABLES =================

let cart = [];

const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");


// ================= FORMAT PRICE =================

function formatPrice(price) {

    return price.toLocaleString("fa-IR") + " تومان";

}


// ================= RENDER PRODUCTS =================

function renderProducts(list = products) {

    productsGrid.innerHTML = "";

    if (list.length === 0) {

        productsGrid.innerHTML = `
            <p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:50px">
                محصولی پیدا نشد.
            </p>
        `;

        return;
    }

    list.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <div class="product-card-image">

                <img src="${product.image}" alt="${product.name}">

                <button class="product-heart">
                    ♡
                </button>

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3 class="product-title">
                    ${product.name}
                </h3>

                <div class="rating">
                    ★ ${product.rating}
                </div>

                <div class="product-bottom">

                    <span class="product-price">
                        ${formatPrice(product.price)}
                    </span>

                    <button
                        class="add-cart"
                        onclick="addToCart(${product.id})">
                        +
                    </button>

                </div>

            </div>
        `;

        productsGrid.appendChild(card);

    });

}


// ================= ADD TO CART =================

function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

    showToast();

}


// ================= UPDATE CART =================

function updateCart() {

    const cartItems = document.getElementById("cartItems");

    const cartCount = document.getElementById("cartCount");

    const cartTotal = document.getElementById("cartTotal");

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );


    cartCount.textContent = totalQuantity;

    cartTotal.textContent = formatPrice(totalPrice);


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <div>🛒</div>

                <p>
                    سبد خرید شما خالی است.
                </p>

            </div>

        `;

        return;

    }


    cartItems.innerHTML = "";


    cart.forEach(item => {

        const element = document.createElement("div");

        element.className = "cart-item";

        element.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}">

            <div class="cart-item-info">

                <h4>
                    ${item.name}
                </h4>

                <span>
                    ${item.quantity} ×
                    ${formatPrice(item.price)}
                </span>

            </div>

            <button
                class="remove-item"
                onclick="removeFromCart(${item.id})">

                حذف

            </button>

        `;

        cartItems.appendChild(element);

    });

}


// ================= REMOVE FROM CART =================

function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();

}


// ================= SEARCH =================

searchInput.addEventListener("input", function () {

    const query = this.value.trim().toLowerCase();

    const filtered = products.filter(product =>

        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)

    );

    renderProducts(filtered);

});


// ================= FILTER =================

const filters = document.querySelectorAll(".filter");

filters.forEach(button => {

    button.addEventListener("click", () => {

        filters.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter = button.dataset.filter;

        if (filter === "all") {

            renderProducts(products);

        } else {

            renderProducts(
                products.filter(
                    product => product.category === filter
                )
            );

        }

    });

});


// ================= CATEGORY =================

const categoryCards =
    document.querySelectorAll(".category-card");

categoryCards.forEach(card => {

    card.addEventListener("click", () => {

        const category = card.dataset.category;

        const filtered =
            products.filter(
                product => product.category === category
            );

        renderProducts(filtered);

        document
            .getElementById("products")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

});


// ================= DARK MODE =================

const themeBtn =
    document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark")
            ? "dark"
            : "light"
    );

});


// ذخیره حالت دارک مود

if (
    localStorage.getItem("theme") === "dark"
) {

    document.body.classList.add("dark");

}


// ================= CART SIDEBAR =================

const cartBtn =
    document.getElementById("cartBtn");

const cartSidebar =
    document.getElementById("cartSidebar");

const overlay =
    document.getElementById("overlay");

const closeCart =
    document.getElementById("closeCart");


function openCart() {

    cartSidebar.classList.add("active");

    overlay.classList.add("active");

}


function closeCartSidebar() {

    cartSidebar.classList.remove("active");

    overlay.classList.remove("active");

}


cartBtn.addEventListener(
    "click",
    openCart
);

closeCart.addEventListener(
    "click",
    closeCartSidebar
);

overlay.addEventListener(
    "click",
    closeCartSidebar
);


// ================= TOAST =================

function showToast() {

    const toast =
        document.getElementById("toast");

    toast.classList.add("active");

    setTimeout(() => {

        toast.classList.remove("active");

    }, 2200);

}


// ================= INITIAL =================

renderProducts();

updateCart();