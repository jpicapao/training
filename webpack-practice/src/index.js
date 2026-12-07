// index.js
import "./styles.css";
import { greeting } from "./greeting.js";
import { loadHome } from "./home.js";
import { loadAbout } from "./about.js";
import { loadMenu } from "./menu.js";
// src/index.js

const btnHome = document.querySelector(".home");
const btnAbout = document.querySelector(".about");
const btnMenu = document.querySelector(".menu");
const content = document.getElementById("content");

loadHome();

btnHome.addEventListener("click", () => {
    content.textContent = "";
    loadHome();
})
btnAbout.addEventListener("click", () => {
    content.textContent = "";

    loadAbout();
})
btnMenu.addEventListener("click", () => {
    content.textContent = "";

    loadMenu();
})



