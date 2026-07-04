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

navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href && href.includes(currentPage)) {
        link.classList.add("active");
    }
});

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
