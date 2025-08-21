// menu toggle
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

// typing speed
var typed = new Typed(".typing-text", {
    strings: [
        "frontend development",
        "backend development",
        "MERN Stack Development",
        "Full Stack Development",
        "web development"
    ],
    typeSpeed: 50,
    backSpeed: 25,
    backDelay: 500,
    loop: true,
    showCursor: true,
    cursorChar: '|'
});


