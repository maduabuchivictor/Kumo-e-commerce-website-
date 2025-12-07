const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");
const navIcons = document.querySelector(".nav-icons");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");

  // Only toggle nav-icons if screen width is larger than 768px
  if (window.innerWidth > 768) {
    navIcons.classList.toggle("active");
  }
});
