// ======================================
// SEARCH
// ======================================

const searchInput = document.getElementById("searchInput");
const productCards = document.querySelectorAll(".product-card");

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    productCards.forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();

        if(title.includes(value)){

            card.style.display = "block";

        }

        else{

            card.style.display = "none";

        }

    });

});


// ======================================
// CATEGORY FILTER
// ======================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        filterButtons.forEach(btn=>{

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const category = button.dataset.filter;

        productCards.forEach(card=>{

            if(category==="all"){

                card.style.display="block";

            }

            else{

                if(card.dataset.category===category){

                    card.style.display="block";

                }

                else{

                    card.style.display="none";

                }

            }

        });

    });

});


// ======================================
// WISHLIST
// ======================================

const hearts=document.querySelectorAll(".wishlist");

hearts.forEach(heart=>{

    heart.addEventListener("click",()=>{

        if(heart.classList.contains("liked")){

            heart.classList.remove("liked");

            heart.innerHTML="♡";

        }

        else{

            heart.classList.add("liked");

            heart.innerHTML="♥";

        }

    });

});


// ======================================
// ADD TO CART
// ======================================

let cart=0;

const cartCount=document.querySelector(".cart-btn span");

const cartButtons=document.querySelectorAll(".product-card button");

cartButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        cart++;

        cartCount.innerHTML=cart;

        button.innerHTML="Added ✓";

        button.style.background="#1f6f43";

        setTimeout(()=>{

            button.innerHTML="Add to Cart";

            button.style.background="#2E8B57";

        },1000);

    });

});


// ======================================
// VIEW DETAILS
// ======================================

const details=document.querySelectorAll(".card-buttons a");

details.forEach(link=>{

    link.addEventListener("click",(e)=>{

        e.preventDefault();

        window.location.href="product.html";

    });

});