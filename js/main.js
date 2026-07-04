const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    const target = Number(counter.getAttribute("data-target"));
    let count = 0;
    const speed = target / 100;

    const updateCounter = () => {
        if (count < target) {
            count += speed;
            counter.innerText = Math.ceil(count);
            requestAnimationFrame(updateCounter);
        } else {
            if (target === 95 || target === 100) {
                counter.innerText = target + "%";
            } else {
                counter.innerText = target + "+";
            }
        }
    };

    updateCounter();
});

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    reveals.forEach(section => {
        const windowHeight = window.innerHeight;
        const revealTop = section.getBoundingClientRect().top;
        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {
            section.classList.add("active");
        }
    });
}

const currentPage = window.location.pathname.split("/").pop() || "index.html";
const navLinks = document.querySelectorAll(".nav-links a");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-links");

navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href && href.includes(currentPage)) {
        link.classList.add("active");
    }
});

function closeMobileNav() {
    if (!navToggle || !navMenu) {
        return;
    }

    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    navMenu.classList.remove("open");
    document.body.classList.remove("nav-open");
}

if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");

        navToggle.classList.toggle("active", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
        document.body.classList.toggle("nav-open", isOpen);
    });

    navLinks.forEach(link => {
        link.addEventListener("click", closeMobileNav);
    });

    window.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMobileNav();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 850) {
            closeMobileNav();
        }
    });
}

document.querySelectorAll(".faq-item summary").forEach(summary => {
    summary.addEventListener("click", event => {
        const item = summary.parentElement;

        if (!item || !item.classList.contains("faq-item")) {
            return;
        }

        event.preventDefault();

        if (item.open) {
            item.classList.add("is-closing");

            window.setTimeout(() => {
                item.open = false;
                item.classList.remove("is-closing");
            }, 350);
        } else {
            item.open = true;
            item.classList.add("is-closing");
            requestAnimationFrame(() => {
                item.classList.remove("is-closing");
            });
        }
    });
});

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
