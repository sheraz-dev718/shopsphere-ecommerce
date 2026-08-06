// ======================================
// CART COUNTER
// ======================================

const cartButtons = document.querySelectorAll(".cart-btn2");
const cartCount = document.querySelector(".cart-count");

let count = 0;

cartButtons.forEach(button => {

    button.addEventListener("click", function (e) {

        e.preventDefault();

        count++;

        cartCount.innerText = count;

    });

});


// ======================================
// STICKY HEADER
// ======================================

const header = document.querySelector("header");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";

    } else {

        header.style.boxShadow = "none";

    }

});


// ======================================
// BACK TO TOP
// ======================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ======================================
// AOS ANIMATION
// ======================================

AOS.init({

    duration: 1000,

    once: true,

    offset: 100

});