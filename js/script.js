"use strict";

// Tombol Promo
const promoButton = document.querySelector("#promoButton");

if (promoButton) {
  promoButton.addEventListener("click", () => {
    promoButton.textContent = "Promo: Beli 2 gratis 1!";

    console.log("Promo Risol Gurih berhasil ditampilkan.");
  });
}

// Hamburger Menu
const menuButton = document.querySelector("#menuButton");
const navMenu = document.querySelector("#navMenu");

if (menuButton && navMenu) {
  menuButton.addEventListener("click", () => {
    const menuTerbuka = navMenu.classList.toggle("active");

    menuButton.setAttribute("aria-expanded", menuTerbuka);
    menuButton.setAttribute(
      "aria-label",
      menuTerbuka ? "Tutup menu navigasi" : "Buka menu navigasi"
    );
  });
}
