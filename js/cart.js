/*======================================================
                    CART.JS
======================================================*/

let cart = JSON.parse(localStorage.getItem("cart")) || [];


/*=========================
    HELPERS
=========================*/

function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

}

function escapeHtml(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}

function getButtonQuantity(button) {

    const inputId = button.dataset.quantityInput;

    if (!inputId) return 1;

    const input = document.getElementById(inputId);

    if (!input) return 1;

    return Math.max(1, Number(input.value) || 1);

}

function createProductId(name) {

    return String(name)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

}

function getProductPrice(card) {

    if (!card) return 0;

    const priceElement = card.querySelector(".price") || card.querySelector("p");

    if (!priceElement) return 0;

    const prices = priceElement.textContent.match(/\d+(\.\d+)?/g);

    if (!prices || prices.length === 0) return 0;

    return Number(prices[prices.length - 1]);

}

function getProductFromButton(button) {

    const card = button.closest(".product-card");
    const name = button.dataset.productName || card?.querySelector("h3")?.textContent.trim();
    const id = button.dataset.productId || createProductId(name);
    const price = button.dataset.productPrice || getProductPrice(card);
    const image = button.dataset.productImage || card?.querySelector("img")?.getAttribute("src");

    return {

        id,

        name,

        price,

        image

    };

}

function isProductInCart(id) {

    return cart.some(product => String(product.id) === String(id));

}

function getCartProduct(id) {

    return cart.find(product => String(product.id) === String(id));

}

function getButtonStepper(button, createIfMissing = false) {

    const nextElement = button.nextElementSibling;

    if (nextElement && nextElement.classList.contains("product-cart-stepper")) {

        return nextElement;

    }

    if (!createIfMissing) return null;

    const stepper = document.createElement("div");

    stepper.className = "product-cart-stepper";

    stepper.innerHTML = `
        <button type="button" data-stepper-action="decrease">-</button>
        <span>1</span>
        <button type="button" data-stepper-action="increase">+</button>
    `;

    button.insertAdjacentElement("afterend", stepper);

    stepper.addEventListener("click", (event) => {

        const stepperButton = event.target.closest("[data-stepper-action]");

        if (!stepperButton) return;

        const product = getProductFromButton(button);

        if (stepperButton.dataset.stepperAction === "increase") {

            increaseQuantity(product.id);

        }

        if (stepperButton.dataset.stepperAction === "decrease") {

            decreaseQuantity(product.id);

        }

    });

    return stepper;

}

function setButtonToAdd(button) {

    const originalHtml = button.dataset.originalHtml || button.innerHTML;

    button.dataset.originalHtml = originalHtml;

    button.innerHTML = originalHtml;

    button.classList.remove("in-cart");

    button.classList.remove("added");

    button.style.display = "";

    button.dataset.cartState = "add";

    const stepper = getButtonStepper(button);

    if (stepper) {

        stepper.classList.remove("is-visible");

    }


}

function setButtonToStepper(button, quantity) {

    const stepper = getButtonStepper(button, true);

    const quantityText = stepper.querySelector("span");

    quantityText.textContent = quantity;

    button.classList.remove("added");

    button.style.display = "none";

    button.dataset.cartState = "stepper";

    stepper.classList.add("is-visible");

}

function showAddedThenStepper(button) {

    const originalHtml = button.dataset.originalHtml || button.innerHTML;

    button.dataset.originalHtml = originalHtml;

    const stepper = getButtonStepper(button, true);

    stepper.classList.remove("is-visible");

    button.style.display = "";

    button.textContent = "Added";

    button.classList.add("added");

    setTimeout(() => {

        updateAddButtonStates();

    }, 1000);

}

function updateAddButtonStates() {

    document.querySelectorAll("[data-add-to-cart]").forEach(button => {

        const product = getProductFromButton(button);

        const cartProduct = getCartProduct(product.id);

        if (cartProduct) {

            setButtonToStepper(button, Number(cartProduct.quantity || 1));

        } else {

            setButtonToAdd(button);

        }

    });

}


/*=========================
    UPDATE CART COUNTER
=========================*/

function updateCartCounter() {

    const totalItems = cart.reduce((total, item) => {

        return total + Number(item.quantity || 0);

    }, 0);

    const counters = document.querySelectorAll(".cart-btn span");

    counters.forEach(counter => {

        counter.textContent = totalItems;

    });

}


/*=========================
    ADD PRODUCT
=========================*/

function addToCart(id, name, price, image, quantity = 1, updateButtons = true) {

    const productId = String(id);

    const amount = Math.max(1, Number(quantity) || 1);

    const productPrice = Number(price);

    const existingProduct = cart.find(product => String(product.id) === productId);

    if (existingProduct) {

        existingProduct.quantity = Number(existingProduct.quantity || 0) + amount;

    } else {

        cart.push({

            id: productId,

            name: name,

            price: productPrice,

            image: image,

            quantity: amount

        });

    }

    saveCart();

    updateCartCounter();

    renderCart();

    if (updateButtons) {

        updateAddButtonStates();

    }

}


