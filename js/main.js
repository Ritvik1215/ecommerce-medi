// ==============================
// MOBILE MENU
// ==============================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", () => {

        navbar.classList.toggle("active");

        if (navbar.classList.contains("active")) {

            menuBtn.innerHTML = "&times;";

        } else {

            menuBtn.innerHTML = "&#9776;";

        }

    });

}


// ==============================
// STICKY HEADER SHADOW
// ==============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 80) {

        header.style.boxShadow = "0 8px 25px rgba(0,0,0,.08)";

    } else {

        header.style.boxShadow = "none";

    }

});


// ==============================
// SMOOTH SCROLL
// ==============================

document.querySelectorAll("a[href^='#']").forEach(link => {

    link.addEventListener("click", (e) => {

        const selector = link.getAttribute("href");

        if (!selector || selector === "#") return;

        const target = document.querySelector(selector);

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// ==============================
// HERO FADE ANIMATION
// ==============================

window.addEventListener("load", () => {

    const heroContent = document.querySelector(".hero-content");

    if (!heroContent) return;

    heroContent.style.opacity = "1";

    heroContent.style.transform = "translateY(0)";

});


// ==============================
// HOME SHOP BUTTON
// ==============================

const shopNowBtn = document.querySelector(".shop-now-btn");

if (shopNowBtn) {

    shopNowBtn.addEventListener("click", () => {

        window.location.href = "products.html";

    });

}


// ==============================
// SCROLL REVEAL
// ==============================

const revealElements = document.querySelectorAll(

    ".feature-card,.product-card,.why-grid div,.testimonial,.newsletter"

);

const reveal = () => {

    revealElements.forEach(el => {

        const top = el.getBoundingClientRect().top;

        const visible = window.innerHeight - 120;

        if (top < visible) {

            el.classList.add("show");

        }

    });

};

window.addEventListener("scroll", reveal);

reveal();


// ==============================
// ACTIVE NAVIGATION
// ==============================

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


/*======================================================
                PRODUCT PAGE
======================================================*/


/* ---------- Product Detail Data ---------- */

const productDetailData = {

    "1": {
        id: "pain-relief-oil",
        name: "Pain Relief Oil",
        category: "Pain Relief",
        image: "image/p1.jpg",
        price: 299,
        oldPrice: 399,
        discount: "25% OFF",
        rating: "4.9 (286 Reviews)",
        description: "Pain Relief Oil is specially formulated to provide quick relief from muscle pain, joint pain, neck pain, shoulder pain and back pain."
    },
    "2": {
        id: "joint-relief-spray",
        name: "Joint Relief Spray",
        category: "Pain Relief",
        image: "image/p2.jpg",
        price: 349,
        oldPrice: "",
        discount: "",
        rating: "4.8 (214 Reviews)",
        description: "Joint Relief Spray helps soothe stiffness and discomfort with an easy spray application."
    },
    "3": {
        id: "vitamin-c-tablets",
        name: "Vitamin C Tablets",
        category: "Vitamins",
        image: "image/p3.jpg",
        price: 499,
        oldPrice: "",
        discount: "",
        rating: "4.7 (198 Reviews)",
        description: "Vitamin C Tablets support daily immunity and help maintain overall wellness."
    },
    "4": {
        id: "multivitamin-capsules",
        name: "Multivitamin Capsules",
        category: "Vitamins",
        image: "image/p4.jpg",
        price: 699,
        oldPrice: "",
        discount: "",
        rating: "4.9 (175 Reviews)",
        description: "Multivitamin Capsules provide essential nutrients for everyday health support."
    },
    "5": {
        id: "herbal-immunity-booster",
        name: "Herbal Immunity Booster",
        category: "Herbal",
        image: "image/p5.jpg",
        price: 399,
        oldPrice: "",
        discount: "",
        rating: "4.8 (221 Reviews)",
        description: "Herbal Immunity Booster is made with wellness-focused ingredients for daily health support."
    },
    "6": {
        id: "aloe-vera-gel",
        name: "Aloe Vera Gel",
        category: "Skin Care",
        image: "image/p6.jpg",
        price: 249,
        oldPrice: "",
        discount: "",
        rating: "4.6 (142 Reviews)",
        description: "Aloe Vera Gel helps cool, hydrate and soothe the skin."
    },
    "7": {
        id: "muscle-relief-gel",
        name: "Muscle Relief Gel",
        category: "Pain Relief",
        image: "image/p7.jpg",
        price: 329,
        oldPrice: 399,
        discount: "Best Seller",
        rating: "4.9 (263 Reviews)",
        description: "Muscle Relief Gel is useful for sore muscles, stiffness and daily pain relief."
    },
    "8": {
        id: "pain-relief-patch",
        name: "Pain Relief Patch",
        category: "Pain Relief",
        image: "image/p8.jpg",
        price: 199,
        oldPrice: 250,
        discount: "20% OFF",
        rating: "4.6 (154 Reviews)",
        description: "Pain Relief Patch provides targeted relief and is easy to apply."
    },
    "9": {
        id: "vitamin-d3-tablets",
        name: "Vitamin D3 Tablets",
        category: "Vitamins",
        image: "image/p9.jpg",
        price: 549,
        oldPrice: "",
        discount: "New",
        rating: "4.8 (167 Reviews)",
        description: "Vitamin D3 Tablets support bone health and daily vitamin needs."
    },
    "10": {
        id: "ashwagandha-capsules",
        name: "Ashwagandha Capsules",
        category: "Herbal",
        image: "image/p10.jpg",
        price: 499,
        oldPrice: "",
        discount: "",
        rating: "4.9 (188 Reviews)",
        description: "Ashwagandha Capsules support wellness and stress management."
    },
    "11": {
        id: "herbal-face-wash",
        name: "Herbal Face Wash",
        category: "Skin Care",
        image: "image/p11.jpg",
        price: 249,
        oldPrice: 299,
        discount: "15% OFF",
        rating: "4.6 (131 Reviews)",
        description: "Herbal Face Wash helps cleanse skin gently for a fresh feel."
    },
    "12": {
        id: "daily-moisturizer",
        name: "Daily Moisturizer",
        category: "Skin Care",
        image: "image/p12.jpg",
        price: 379,
        oldPrice: "",
        discount: "Popular",
        rating: "4.8 (176 Reviews)",
        description: "Daily Moisturizer helps keep skin soft, hydrated and comfortable."
    }

};

function loadProductDetails() {

    const productPage = document.querySelector(".product-details");

    if (!productPage) return;

    const params = new URLSearchParams(window.location.search);
    const selectedId = params.get("id") || "1";
    const product = productDetailData[selectedId] || productDetailData["1"];
    const rupee = "\u20B9";

    const breadcrumbName = document.querySelector(".breadcrumb span");
    const category = document.querySelector(".product-category");
    const title = document.querySelector(".product-right h1");
    const ratingText = document.querySelector(".rating-box span");
    const oldPrice = document.querySelector(".price-box .old-price");
    const newPrice = document.querySelector(".price-box .new-price");
    const discount = document.querySelector(".price-box .discount");
    const shortDescription = document.querySelector(".short-description");
    const addButton = document.querySelector(".buy-btn[data-add-to-cart]");
    const descriptionTitle = document.querySelector("#description h2");
    const descriptionText = document.querySelector("#description p");

    document.title = product.name + " | MediCare";

    if (mainImage) {

        mainImage.src = product.image;
        mainImage.alt = product.name;

    }

    thumbnails.forEach((thumb, index) => {

        if (index === 0) {

            thumb.src = product.image;
            thumb.alt = product.name;
            thumb.dataset.empty = "false";
            thumb.classList.add("active-thumb");

        } else {

            thumb.removeAttribute("src");
            thumb.alt = "";
            thumb.dataset.empty = "true";
            thumb.classList.remove("active-thumb");

        }

    });

    if (breadcrumbName) breadcrumbName.textContent = product.name;
    if (category) category.textContent = product.category;
    if (title) title.textContent = product.name;
    if (ratingText) ratingText.textContent = product.rating;
    if (newPrice) newPrice.textContent = rupee + product.price;
    if (shortDescription) shortDescription.textContent = product.description;
    if (descriptionTitle) descriptionTitle.textContent = product.name + " Description";
    if (descriptionText) descriptionText.textContent = product.description;

    if (oldPrice) {

        oldPrice.textContent = product.oldPrice ? rupee + product.oldPrice : "";
        oldPrice.style.display = product.oldPrice ? "" : "none";

    }

    if (discount) {

        discount.textContent = product.discount;
        discount.style.display = product.discount ? "" : "none";

    }

    if (addButton) {

        addButton.dataset.productId = product.id;
        addButton.dataset.productName = product.name;
        addButton.dataset.productPrice = product.price;
        addButton.dataset.productImage = product.image;

    }

}

/* ---------- Thumbnail Image Switch ---------- */

const mainImage = document.getElementById("mainProductImage");

const thumbnails = document.querySelectorAll(".thumb");

loadProductDetails();

thumbnails.forEach((thumb) => {

    thumb.addEventListener("click", () => {

        if (!mainImage) return;

        if (thumb.dataset.empty === "true" || !thumb.getAttribute("src")) return;

        mainImage.src = thumb.src;

        thumbnails.forEach((item) => {

            item.classList.remove("active-thumb");

        });

        thumb.classList.add("active-thumb");

    });

});



/* ---------- Quantity ---------- */

const minusBtn = document.getElementById("minusBtn");

const plusBtn = document.getElementById("plusBtn");

const quantity = document.getElementById("quantity");

if (minusBtn && plusBtn && quantity) {

    plusBtn.addEventListener("click", () => {

        quantity.value = Number(quantity.value) + 1;

    });

    minusBtn.addEventListener("click", () => {

        if (Number(quantity.value) > 1) {

            quantity.value = Number(quantity.value) - 1;

        }

    });

}



/* ---------- Wishlist ---------- */

const wishlistBtn = document.querySelector(".wishlist-btn");

if (wishlistBtn) {

    wishlistBtn.addEventListener("click", () => {

        const icon = wishlistBtn.querySelector("i");

        if (!icon) return;

        if (icon.classList.contains("fa-regular")) {

            icon.classList.remove("fa-regular");

            icon.classList.add("fa-solid");

            icon.style.color = "#e63946";

        } else {

            icon.classList.remove("fa-solid");

            icon.classList.add("fa-regular");

            icon.style.color = "";

        }

    });

}



/* ---------- Product Tabs ---------- */

const tabButtons = document.querySelectorAll(".tab-btn");

const tabContents = document.querySelectorAll(".tab-content");

function showTab(tabId) {

    tabContents.forEach((content) => {

        content.classList.remove("active-tab");

        content.style.display = "none";

    });

    const activeContent = document.getElementById(tabId);

    if (activeContent) {

        activeContent.style.display = "block";

        activeContent.classList.add("active-tab");

    }

}

tabButtons.forEach((button) => {

    button.addEventListener("click", () => {

        tabButtons.forEach((btn) => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        showTab(button.dataset.tab);

    });

});



/* ---------- Default Visible Tab ---------- */

document.addEventListener("DOMContentLoaded", () => {

    const activeButton = document.querySelector(".tab-btn.active");

    if (activeButton) {

        showTab(activeButton.dataset.tab);

    } else if (tabButtons.length > 0) {

        tabButtons[0].classList.add("active");

        showTab(tabButtons[0].dataset.tab);

    }

});


/*======================================================
                    FAQ ACCORDION
======================================================*/

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {

    const question = item.querySelector(".faq-question");

    if (!question) return;

    question.addEventListener("click", () => {

        faqItems.forEach((faq) => {

            if (faq !== item) {

                faq.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});
