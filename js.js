/* ===== MENU TOGGLE ===== */
const menuButton = document.getElementById("menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");
    menuButton.innerHTML = isOpen ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", isOpen);
});

/* ===== SCROLL PROGRESS BAR ===== */
const progressBar = document.getElementById("scroll-progress");

window.addEventListener("scroll", () => {
    const height = document.body.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / height) * 100;
    progressBar.style.width = progress + "%";
});

/* ===== FORM HANDLE ===== */
const form = document.getElementById("contact-form");
const msg = document.getElementById("form-message");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (name === "" || email === "") {
        msg.textContent = "Please fill all fields.";
        msg.style.color = "red";
    } else {
        msg.textContent = "Message sent! Thank you.";
        msg.style.color = "lightgreen";
        form.reset();
    }
});
