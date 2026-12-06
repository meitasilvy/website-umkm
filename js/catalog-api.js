const DATA_URL = "data/products.json";

// Mengambil elemen HTML
const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");

const tombolFilter = document.querySelectorAll("[data-filter]");
const tombolFilterStok = document.querySelectorAll("[data-stock-filter]");

let products = [];
let activeCategory = "Semua";
let activeStock = "Semua";

// Menampilkan status katalog
function setStatus(state, message) {
  catalogStatus.className = "catalog-status";

  if (state) {
    catalogStatus.classList.add(state);
  }

  catalogStatus.textContent = message;
}

// Mengubah angka menjadi format Rupiah
function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nilai);
}

// Membuat kartu produk
function createProductCard(product) {
  const card = document.createElement("article");
  card.classList.add("product-card");

  const title = document.createElement("h3");
  title.textContent = product.name;

  const category = document.createElement("p");
  category.classList.add("category-note");
  category.textContent = product.category;

  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = formatRupiah(product.price);

  const stock = document.createElement("span");
  stock.classList.add("stock-badge");

  if (product.stock <= 0) {
    stock.textContent = "Habis";
    stock.classList.add("warning");
  } else if (product.stock <= 5) {
    stock.textContent = "Stok terbatas";
    stock.classList.add("warning");
  } else {
    stock.textContent = "Tersedia";
  }

  card.append(title, category, price, stock);

  return card;
}

// Menampilkan pesan jika produk kosong
function createEmptyState() {
  const empty = document.createElement("p");
  empty.classList.add("empty-state");
  empty.textContent = "Belum ada produk yang sesuai dengan filter.";

  return empty;
}

// Menampilkan daftar produk
function renderProducts(items) {
  produkGrid.replaceChildren();

  if (items.length === 0) {
    produkGrid.append(createEmptyState());
    produkRingkasan.textContent = "0 produk ditemukan.";
    setStatus("success", "Tidak ada produk yang sesuai dengan filter.");
    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  produkRingkasan.textContent = `Menampilkan ${items.length} produk.`;
  setStatus("success", "Data produk berhasil dimuat.");
}

// Menampilkan produk unggulan
function renderFeaturedProducts() {
  const featuredProducts = products.filter(
    (product) => product.featured === true
  );

  produkUnggulan.textContent =
    "Produk unggulan: " +
    featuredProducts.map((product) => product.name).join(", ");
}

// Memfilter produk berdasarkan kategori dan stok
function applyFilter() {
  const filtered = products.filter((product) => {
    const cocokKategori =
      activeCategory === "Semua" ||
      product.category.toLowerCase() === activeCategory.toLowerCase();

    let cocokStok = true;

    if (activeStock === "Tersedia") {
      cocokStok = product.stock > 5;
    } else if (activeStock === "Stok terbatas") {
      cocokStok = product.stock > 0 && product.stock <= 5;
    } else if (activeStock === "Habis") {
      cocokStok = product.stock <= 0;
    }

    return cocokKategori && cocokStok;
  });

  renderProducts(filtered);
}

// Mengatur tombol filter kategori
tombolFilter.forEach((button) => {
  button.addEventListener("click", (event) => {
    tombolFilter.forEach((item) => item.classList.remove("is-active"));
    event.currentTarget.classList.add("is-active");

    activeCategory = event.currentTarget.dataset.filter;
    applyFilter();
  });
});

// Mengatur tombol filter stok
tombolFilterStok.forEach((button) => {
  button.addEventListener("click", (event) => {
    tombolFilterStok.forEach((item) => item.classList.remove("is-active"));
    event.currentTarget.classList.add("is-active");

    activeStock = event.currentTarget.dataset.stockFilter;
    applyFilter();
  });
});

// Mengambil data produk dari file JSON
async function loadProducts() {
  try {
    setStatus("loading", "Memuat data produk...");

    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    const data = await response.json();

    // Memastikan data berbentuk array
    if (!Array.isArray(data)) {
      throw new Error("Format data produk tidak valid.");
    }

    products = data;

    console.log("Isi products:", products);

    renderFeaturedProducts();
    applyFilter();

  } catch (error) {
    setStatus("error", `Gagal memuat produk: ${error.message}`);
    console.error("Kesalahan memuat produk:", error);
  }
}

// Menjalankan pemuatan data
loadProducts();
