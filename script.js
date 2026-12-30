
const CONFIG = {
  phone:     "+385 99 803 9013",                        
  whatsapp:  "385998039013",                             
  instagram: "https://www.instagram.com/lokomotiva_wrestling/",    
  address: "Ul. Đure Crnatka 18, 10000, Zagreb",             
  email: "hklokomotiva@hotmail.com"                        
};

const place = encodeURIComponent(CONFIG.address);
const setLink = (selector, url) => document.querySelectorAll(selector).forEach(a => a.href = url);
setLink(".js-whatsapp", "https://wa.me/" + CONFIG.whatsapp);
setLink(".js-instagram", CONFIG.instagram);
setLink(".js-call", "tel:" + CONFIG.phone.replace(/[^+\d]/g, ""));
document.getElementById("map").src          = "https://www.google.com/maps?q=" + place + "&output=embed";
document.getElementById("address").textContent = CONFIG.address;
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("phone").textContent = CONFIG.phone;
document.getElementById("email").textContent = CONFIG.email;
document.getElementById("email").href = "mailto:" + CONFIG.email;

const TOP_ZONE = 100;   
const nav = document.querySelector("nav");
let lastY = window.scrollY;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  const menuOpen = document.querySelector(".nav-links").classList.contains("open");
  if (y <= TOP_ZONE || menuOpen) nav.classList.remove("hidden");
  else if (Math.abs(y - lastY) < 6) return;         
  else nav.classList.toggle("hidden", y > lastY);
  lastY = y;
}, { passive: true });

function goToPosition(link, getTop) {
  document.querySelectorAll(link).forEach(a => a.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: getTop(), behavior: "smooth" });
  }));
}
goToPosition('a[href="#intro"]', () => 0);
goToPosition('a[href="#team"]', () => {
  const team = document.getElementById("team");
  const spare = Math.max(window.innerHeight - team.offsetHeight, 0);  
  return team.offsetTop - spare / 2;
});

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
menuBtn.addEventListener("click", () => {
  menuBtn.setAttribute("aria-expanded", navLinks.classList.toggle("open"));
});
navLinks.addEventListener("click", (e) => {
  e.target.blur();
  navLinks.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
});
