/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


/* Close menu after clicking */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/* =========================
   SCROLL TOP BUTTON
========================= */

const scrollTop = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        scrollTop.style.display = "block";

    } else {

        scrollTop.style.display = "none";

    }

});


scrollTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// /* =========================
//    CONTACT FORM
// ========================= */

// const contactForm = document.getElementById("contactForm");

// contactForm.addEventListener("submit", function (event) {

//     event.preventDefault();

//     const name =
//         document.getElementById("name").value;

//     alert(
//         "Thank you " +
//         name +
//         "! Your message has been received."
//     );

//     contactForm.reset();

// });


/* =========================
   SCROLL REVEAL
========================= */

const cards = document.querySelectorAll(
    ".skill-card, .project-card, .certificate-card, .timeline-item"
);

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";

            }

        });

    },

    {
        threshold: 0.15
    }

);


cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform =
        "translateY(40px)";

    card.style.transition =
        "all 0.7s ease";

    observer.observe(card);

});


/* =========================
   TYPING EFFECT
========================= */

const title = document.querySelector(".hero h2");

const text = "Mechanical Design Engineer";

let index = 0;

title.textContent = "";

function typeEffect() {

    if (index < text.length) {

        title.textContent += text.charAt(index);

        index++;

        setTimeout(typeEffect, 80);

    }

}

typeEffect();

/* =========================
   CERTIFICATE VIEWER
========================= */

const certificateModal =
    document.getElementById("certificateModal");

const certificatePreview =
    document.getElementById("certificatePreview");

const closeModal =
    document.querySelector(".close-modal");


function openCertificate(imagePath) {

    certificatePreview.src = imagePath;

    certificateModal.style.display = "flex";

}


closeModal.addEventListener("click", () => {

    certificateModal.style.display = "none";

});


certificateModal.addEventListener("click", (event) => {

    if (event.target === certificateModal) {

        certificateModal.style.display = "none";

    }

});