import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadAbout from "./abt.js";
const homeBtn = document.querySelector(".home");
const menuBtn = document.querySelector(".menu");
const aboutBtn = document.querySelector(".about");

homeBtn.addEventListener("click", loadHome);
menuBtn.addEventListener("click", loadMenu);
aboutBtn.addEventListener("click", loadAbout);

// Optionally, load home by default on page load
loadHome();