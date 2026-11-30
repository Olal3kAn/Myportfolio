// Naviggation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});

// Automatic Copyright Year

document.getElementById("year").textContent = new Date().getFullYear();

// Project card
const tour = document.getElementById("tour");

tour.addEventListener("click", () => {
    window.location.href = "https://afri-vista-khaki.vercel.app/";
});
