
// =========================================
// PORTFOLIO WEBSITE JAVASCRIPT
// =========================================

// Theme Toggle
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// Load Saved Theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    body.classList.add("dark");
    themeToggle.innerHTML =
        '<i class="fas fa-sun"></i>';
}

// Theme Switch
themeToggle.addEventListener("click", () => {

    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeToggle.innerHTML =
            '<i class="fas fa-sun"></i>';

    } else {

        localStorage.setItem("theme", "light");

        themeToggle.innerHTML =
            '<i class="fas fa-moon"></i>';
    }

});


// =========================================
// SCROLL REVEAL ANIMATION
// =========================================

const revealElements =
    document.querySelectorAll(".reveal");

function revealOnScroll() {

    revealElements.forEach((element) => {

        const windowHeight =
            window.innerHeight;

        const revealTop =
            element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (
            revealTop <
            windowHeight - revealPoint
        ) {

            element.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    revealOnScroll
);

window.addEventListener(
    "load",
    revealOnScroll
);


// =========================================
// ACTIVE NAVIGATION LINK
// =========================================

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            current =
                section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove(
            "active-link"
        );

        if (
            link.getAttribute("href") ===
            `#${current}`
        ) {

            link.classList.add(
                "active-link"
            );

        }

    });

});


// =========================================
// SMOOTH SCROLL
// =========================================

navLinks.forEach(link => {

    link.addEventListener(
        "click",
        (e) => {

            e.preventDefault();

            const target =
                document.querySelector(
                    link.getAttribute("href")
                );

            if (target) {

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }
    );

});


// =========================================
// TYPEWRITER EFFECT
// =========================================

const subtitle =
    document.querySelector(
        ".hero-content h3"
    );

if (subtitle) {

    const originalText =
        subtitle.textContent;

    subtitle.textContent = "";

    let index = 0;

    function typeWriter() {

        if (
            index <
            originalText.length
        ) {

            subtitle.textContent +=
                originalText.charAt(index);

            index++;

            setTimeout(
                typeWriter,
                40
            );
        }

    }

    window.addEventListener(
        "load",
        typeWriter
    );

}


// =========================================
// BUTTON RIPPLE EFFECT
// =========================================

const buttons =
    document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener(
        "mouseenter",
        () => {

            button.style.transform =
                "translateY(-4px)";

        }
    );

    button.addEventListener(
        "mouseleave",
        () => {

            button.style.transform =
                "translateY(0)";

        }
    );

});


// =========================================
// SCROLL TO TOP ON REFRESH
// =========================================

window.onbeforeunload = () => {

    window.scrollTo(0, 0);

};


// =========================================
// CONSOLE MESSAGE
// =========================================

console.log(
    "%cPortfolio Loaded Successfully 🚀",
    "color:#4f46e5;font-size:16px;font-weight:bold;"
);

