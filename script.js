const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("show");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// close menu after clicking a link (mobile)
nav.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    nav.classList.remove("show");
    navToggle.setAttribute("aria-expanded", "false");
  });
});
