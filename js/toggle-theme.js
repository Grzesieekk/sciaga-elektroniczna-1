const themeIcon = document.getElementById("theme-icon");

document.getElementById("theme-toggle").onclick = () => {
  const isDark = document.body.classList.toggle("dark");
  themeIcon.src = isDark ? "/assets/moon.svg" : "/assets/sun.svg";
};
