"use strict";

// Data produk UMKM
const produkUmkm = [
  { nama: "Risol Ayam Suwir", kategori: "Asin", harga: 4000, stok: 12, unggulan: true },
  { nama: "Risol Mayo", kategori: "Asin", harga: 3000, stok: 4, unggulan: true },
  { nama: "Risol Matcha keju", kategori: "Manis", harga: 3000, stok: 8, unggulan: false },
  { nama: "Risol Coklat Keju", kategori: "Manis", harga: 3000, stok: 0, unggulan: false }
];

// Menampilkan data produk di Console
produkUmkm.forEach((produk) => {
  console.log("Debug produk:", produk.nama, "stok:", produk.stok);
});
console.table(produkUmkm);

// Mengubah angka menjadi format Rupiah
function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nilai);
}

console.log(formatRupiah(produkUmkm[0].harga));

// Menentukan status ketersediaan stok
function statusStok(stok) {
  if (stok <= 0) {
    return { label: "Habis", className: "warning" };
  }

  if (stok <= 5) {
    return { label: "Stok terbatas", className: "warning" };
  }

  return { label: "Tersedia", className: "" };
}

// Membuat tampilan kartu produk dalam bentuk HTML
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

// Menentukan label berdasarkan kategori produk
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

// Membuat elemen kartu produk menggunakan DOM
function buatElemenProduk(produk) {
  const card = document.createElement("article");
  card.classList.add("product-card");

  const title = document.createElement("h3");
  title.textContent = produk.nama;

  const category = document.createElement("p");
  category.classList.add("category-note");
  category.textContent = produk.kategori;

  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = formatRupiah(produk.harga);

  const stock = document.createElement("span");
  const status = statusStok(produk.stok);
  stock.classList.add("stock-badge");

  if (status.className) {
    stock.classList.add(status.className);
  }

  stock.textContent = status.label;

  card.append(title, category, price, stock);

  // Menambahkan tombol untuk menyembunyikan kartu
  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Sembunyikan";
  removeButton.classList.add("ghost-button");

  removeButton.addEventListener("click", () => {
    card.remove();
    produkStatus.textContent = "Satu kartu disembunyikan dari tampilan sementara.";
  });

  card.append(removeButton);

  return card;
}

// Menampilkan pesan ketika produk tidak ditemukan
function buatEmptyState(kategori) {
  const empty = document.createElement("p");
  empty.classList.add("empty-state");
  empty.textContent = `Belum ada produk pada kategori ${kategori}.`;
  return empty;
}

// Mengambil elemen HTML untuk katalog dan filter
const produkGrid = document.querySelector("#produk-dinamis");
const produkStatus = document.querySelector("#produk-ringkasan");
const tombolFilter = document.querySelectorAll("[data-filter]");
const tombolFilterStok = document.querySelectorAll("[data-stock-filter]");

let stokAktif = "Semua";
let kategoriAktif = "Semua";

// Menampilkan produk sesuai kategori dan stok
function renderProduk(kategoriAktif = "Semua") {
  if (!produkGrid || !produkStatus) {
    console.warn("Target render produk tidak ditemukan.");
    return;
  }

  const produkTampil = produkUmkm.filter((produk) => {
    const cocokKategori = kategoriAktif === "Semua" ||
      produk.kategori === kategoriAktif;

    const cocokStok = stokAktif === "Semua" ||
      statusStok(produk.stok).label === stokAktif;

    return cocokKategori && cocokStok;
  });

  produkGrid.replaceChildren();

  produkStatus.textContent =
    `Kategori ${kategoriAktif} menampilkan ${produkTampil.length} produk dari ${produkUmkm.length} total produk.`;

  if (produkTampil.length === 0) {
    produkGrid.append(buatEmptyState(kategoriAktif));
    return;
  }

  produkTampil.forEach((produk) => {
    produkGrid.append(buatElemenProduk(produk));
  });
}

// Menampilkan produk pertama kali
renderProduk();

// Mengatur filter kategori
tombolFilter.forEach((tombol) => {
  tombol.addEventListener("click", (event) => {
    const tombolAktif = event.currentTarget;
    kategoriAktif = tombolAktif.dataset.filter;

    tombolFilter.forEach((item) => item.classList.remove("is-active"));
    tombolAktif.classList.add("is-active");

    renderProduk(kategoriAktif);
  });
});

// Mengatur filter berdasarkan stok
tombolFilterStok.forEach((tombol) => {
  tombol.addEventListener("click", (event) => {
    const tombolAktif = event.currentTarget;
    stokAktif = tombolAktif.dataset.stockFilter;

    tombolFilterStok.forEach((item) => item.classList.remove("is-active"));
    tombolAktif.classList.add("is-active");

    renderProduk(kategoriAktif);
  });
});

// Menghitung jumlah produk berdasarkan kategori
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
