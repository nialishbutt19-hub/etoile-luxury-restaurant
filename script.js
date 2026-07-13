window.addEventListener("load", () => {
    document.getElementById("loader").style.display = "none";
});

/*=========================================
        PAGE LOADER
=========================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 1200);

});

/*=========================================
        STICKY NAVBAR
=========================================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});

/*=========================================
        SCROLL PROGRESS BAR
=========================================*/

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

});

/*=========================================
        BACK TO TOP BUTTON
=========================================*/

const backBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backBtn.style.display = "flex";

    } else {

        backBtn.style.display = "none";

    }

});

backBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/*=========================================
        SMOOTH SCROLL
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

/*=========================================
        TYPING EFFECT
=========================================*/

const typingElement = document.getElementById("typing");

const words = [

    "Luxury",
    "Elegance",
    "Perfection",
    "Excellence"

];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typingEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, letterIndex++);

        if (letterIndex > currentWord.length) {

            deleting = true;

            setTimeout(typingEffect, 1200);

            return;

        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, letterIndex--);

        if (letterIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typingEffect, deleting ? 60 : 120);

}

typingEffect();

/*=========================================
        COUNTER ANIMATION
=========================================*/

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = +counter.dataset.target;

            let count = 0;

            const updateCounter = () => {

                const increment = target / 120;

                count += increment;

                if (count < target) {

                    counter.textContent = Math.floor(count);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.textContent = target + "+";

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});

/*=========================================
        PART 1 END
=========================================*/
/*=========================================
        MENU FILTER
=========================================*/

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        menuCards.forEach(card => {

            if (filter === "all" || card.classList.contains(filter)) {

                card.style.display = "block";

                setTimeout(() => {

                    card.style.opacity = "1";
                    card.style.transform = "scale(1)";

                }, 100);

            } else {

                card.style.opacity = "0";
                card.style.transform = "scale(.9)";

                setTimeout(() => {

                    card.style.display = "none";

                }, 300);

            }

        });

    });

});

/*=========================================
        GALLERY LIGHTBOX
=========================================*/

const galleryImages = document.querySelectorAll(".gallery-grid img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightbox = document.getElementById("closeLightbox");

galleryImages.forEach(image => {

    image.addEventListener("click", () => {

        lightbox.style.display = "flex";

        lightboxImg.src = image.src;

    });

});

closeLightbox.addEventListener("click", () => {

    lightbox.style.display = "none";

});

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.style.display = "none";

    }

});

/*=========================================
        TESTIMONIAL SLIDER
=========================================*/

const testimonials = document.querySelectorAll(".testimonial");

let currentSlide = 0;

function showSlide(index) {

    testimonials.forEach(slide => {

        slide.classList.remove("active");

    });

    testimonials[index].classList.add("active");

}

setInterval(() => {

    currentSlide++;

    if (currentSlide >= testimonials.length) {

        currentSlide = 0;

    }

    showSlide(currentSlide);

}, 4000);

/*=========================================
        SCROLL REVEAL
=========================================*/

const revealItems = document.querySelectorAll(

".menu-card, .stat-card, .chef-grid, .gallery-grid img, .testimonial, .contact-grid"

);

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold:0.15

});

revealItems.forEach(item => {

    item.style.opacity = "0";

    item.style.transform = "translateY(50px)";

    item.style.transition = ".7s ease";

    revealObserver.observe(item);

});

/*=========================================
        ACTIVE NAVIGATION
=========================================*/

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 150;

        const height = section.offsetHeight;

        if (pageYOffset >= top && pageYOffset < top + height) {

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

/*=========================================
        PART 2 END
=========================================*/
/*=========================================
        RESERVATION FORM VALIDATION
=========================================*/

const reservationForm = document.getElementById("reservationForm");
const successModal = document.getElementById("successModal");
const closeModal = document.getElementById("closeModal");

if (reservationForm) {

    reservationForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const guests = document.getElementById("guests").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;

        if (
            name === "" ||
            email === "" ||
            phone === "" ||
            guests === "" ||
            date === "" ||
            time === ""
        ) {

            alert("Please fill in all required fields.");
            return;

        }

        successModal.style.display = "flex";

        reservationForm.reset();

    });

}

if (closeModal) {

    closeModal.addEventListener("click", () => {

        successModal.style.display = "none";

    });

}

window.addEventListener("click", (e) => {

    if (e.target === successModal) {

        successModal.style.display = "none";

    }

});

/*=========================================
        MOBILE MENU
=========================================*/

const menuBtn = document.getElementById("menu-btn");
const navMenu = document.querySelector(".nav-links");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        navMenu.classList.toggle("show");

        menuBtn.classList.toggle("active");

    });

}

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show");

        menuBtn.classList.remove("active");

    });

});

/*=========================================
        CUSTOM CURSOR
=========================================*/

const cursor = document.querySelector(".cursor");
const cursorDot = document.querySelector(".cursor-dot");

document.addEventListener("mousemove", (e) => {

    if (cursor && cursorDot) {

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

        cursorDot.style.left = e.clientX + "px";
        cursorDot.style.top = e.clientY + "px";

    }

});

document.querySelectorAll("a, button").forEach(item => {

    item.addEventListener("mouseenter", () => {

        if (cursor) {

            cursor.style.transform = "scale(1.5)";

        }

    });

    item.addEventListener("mouseleave", () => {

        if (cursor) {

            cursor.style.transform = "scale(1)";

        }

    });

});

/*=========================================
        LAZY LOADING IMAGES
=========================================*/

const lazyImages = document.querySelectorAll("img");

const imageObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const img = entry.target;

            img.classList.add("loaded");

            observer.unobserve(img);

        }

    });

});

lazyImages.forEach(img => {

    imageObserver.observe(img);

});

/*=========================================
        CURRENT YEAR
=========================================*/

const year = new Date().getFullYear();

const footerText = document.querySelector(".footer-bottom p");

if (footerText) {

    footerText.innerHTML =
        `© ${year} ÉTOILE Luxury Restaurant. All Rights Reserved.`;

}

/*=========================================
        INITIALIZE
=========================================*/

console.log("ÉTOILE Luxury Restaurant Loaded Successfully");

