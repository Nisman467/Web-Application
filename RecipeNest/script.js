function openLogin() {
    document.getElementById("overlay").style.display = "flex";
}

function closeLogin() {
    document.getElementById("overlay").style.display = "none";
}

function openSignup() {
    document.getElementById("overlay-signup").style.display = "flex";
}

function closeSignup() {
    document.getElementById("overlay-signup").style.display = "none";
}

const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const mobileMenu = document.getElementById("mobileMenu");
const overlay = document.getElementById("overlay");

function openMenu() {
    mobileMenu.classList.add("active");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeMenu() {
    mobileMenu.classList.remove("active");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
}

menuBtn.addEventListener("click", openMenu);
closeBtn.addEventListener("click", closeMenu);
overlay-menu.addEventListener("click", closeMenu);

document.querySelectorAll(".mobile-menu a").forEach(link => {
    link.addEventListener("click", closeMenu);
});
