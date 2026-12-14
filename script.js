// Theme toggle (Dark default + Light Frosted Glass)
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

function applyTheme(mode) {
    const isLight = mode === "light";
    body.classList.toggle("light", isLight);
    themeToggle.innerHTML = isLight
        ? '<i class="fas fa-moon"></i>'
        : '<i class="fas fa-sun"></i>';
}

applyTheme(localStorage.getItem("portfolio_theme") || "dark");

themeToggle?.addEventListener("click", () => {
    const next = body.classList.contains("light") ? "dark" : "light";
    localStorage.setItem("portfolio_theme", next);
    applyTheme(next);
});

// Mobile navbar drawer
const menuToggle = document.getElementById("menu-toggle");
const navLinksContainer = document.getElementById("nav-links");

menuToggle?.addEventListener("click", () => {
    const open = navLinksContainer.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinksContainer?.classList.remove("open");
        menuToggle?.setAttribute("aria-expanded", "false");
    });
});

// Project category filters
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.dataset.filter;
        projectCards.forEach((card) => {
            const match = filter === "all" || card.dataset.category === filter;
            card.classList.toggle("hidden", !match);
        });
    });
});

// Copy email helper
const copyBtn = document.getElementById("copy-email-btn");
copyBtn?.addEventListener("click", async () => {
    const label = copyBtn.querySelector("span");
    try {
        await navigator.clipboard.writeText("adithyansumesh.10a@gmail.com");
        if (label) label.textContent = "Copied!";
        setTimeout(() => {
            if (label) label.textContent = "Copy Email";
        }, 1800);
    } catch {
        window.location.href = "mailto:adithyansumesh.10a@gmail.com";
    }
});

// Scroll reveal
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);
revealEls.forEach((el) => observer.observe(el));

// Active navigation link highlighting
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let activeId = "";
    sections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 160) {
            activeId = sec.id;
        }
    });
    navAnchors.forEach((a) => {
        a.classList.toggle("active-link", a.getAttribute("href") === `#${activeId}`);
    });
});
