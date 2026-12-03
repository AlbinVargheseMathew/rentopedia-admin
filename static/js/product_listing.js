/* ---------- Sample data (replace with the API response later) ---------- */
// Field names match the object that add_product.js builds on save
const products = [
  { name: "Canon EOS 200D Camera", category: "Cameras", subcategory: "DSLR", price_per_day: 600, quantity: 5, rating: 4.6, reviews: 28, is_visible: true, image: "../../static/images/products/canon-camera.jpg",
    description: "24 MP DSLR with 18-55 mm lens, battery, charger and bag.",
    features: [{ name: "Brand", value: "Canon" }, { name: "Resolution", value: "24 MP" }] },
  { name: "Bosch Drill Machine", category: "Tools", subcategory: "Power tools", price_per_day: 250, quantity: 12, rating: 4.3, reviews: 17, is_visible: true, image: "../../static/images/products/drill-machine.jpeg",
    description: "Corded impact drill suitable for wood, metal and masonry.",
    features: [{ name: "Brand", value: "Bosch" }] },
  { name: "4-Person Camping Tent", category: "Events", subcategory: "Tents", price_per_day: 350, quantity: 0, rating: 4.1, reviews: 9, is_visible: false, image: "../../static/images/products/tent.jpeg",
    description: "Waterproof dome tent with carry bag and pegs.",
    features: [{ name: "Capacity", value: "4 people" }] },
  { name: "Epson Projector", category: "Electronics", subcategory: "Projectors", price_per_day: 800, quantity: 3, rating: 0, reviews: 0, is_visible: true, image: "../../static/images/products/epson-projector.jpeg",
    description: "Full HD projector with HDMI cable and remote.",
    features: [{ name: "Brand", value: "Epson" }] },
  { name: "Sony A7 III Mirrorless", category: "Cameras", subcategory: "Mirrorless", price_per_day: 1500, quantity: 2, rating: 4.8, reviews: 41, is_visible: true, image: "../../static/images/products/sony-camera.jpeg",
    description: "Full frame mirrorless body with two batteries and a 28-70 mm lens.",
    features: [{ name: "Brand", value: "Sony" }] },
  { name: "GoPro Hero 11", category: "Cameras", subcategory: "Action cameras", price_per_day: 400, quantity: 6, rating: 4.5, reviews: 33, is_visible: true, image: "../../static/images/products/go-pro.jpeg",
    description: "5.3K action camera with mounts and a waterproof case.",
    features: [{ name: "Brand", value: "GoPro" }] },
  { name: "JBL PartyBox Speaker", category: "Electronics", subcategory: "Speakers", price_per_day: 700, quantity: 4, rating: 4.4, reviews: 12, is_visible: true, image: "../../static/images/products/jbl-speaker.jpeg",
    description: "Portable party speaker with light show and two microphone inputs.",
    features: [{ name: "Brand", value: "JBL" }] },
  { name: "Ergonomic Office Chair", category: "Furniture", subcategory: "Chairs", price_per_day: 150, quantity: 10, rating: 4, reviews: 6, is_visible: true, image: "../../static/images/products/ergo-chair.jpeg",
    description: "Mesh back chair with adjustable arms and lumbar support.",
    features: [{ name: "Type", value: "Ergonomic" }] },
  { name: "Folding Banquet Table", category: "Furniture", subcategory: "Tables", price_per_day: 200, quantity: 15, rating: 4.2, reviews: 11, is_visible: true, image: "../../static/images/products/float-table.jpeg",
    description: "6 foot folding table, seats up to eight people.",
    features: [{ name: "Length", value: "6 ft" }] },
  { name: "10 ft Aluminium Ladder", category: "Tools", subcategory: "Ladders", price_per_day: 120, quantity: 0, rating: 3.9, reviews: 5, is_visible: false, image: "../../static/images/products/ladder.jpeg",
    description: "Lightweight foldable ladder with a non-slip base.",
    features: [{ name: "Height", value: "10 ft" }] },
  { name: "Stage Light Set", category: "Events", subcategory: "Lighting", price_per_day: 900, quantity: 5, rating: 0, reviews: 0, is_visible: true, image: "../../static/images/products/stage-light.jpeg",
    description: "Four LED par lights with stands and a DMX controller.",
    features: [{ name: "Lights", value: "4" }] },
  { name: "Electric Scooter", category: "Vehicles", subcategory: "Scooters", price_per_day: 500, quantity: 3, rating: 4.6, reviews: 19, is_visible: true, image: "../../static/images/products/e-scooter.jpeg",
    description: "Foldable scooter with 25 km range, helmet included.",
    features: [{ name: "Range", value: "25 km" }] }];

