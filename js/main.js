// ==============================
// MOBILE MENU
// ==============================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

    if(navbar.classList.contains("active")){

        menuBtn.innerHTML = "✖";

    }

    else{

        menuBtn.innerHTML = "☰";

    }

});


// ==============================
// STICKY HEADER SHADOW
// ==============================

const header = document.querySelector(".header");

window.addEventListener("scroll", ()=>{

    if(window.scrollY > 80){

        header.style.boxShadow = "0 8px 25px rgba(0,0,0,.08)";

    }

    else{

        header.style.boxShadow = "none";

    }

});


// ==============================
// SMOOTH SCROLL
// ==============================

document.querySelectorAll("a[href^='#']").forEach(link=>{

    link.addEventListener("click",(e)=>{

        e.preventDefault();

        const target=document.querySelector(link.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


// ==============================
// HERO FADE ANIMATION
// ==============================

window.addEventListener("load",()=>{

    document.querySelector(".hero-content").style.opacity="1";

    document.querySelector(".hero-content").style.transform="translateY(0)";

});


// ==============================
// SCROLL REVEAL
// ==============================

const revealElements=document.querySelectorAll(

".feature-card,.product-card,.why-grid div,.testimonial,.newsletter"

);

const reveal=()=>{

    revealElements.forEach(el=>{

        const top=el.getBoundingClientRect().top;

        const visible=window.innerHeight-120;

        if(top<visible){

            el.classList.add("show");

        }

    });

}

window.addEventListener("scroll",reveal);

reveal();


// ==============================
// CART DEMO
// ==============================

let cartCount=0;

const cartBtn=document.querySelectorAll(".product-card button");

const cartNumber=document.querySelector(".cart-btn span");

cartBtn.forEach(btn=>{

    btn.addEventListener("click",()=>{

        cartCount++;

        cartNumber.innerText=cartCount;

        btn.innerText="Added ✓";

        btn.style.background="#1E6E43";

        setTimeout(()=>{

            btn.innerText="Add to Cart";

            btn.style.background="";

        },1200);

    });

});


// ==============================
// ACTIVE NAVIGATION
// ==============================

const navLinks=document.querySelectorAll(".navbar a");

navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.forEach(item=>{

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});
/*======================================================
                PRODUCT PAGE
======================================================*/


/* ---------- Thumbnail Image Switch ---------- */

const mainImage = document.getElementById("mainProductImage");

const thumbnails = document.querySelectorAll(".thumb");

thumbnails.forEach((thumb) => {

    thumb.addEventListener("click", () => {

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

tabButtons.forEach((button) => {

    button.addEventListener("click", () => {

        tabButtons.forEach((btn) => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const tab = button.dataset.tab;

        tabContents.forEach((content) => {

            content.classList.remove("active-tab");

            content.style.display = "none";

        });

        const activeContent = document.getElementById(tab);

        if (activeContent) {

            activeContent.style.display = "block";

            activeContent.classList.add("active-tab");

        }

    });

});



/* ---------- Default Visible Tab ---------- */

document.addEventListener("DOMContentLoaded", () => {

    tabContents.forEach((content) => {

        content.style.display = "none";

    });

    const firstTab = document.querySelector(".active-tab");

    if (firstTab) {

        firstTab.style.display = "block";

    }

});



/* ---------- Add To Cart ---------- */

const buyBtn = document.querySelector(".buy-btn");

const cartCounter = document.querySelector(".cart-btn span");

if (buyBtn && cartCounter) {

    buyBtn.addEventListener("click", () => {

        let count = Number(cartCounter.textContent);

        count += Number(quantity.value);

        cartCounter.textContent = count;

    });

}
javascript id="faqjs01"
/*======================================================
                    FAQ ACCORDION
======================================================*/

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item)=>{

    const question = item.querySelector(".faq-question");

    question.addEventListener("click",()=>{

        faqItems.forEach((faq)=>{

            if(faq !== item){

                faq.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});