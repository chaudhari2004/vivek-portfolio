
/* ==========================================
   VIVEK CHAUDHARI PORTFOLIO
   JavaScript Functionality
========================================== */


/* 1. DYNAMIC COPYRIGHT YEAR */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* 2. ANIMATED ROLE TEXT */

const roles = [
    "Data Analytics",
    "Python Development",
    "Power BI & SQL",
    "AWS & Cloud",
    "Web Development"
];

const roleText = document.getElementById("roleText");

let roleIndex = 0;

if (roleText) {

    setInterval(() => {

        roleIndex = (roleIndex + 1) % roles.length;

        roleText.style.opacity = "0";

        setTimeout(() => {

            roleText.textContent = roles[roleIndex];

            roleText.style.opacity = "1";

        }, 250);

    }, 2200);

}


/* 3. BACK TO TOP BUTTON */

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* 4. MOBILE NAVBAR AUTO CLOSE */

const navLinks = document.querySelectorAll("#navMenu .nav-link");

const navMenu = document.getElementById("navMenu");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (
            navMenu &&
            navMenu.classList.contains("show")
        ) {

            bootstrap.Collapse
                .getOrCreateInstance(navMenu)
                .hide();

        }

    });

});


/* 5. NAVBAR ACTIVE LINK */

const sections = document.querySelectorAll("header[id], main section[id]");

const navbarLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navbarLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

});


/* 6. PROJECT CARD REVEAL ANIMATION */

const projectCards = document.querySelectorAll(
    ".project-card, .skill-card, .education-card, .timeline-item"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    projectCards.forEach(card => {

        card.classList.add("reveal");

        observer.observe(card);

    });

}