// Grey box with the first letter, used when a product has no image
function placeholder(name) {
  const letter = name.charAt(0).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96">
    <rect width="96" height="96" fill="#EEEDF4"/>
    <text x="48" y="60" font-family="sans-serif" font-size="36" text-anchor="middle" fill="#694FAF">${letter}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

/* ---------- Table ---------- */
const tableBody = document.getElementById("productRows");
const rowTemplate = document.getElementById("rowTemplate");

function ratingText(product) {
  return product.reviews ? product.rating.toFixed(1) : "No reviews";
}

function setBadge(element, active) {
  element.textContent = active ? "Active" : "Inactive";
  element.className = "badge js-status " + (active ? "is-active" : "is-inactive");
}

const PAGE_SIZE = 10;
let currentPage = 1;

function renderProducts() {
  const total = products.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (currentPage > totalPages) currentPage = totalPages; // e.g. after deleting the last row of a page

  tableBody.innerHTML = "";
  document.getElementById("productCount").textContent = total;

  if (total === 0) {
    tableBody.innerHTML = '<tr><td colspan="7" class="empty">No products yet. Use "Add Product" to create one.</td></tr>';
    renderPagination(0, 1);
    return;
  }

  // Only the products of the current page are drawn
  const start = (currentPage - 1) * PAGE_SIZE;
  products.slice(start, start + PAGE_SIZE).forEach((product, i) => {
    const row = rowTemplate.content.cloneNode(true);
    // textContent keeps names typed by users from running as HTML
    const find = (selector) => row.querySelector(selector);

    find(".js-no").textContent = start + i + 1;
    find(".js-name").textContent = product.name;
    find(".js-image").src = product.image || placeholder(product.name);
    find(".js-image").alt = product.name;
    find(".js-quantity").textContent = product.quantity;
    find(".js-star").hidden = !product.reviews;
    find(".js-rating").textContent = ratingText(product);
    find(".js-count").textContent = product.reviews ? `(${product.reviews})` : "";

    const toggle = find(".js-toggle");
    toggle.checked = product.is_visible;
    toggle.setAttribute("aria-label", "Active status of " + product.name);
    toggle.addEventListener("change", () => {
      product.is_visible = toggle.checked;
    });

    const viewButton = find(".js-view");
    viewButton.setAttribute("aria-label", "View " + product.name);
    viewButton.addEventListener("click", () => openModal(product));

    const deleteButton = find(".js-delete");
    deleteButton.setAttribute("aria-label", "Delete " + product.name);
    deleteButton.addEventListener("click", () => askDelete(product));

    tableBody.appendChild(row);
  });

  renderPagination(total, totalPages);
}

/* ---------- Pagination ---------- */
// Page numbers to show, with "..." when there are many pages
function pageList(totalPages) {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const pages = [1];
  const from = Math.max(2, currentPage - 1);
  const to = Math.min(totalPages - 1, currentPage + 1);
  if (from > 2) pages.push("...");
  for (let p = from; p <= to; p++) pages.push(p);
  if (to < totalPages - 1) pages.push("...");
  pages.push(totalPages);
  return pages;
}

function renderPagination(total, totalPages) {
  document.getElementById("pagination").hidden = total === 0;
  const start = (currentPage - 1) * PAGE_SIZE;
  document.getElementById("pageInfo").textContent =
    `Showing ${start + 1} to ${Math.min(start + PAGE_SIZE, total)} of ${total} entries`;

  const nav = document.getElementById("pageButtons");
  nav.innerHTML = "";
  nav.hidden = totalPages <= 1;

  const addButton = (label, page, { active = false, disabled = false, name = "" } = {}) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "page-btn" + (active ? " active" : "");
    button.textContent = label;
    button.disabled = disabled;
    if (name) button.setAttribute("aria-label", name);
    if (active) button.setAttribute("aria-current", "page");
    button.addEventListener("click", () => {
      currentPage = page;
      renderProducts();
    });
    nav.appendChild(button);
  };

  addButton("\u00AB", 1, { disabled: currentPage === 1, name: "First page" });
  addButton("\u2039", currentPage - 1, { disabled: currentPage === 1, name: "Previous page" });
  pageList(totalPages).forEach((p) => {
    if (p === "...") {
      const dots = document.createElement("span");
      dots.className = "page-dots";
      dots.textContent = "...";
      nav.appendChild(dots);
    } else {
      addButton(p, p, { active: p === currentPage, name: "Page " + p });
    }
  });
  addButton("\u203A", currentPage + 1, { disabled: currentPage === totalPages, name: "Next page" });
  addButton("\u00BB", totalPages, { disabled: currentPage === totalPages, name: "Last page" });
}

