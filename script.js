// Fade-in animation on load
window.onload = function () {
    document.querySelectorAll(".animate").forEach(function (el) {
        el.classList.add("show");
    });
};

// Click animation
function animateCard(card) {
    card.classList.add("click-effect");
    setTimeout(() => {
        card.classList.remove("click-effect");
    }, 300);
}

// Theme toggle
function toggleTheme() {
    document.body.classList.toggle("dark-theme");
}
