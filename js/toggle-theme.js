const toggleButton = document.getElementById("theme-toggle");
const section = document.querySelector("section");

toggleButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  section.classList.toggle("dark-section");
});