/* ---------- Delete ---------- */
const deleteModal = document.getElementById("deleteModal");
let pendingDelete = null;

function askDelete(product) {
  pendingDelete = product;
  document.getElementById("deleteName").textContent = product.name;
  deleteModal.showModal();
}

document.getElementById("deleteCancel").addEventListener("click", () => deleteModal.close());
document.getElementById("deleteConfirm").addEventListener("click", () => {
  // Later: send a DELETE request to the API first, then remove it here
  products.splice(products.indexOf(pendingDelete), 1);
  pendingDelete = null;
  deleteModal.close();
  renderProducts();
});
deleteModal.addEventListener("click", (event) => {
  if (event.target === deleteModal) deleteModal.close();
});

/* ---------- View modal ---------- */
const modal = document.getElementById("productModal");
const byId = (id) => document.getElementById(id);

function openModal(product) {
  byId("modalName").textContent = product.name;
  byId("modalImage").src = product.image || placeholder(product.name);
  byId("modalImage").alt = product.name;
  byId("modalCategory").textContent = product.category;
  byId("modalSubcategory").textContent = product.subcategory || "None";
  byId("modalPrice").textContent = "₹" + product.price_per_day.toLocaleString("en-IN") + " / day";
  byId("modalQuantity").textContent = product.quantity;
  byId("modalReview").textContent = product.reviews
    ? `${ratingText(product)} out of 5 (${product.reviews} reviews)`
    : "No reviews";
  setBadge(byId("modalStatus"), product.is_visible);
  byId("modalDescription").textContent = product.description;
  const chips = byId("modalFeatures");
  chips.innerHTML = "";
  product.features.forEach((feature) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = `${feature.name}: ${feature.value}`;
    chips.appendChild(chip);
  });
  modal.showModal(); // Esc key and focus handling come built in
}

byId("modalClose").addEventListener("click", () => modal.close());
// A click on the dark backdrop targets the dialog itself
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

renderProducts();

/* ---------- Sidebar toggle ---------- */
const sidebar = document.getElementById("sidebar");

// Wide screens start expanded, smaller screens start collapsed (the HTML default)
if (window.innerWidth >= 1024) sidebar.classList.remove("collapsed");

document.querySelectorAll(".js-sidebar-toggle").forEach((btn) => {
  btn.addEventListener("click", () => sidebar.classList.toggle("collapsed"));
});

/* ---------- Sidebar dropdowns (Category and Products) ---------- */
document.querySelectorAll(".nav-group").forEach((group) => {
  const button = group.querySelector("button.nav-item, .submenu-toggle");

  button.addEventListener("click", () => {
    if (sidebar.classList.contains("collapsed")) {
      sidebar.classList.remove("collapsed");
      group.classList.add("open");
    } else {
      group.classList.toggle("open");
    }
    button.setAttribute("aria-expanded", group.classList.contains("open"));
  });
});