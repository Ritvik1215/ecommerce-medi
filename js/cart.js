/*======================================================
                    CART.JS
======================================================*/

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/*=========================
    SAVE CART
=========================*/

function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

}

/*=========================
    UPDATE CART COUNTER
=========================*/

function updateCartCounter() {

    const totalItems = cart.reduce((total, item) => {

        return total + item.quantity;

    }, 0);

    const counters = document.querySelectorAll(".cart-btn span");

    counters.forEach(counter => {

        counter.textContent = totalItems;

    });

}

/*=========================
    ADD PRODUCT
=========================*/

function addToCart(id, name, price, image) {

    const existingProduct = cart.find(product => product.id === id);

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({

            id: id,

            name: name,

            price: price,

            image: image,

            quantity: 1

        });

    }

    saveCart();

    updateCartCounter();

    renderCart();

    alert(name + " added to cart!");

}

/*=========================
    REMOVE PRODUCT
=========================*/

function removeFromCart(id) {

    cart = cart.filter(product => product.id !== id);

    saveCart();

    updateCartCounter();

    renderCart();

}

/*=========================
    INCREASE QUANTITY
=========================*/

function increaseQuantity(id) {

    const product = cart.find(product => product.id === id);

    if (!product) return;

    product.quantity++;

    saveCart();

    updateCartCounter();

    renderCart();

}

/*=========================
    DECREASE QUANTITY
=========================*/

function decreaseQuantity(id) {

    const product = cart.find(product => product.id === id);

    if (!product) return;

    if (product.quantity > 1) {

        product.quantity--;

    } else {

        removeFromCart(id);

        return;

    }

    saveCart();

    updateCartCounter();

    renderCart();

}
/*=========================
    CALCULATE TOTALS
=========================*/

function getSubtotal() {

    return cart.reduce((total, product) => {

        return total + (product.price * product.quantity);

    }, 0);

}

function getGST() {

    return getSubtotal() * 0.18;

}

function getGrandTotal() {

    return getSubtotal() + getGST();

}


/*=========================
    RENDER CART
=========================*/

function renderCart() {

    const cartContainer = document.getElementById("cartItems");

    const subtotal = document.getElementById("cartSubtotal");

    const gst = document.getElementById("cartGST");

    const total = document.getElementById("cartTotal");

    if (!cartContainer) return;

    cartContainer.innerHTML = "";

    if (cart.length === 0) {

        cartContainer.innerHTML = `

            <div class="empty-cart">

                <i class="fa-solid fa-cart-shopping"></i>

                <h2>Your Cart is Empty</h2>

                <p>Add some healthcare products to continue shopping.</p>

            </div>

        `;

        if (subtotal) subtotal.innerHTML = "₹0";

        if (gst) gst.innerHTML = "₹0";

        if (total) total.innerHTML = "₹0";

        return;

    }

    cart.forEach(product => {

        cartContainer.innerHTML += `

        <div class="cart-item">

            <img src="${product.image}" alt="${product.name}">

            <div class="cart-details">

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

                <div class="cart-quantity">

                    <button onclick="decreaseQuantity(${product.id})">-</button>

                    <span>${product.quantity}</span>

                    <button onclick="increaseQuantity(${product.id})">+</button>

                </div>

            </div>

            <button class="remove-btn"

            onclick="removeFromCart(${product.id})">

                Remove

            </button>

        </div>

        `;

    });

    if (subtotal)

        subtotal.innerHTML = "₹" + getSubtotal().toFixed(2);

    if (gst)

        gst.innerHTML = "₹" + getGST().toFixed(2);

    if (total)

        total.innerHTML = "₹" + getGrandTotal().toFixed(2);

}


/*=========================
    CLEAR CART
=========================*/

function clearCart() {

    if (!confirm("Are you sure you want to clear your cart?")) {

        return;

    }

    cart = [];

    saveCart();

    updateCartCounter();

    renderCart();

}


/*=========================
    CHECKOUT
=========================*/

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;

    }

    alert("Thank you for your order!");

    cart = [];

    saveCart();

    updateCartCounter();

    renderCart();

}


/*=========================
    PAGE LOAD
=========================*/

document.addEventListener("DOMContentLoaded", () => {

    updateCartCounter();

    renderCart();

    const clearBtn = document.getElementById("clearCartBtn");

    if (clearBtn) {

        clearBtn.addEventListener("click", clearCart);

    }

    const checkoutBtn = document.getElementById("checkoutBtn");

    if (checkoutBtn) {

        checkoutBtn.addEventListener("click", checkout);

    }

});