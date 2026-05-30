const progressBar = document.getElementById("progress-bar");
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".navbar a");
const backTop = document.querySelector(".back-top");

/* =========================
   PROGRESS BAR (STABILE)
========================= */
window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;

    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = progress + "%";
});

/* =========================
   NAV ACTIVE (FIX VERO)
========================= */
window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const rect = section.getBoundingClientRect();

        if (rect.top <= 200 && rect.bottom >= 200) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

/* =========================
   BACK TO TOP (STABILE)
========================= */
window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backTop.classList.add("show");
    } else {
        backTop.classList.remove("show");
    }
});

/* =========================
   ANIMAZIONE SEZIONI (SICURA)
========================= */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => observer.observe(section));