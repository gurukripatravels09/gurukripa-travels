/* ==========================================
   GURUKRIPA TRAVELS
   PREMIUM SCRIPT
   PART 1
========================================== */

// Scroll To Top
const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        scrollBtn.style.display = "flex";
    } else {
        scrollBtn.style.display = "none";
    }

});

function scrollToTop() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// ==========================================
// PREMIUM WHATSAPP BOOKING
// ==========================================

function sendPremiumWhatsApp() {

    const pickup = document.getElementById("pickup").value.trim();

    const drop = document.getElementById("drop").value.trim();

    const date = document.getElementById("date").value;

    const time = document.getElementById("time").value;

    const car = document.getElementById("car").value;

    const phone = document.getElementById("phone").value.trim();

    if (
        pickup === "" ||
        drop === "" ||
        date === "" ||
        time === "" ||
        phone === ""
    ) {

        alert("Please fill all booking details.");

        return;

    }

    const message =
`🙏 Hello Gurukripa Travels,

I would like to book a taxi.

📍 Pickup : ${pickup}

📍 Drop : ${drop}

📅 Date : ${date}

🕒 Time : ${time}

🚖 Vehicle : ${car}

📞 Mobile : ${phone}

Please confirm my booking.

Thank You.`;

    const url =
"https://wa.me/919942066234?text=" +
encodeURIComponent(message);

    window.open(url, "_blank");

}

// ==========================================
// HERO BUTTON
// ==========================================

const heroBtn = document.getElementById("heroBookBtn");

if(heroBtn){

heroBtn.addEventListener("click",function(){

document
.getElementById("booking")
.scrollIntoView({

behavior:"smooth"

});

});

}

// ==========================================
// SIMPLE FADE ANIMATION
// ==========================================

const observer = new IntersectionObserver((entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(

".about-card,.fleet-card,.service-card,.testimonial-card,.contact-card,.counter-box,.why-box"

).forEach((el)=>{

observer.observe(el);

});
/* ==========================================
   GURUKRIPA TRAVELS
   PREMIUM SCRIPT
   PART 2 (FINAL)
========================================== */

// ==========================================
// PAGE LOADER EFFECT
// ==========================================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

// ==========================================
// HEADER BACKGROUND ON SCROLL
// ==========================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(8,8,8,.95)";
        header.style.backdropFilter = "blur(18px)";
        header.style.boxShadow = "0 8px 30px rgba(0,0,0,.35)";

    } else {

        header.style.background = "rgba(10,10,10,.85)";
        header.style.boxShadow = "none";

    }

});

// ==========================================
// COUNTER ANIMATION
// ==========================================

const counters = document.querySelectorAll(".counter-box h2");

counters.forEach(counter => {

    const targetText = counter.innerText;

    const target = parseInt(targetText.replace(/\D/g, ""));

    if (!target) return;

    let count = 0;

    const speed = Math.max(20, Math.floor(target / 100));

    const updateCounter = () => {

        if (count < target) {

            count += speed;

            if (count > target) count = target;

            if (targetText.includes("+")) {
                counter.innerText = count + "+";
            } else if (targetText.includes("★")) {
                counter.innerText = "4.9 ★";
            } else {
                counter.innerText = count;
            }

            requestAnimationFrame(updateCounter);

        }

    };

    const observer = new IntersectionObserver((entries) => {

        if (entries[0].isIntersecting) {
            updateCounter();
            observer.disconnect();
        }

    });

    observer.observe(counter);

});

// ==========================================
// ACTIVE NAVIGATION
// ==========================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ==========================================
// BOOKING SUCCESS MESSAGE
// ==========================================

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (e) {

        e.preventDefault();

        sendPremiumWhatsApp();

    });

}

// ==========================================
// CONSOLE MESSAGE
// ==========================================

console.log(
"%c🙏 Gurukripa Travels Premium Website Loaded Successfully",
"color:gold;font-size:16px;font-weight:bold;"
);