/*=========================
    REMOVE PRODUCT
=========================*/

function removeFromCart(id) {

    cart = cart.filter(product => String(product.id) !== String(id));

    saveCart();

    updateCartCounter();

    renderCart();

    updateAddButtonStates();

}


/*=========================
    INCREASE QUANTITY
=========================*/

function increaseQuantity(id) {

    const product = cart.find(product => String(product.id) === String(id));

    if (!product) return;

    product.quantity = Number(product.quantity || 0) + 1;

    saveCart();

    updateCartCounter();

    renderCart();

    updateAddButtonStates();

}


/*=========================
    DECREASE QUANTITY
=========================*/

function decreaseQuantity(id) {

    const product = cart.find(product => String(product.id) === String(id));

    if (!product) return;

    if (Number(product.quantity) > 1) {

        product.quantity = Number(product.quantity) - 1;

    } else {

        removeFromCart(id);

        return;

    }

    saveCart();

    updateCartCounter();

    renderCart();

    updateAddButtonStates();

}


/*=========================
    CALCULATE TOTALS
=========================*/

function getSubtotal() {

    return cart.reduce((total, product) => {

        return total + (Number(product.price || 0) * Number(product.quantity || 0));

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

        if (subtotal) subtotal.innerHTML = "&#8377;0";

        if (gst) gst.innerHTML = "&#8377;0";

        if (total) total.innerHTML = "&#8377;0";

        return;

    }

    cart.forEach(product => {

        const productId = escapeHtml(product.id);
        const productName = escapeHtml(product.name);
        const productImage = escapeHtml(product.image);
        const productPrice = Number(product.price || 0);
        const productQuantity = Number(product.quantity || 1);

        cartContainer.innerHTML += `

        <div class="cart-item">

            <img src="${productImage}" alt="${productName}">

            <div class="cart-details">

                <h3>${productName}</h3>

                <p>&#8377;${productPrice}</p>

                <div class="cart-quantity">

                    <button type="button" data-cart-action="decrease" data-product-id="${productId}">-</button>

                    <span>${productQuantity}</span>

                    <button type="button" data-cart-action="increase" data-product-id="${productId}">+</button>

                </div>

            </div>

            <button type="button" class="remove-btn" data-cart-action="remove" data-product-id="${productId}">

                Remove

            </button>

        </div>

        `;

    });

    if (subtotal) subtotal.innerHTML = "&#8377;" + getSubtotal().toFixed(2);

    if (gst) gst.innerHTML = "&#8377;" + getGST().toFixed(2);

    if (total) total.innerHTML = "&#8377;" + getGrandTotal().toFixed(2);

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

    updateAddButtonStates();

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

    updateAddButtonStates();

}


/*=========================
    BIND BUTTONS
=========================*/

function bindAddToCartButtons() {

    const addButtons = document.querySelectorAll("[data-add-to-cart]");

    addButtons.forEach(button => {

        button.addEventListener("click", () => {

            const product = getProductFromButton(button);

            if (!product.name || !product.image) return;

            addToCart(
                product.id,
                product.name,
                product.price,
                product.image,
                getButtonQuantity(button),
                false
            );

            showAddedThenStepper(button);

        });

    });

    updateAddButtonStates();

}

function bindCartNavigation() {

    document.querySelectorAll(".cart-btn").forEach(button => {

        button.addEventListener("click", () => {

            window.location.href = "cart.html";

        });

    });

}

function bindCartItemButtons() {

    const cartContainer = document.getElementById("cartItems");

    if (!cartContainer) return;

    cartContainer.addEventListener("click", (event) => {

        const button = event.target.closest("[data-cart-action]");

        if (!button) return;

        const id = button.dataset.productId;

        if (button.dataset.cartAction === "increase") {

            increaseQuantity(id);

        }

        if (button.dataset.cartAction === "decrease") {

            decreaseQuantity(id);

        }

        if (button.dataset.cartAction === "remove") {

            removeFromCart(id);

        }

    });

}


/*=========================
    PAGE LOAD
=========================*/

document.addEventListener("DOMContentLoaded", () => {

    updateCartCounter();

    renderCart();

    bindAddToCartButtons();

    bindCartNavigation();

    bindCartItemButtons();

    const clearBtn = document.getElementById("clearCartBtn");

    if (clearBtn) {

        clearBtn.addEventListener("click", clearCart);

    }

    const checkoutBtn = document.getElementById("checkoutBtn");

    if (checkoutBtn) {

        checkoutBtn.addEventListener("click", checkout);

    }

});
