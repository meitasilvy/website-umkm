"use strict";

const produkUmkm = [
  { nama: "Risol Ayam Suwir", kategori: "Asin", harga: 4000, stok: 12, unggulan: true },
  { nama: "Risol Mayo", kategori: "Asin", harga: 3000, stok: 4, unggulan: true },
  { nama: "Risol Matcha", kategori: "Manis", harga: 3000, stok: 8, unggulan: false },
  { nama: "Risol Coklat Keju", kategori: "Manis", harga: 3000, stok: 0, unggulan: false }
];

produkUmkm.forEach((produk) => {
  console.log("Debug produk:", produk.nama, "stok:", produk.stok);
});
console.table(produkUmkm);

function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nilai);
}

console.log(formatRupiah(produkUmkm[0].harga));

function statusStok(stok) {
  if (stok <= 0) {
    return { label: "Habis", className: "warning" };
  }

  if (stok <= 5) {
    return { label: "Stok terbatas", className: "warning" };
  }

  return { label: "Tersedia", className: "" };
}

function buatKartuProduk(produk) {
  const status = statusStok(produk.stok);

  return `
    <article class="js-product-card">
      <h3>${produk.nama}</h3>
      <p class="category-note">${produk.kategori}</p>
      <p class="price">${formatRupiah(produk.harga)}</p>
      <span class="stock-badge ${status.className}">${status.label}</span>
    </article>
  `;
}

function labelKategori(kategori) {
  switch (kategori) {
    case "Asin":
      return "Varian gurih";
    case "Manis":
      return "Varian manis";
    default:
      return "Produk UMKM";
  }
}

function renderProduk() {
  const grid = document.querySelector("#produk-dinamis");
  const ringkasan = document.querySelector("#produk-ringkasan");
  const unggulan = document.querySelector("#produk-unggulan");

  if (!grid || !ringkasan || !unggulan) {
    console.warn("Target render produk belum lengkap.");
    return;
  }

  const produkTersedia = produkUmkm.filter((produk) => produk.stok > 0);
  const produkUnggulan = produkUmkm.find((produk) => produk.unggulan === true);
  const markupProduk = produkTersedia.map(buatKartuProduk).join("");

  grid.innerHTML = markupProduk;
  ringkasan.textContent = `${produkTersedia.length} produk tersedia dari ${produkUmkm.length} data.`;
  unggulan.textContent = produkUnggulan
    ? `Produk unggulan: ${produkUnggulan.nama}`
    : "Belum ada produk unggulan.";

  console.table(produkUmkm);
}

document.addEventListener("DOMContentLoaded", renderProduk);

function hitungKategori() {
  const ringkasanKategori = {};

  produkUmkm.forEach((produk) => {
    if (ringkasanKategori[produk.kategori]) {
      ringkasanKategori[produk.kategori]++;
    } else {
      ringkasanKategori[produk.kategori] = 1;
    }
  });

  console.log("Ringkasan kategori:", ringkasanKategori);
}

hitungKategori();