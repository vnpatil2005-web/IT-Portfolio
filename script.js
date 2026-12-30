
/* =====================================================
   VAIBHAV PATIL - PORTFOLIO JAVASCRIPT
===================================================== */


/* ================= 1. TYPING ANIMATION ================= */

const typingText = document.getElementById("typingText");

const words = [
    "Full Stack Developer",
    "AI Integration Enthusiast",
    "C++ Programmer",
    "Tech Explorer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentWord.substring(0, charIndex);

    let speed = isDeleting ? 45 : 90;

    if (!isDeleting && charIndex === currentWord.length) {
        speed = 1600;
        isDeleting = true;
    }

    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


/* ================= 2. SCROLL REVEAL ANIMATION ================= */

const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-zoom"
);

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            const element = entry.target;

            if (entry.isIntersecting) {

                // Find the element's position among siblings
                const siblings = Array.from(
                    element.parentElement.children
                ).filter((item) =>
                    item.matches(
                        ".reveal, .reveal-left, .reveal-right, .reveal-zoom"
                    )
                );

                const index = siblings.indexOf(element);

                // Add a small staggered delay
                element.style.transitionDelay =
                    `${(index % 5) * 100}ms`;

                element.classList.add("active");

            } else {

                // Reset when element leaves the viewport
                element.classList.remove("active");
                element.style.transitionDelay = "0ms";

            }

        });

    },
    {
        threshold: 0.15,
        rootMargin: "0px 0px -35px 0px"
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});


/* ================= 3. MOBILE NAVIGATION ================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function closeMenu() {

    if (!menuBtn || !navLinks) return;

    navLinks.classList.remove("active");

    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open navigation menu");

    menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

}

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuBtn.setAttribute("aria-expanded", String(isOpen));

        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuBtn.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });


    // Close menu after selecting a navigation link

    navLinks.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", closeMenu);

    });


    // Close menu when clicking outside

    document.addEventListener("click", (event) => {

        if (
            navLinks.classList.contains("active") &&
            !navLinks.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            closeMenu();
        }

    });


    // Close menu with Escape key

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    // Close menu when switching to desktop layout

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            closeMenu();
        }

    });

}


/* ================= 4. NAVBAR SCROLL EFFECT ================= */

const navbar = document.querySelector(".navbar");

function handleNavbarScroll() {

    if (!navbar) return;

    if (window.scrollY > 40) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", handleNavbarScroll, {
    passive: true
});

handleNavbarScroll();


/* ================= 5. ACTIVE NAVIGATION LINK ================= */

const sections = document.querySelectorAll(
    "main section[id]"
);

const navigationLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]:not(.nav-contact)'
);

const sectionObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const currentId = entry.target.getAttribute("id");

                navigationLinks.forEach((link) => {

                    link.classList.remove("active-link");

                    if (
                        link.getAttribute("href") === `#${currentId}`
                    ) {
                        link.classList.add("active-link");
                    }

                });

            }

        });

    },
    {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
    }
);

sections.forEach((section) => {
    sectionObserver.observe(section);
});


/* ================= 6. DYNAMIC COPYRIGHT YEAR ================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* ================= 7. SMOOTH ANCHOR NAVIGATION ================= */

// Support smooth navigation while keeping normal browser links.

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth",
                block: "start"
            });

            // Update URL hash without jumping
            history.replaceState(null, "", targetId);

        }

    });

});


/* ================= 8. PAGE INITIALIZATION ================= */

document.addEventListener("DOMContentLoaded", () => {

    // Keep the page at the top when first opened
    // unless a section URL was supplied.

    if (!window.location.hash) {
        window.scrollTo(0, 0);
    }

    // Refresh navbar state
    handleNavbarScroll();

});


/* ================= 9. REDUCED MOTION SUPPORT ================= */

// Avoid starting the typing animation for visitors
// who prefer reduced motion.

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    if (typingText) {
        typingText.textContent = "Developer Enthusiast";
    }

}

