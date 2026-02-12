/* =========================================================
   HeavenShare – Global Frontend Script
   Works for ALL pages
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    console.log("✅ HeavenShare Frontend Loaded Successfully");

    /* ---------- Navbar Active Link ---------- */
    const links = document.querySelectorAll("nav a");
    links.forEach(link => {
        if (link.href === window.location.href) {
            link.style.color = "#00ffcc";
        }
    });

    /* ---------- Smooth Button Animation ---------- */
    document.querySelectorAll("button, .btn-primary").forEach(btn => {
        btn.addEventListener("mouseenter", () => {
            btn.style.transform = "scale(1.08)";
        });
        btn.addEventListener("mouseleave", () => {
            btn.style.transform = "scale(1)";
        });
    });

    /* ---------- Page Fade-In Effect ---------- */
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 0.8s ease-in-out";
    setTimeout(() => {
        document.body.style.opacity = "1";
    }, 100);

    /* ---------- Card Hover Glow ---------- */
    document.querySelectorAll(".feature-card, .lab-card").forEach(card => {
        card.addEventListener("mouseenter", () => {
            card.style.boxShadow = "0 0 25px rgba(0,255,204,0.8)";
        });
        card.addEventListener("mouseleave", () => {
            card.style.boxShadow = "none";
        });
    });

    /* ---------- Scroll to Top Button ---------- */
    const scrollBtn = document.createElement("button");
    scrollBtn.innerText = "⬆";
    scrollBtn.style.position = "fixed";
    scrollBtn.style.bottom = "30px";
    scrollBtn.style.right = "30px";
    scrollBtn.style.padding = "10px 15px";
    scrollBtn.style.borderRadius = "50%";
    scrollBtn.style.border = "none";
    scrollBtn.style.background = "#00ffcc";
    scrollBtn.style.color = "#000";
    scrollBtn.style.fontSize = "18px";
    scrollBtn.style.display = "none";
    scrollBtn.style.cursor = "pointer";
    document.body.appendChild(scrollBtn);

    window.addEventListener("scroll", () => {
        scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
    });

    scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});