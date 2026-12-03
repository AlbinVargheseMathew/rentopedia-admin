/* =========================================================
   Rentopedia Admin - Add Product page
   Plain JavaScript, no libraries.
   ========================================================= */

/* ---------- Sample data (later this will come from the Django API) ---------- */
const CATEGORIES = {
  "Cameras": ["DSLR", "Mirrorless", "Action cameras", "Lenses"],
  "Electronics": ["Laptops", "Projectors", "Speakers", "Gaming consoles"],
  "Furniture": ["Chairs", "Tables", "Sofas"],
  "Tools": ["Power tools", "Hand tools", "Ladders"],
  "Events": ["Lighting", "Tents", "Sound systems"],
  "Vehicles": ["Bikes", "Scooters", "Cars"],
};
const MAX_IMAGES = 5;

/* ---------- Element references ---------- */
const $ = (id) => document.getElementById(id);
const sidebar = $("sidebar");
const form = $("productForm");
const nameInput = $("name");
const categorySel = $("category");
const subSel = $("subcategory");
const priceInput = $("price");
const qtyInput = $("quantity");
const descInput = $("description");
const visibleInput = $("visible");

let images = []; // each item: { url, file }

/* ---------- Sidebar toggle ---------- */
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

/* ---------- Category dropdowns ---------- */
Object.keys(CATEGORIES).forEach((cat) => {
  const option = document.createElement("option");
  option.value = cat;
  option.textContent = cat;
  categorySel.appendChild(option);
});

categorySel.addEventListener("change", () => {
  const subs = CATEGORIES[categorySel.value] || [];
  subSel.innerHTML = "";

  const first = document.createElement("option");
  first.value = "";
  first.textContent = subs.length ? "Select subcategory" : "Select a category first";
  subSel.appendChild(first);

  subs.forEach((s) => {
    const option = document.createElement("option");
    option.value = s;
    option.textContent = s;
    subSel.appendChild(option);
  });
  subSel.disabled = subs.length === 0;
  updatePreview();
});

/* ---------- Images ---------- */
$("imageInput").addEventListener("change", (e) => {
  for (const file of Array.from(e.target.files)) {
    if (images.length >= MAX_IMAGES) {
      showToast("You can add up to 5 images.");
      break;
    }
    images.push({ url: URL.createObjectURL(file), file });
  }
  e.target.value = ""; // lets you pick the same file again later
  renderImages();
  updatePreview();
});

function renderImages() {
  const grid = $("imageGrid");
  grid.innerHTML = "";

  images.forEach((img, i) => {
    const thumb = document.createElement("div");
    thumb.className = "thumb";
    thumb.innerHTML = `
      <img alt="Product image ${i + 1}" />
      ${i === 0 ? '<span class="thumb-badge">Cover</span>' : ""}
      <div class="thumb-actions">
        ${i !== 0 ? `<button type="button" data-cover="${i}">Make cover</button>` : ""}
        <button type="button" class="remove" data-remove="${i}">Remove</button>
      </div>`;
    thumb.querySelector("img").src = img.url;
    grid.appendChild(thumb);
  });

  $("imgCount").textContent = `${images.length} / ${MAX_IMAGES}`;
  $("imageHint").hidden = images.length > 0;
  $("addImagesBtn").classList.toggle("disabled", images.length >= MAX_IMAGES);
  if (images.length) $("imgErr").hidden = true;
}

// One listener on the grid handles every thumbnail button
$("imageGrid").addEventListener("click", (e) => {
  const remove = e.target.dataset.remove;
  const cover = e.target.dataset.cover;

  if (remove !== undefined) {
    URL.revokeObjectURL(images[remove].url);
    images.splice(remove, 1);
  } else if (cover !== undefined) {
    const [picked] = images.splice(cover, 1);
    images.unshift(picked);
  } else {
    return;
  }
  renderImages();
  updatePreview();
});

/* ---------- Features (name / value boxes) ---------- */
function addFeatureRow(name = "", value = "") {
  const item = document.createElement("div");
  item.className = "feature-item";
  item.innerHTML = `
    <div class="feature-item-top">
      <span>Feature</span>
      <button type="button" class="feature-remove">Remove</button>
    </div>
    <div class="form-group">
      <label class="label">Name</label>
      <input class="field f-name" type="text" placeholder="e.g. Brand" />
    </div>
    <div class="form-group">
      <label class="label">Value</label>
      <input class="field f-value" type="text" placeholder="e.g. Canon" />
    </div>`;
  item.querySelector(".f-name").value = name;
  item.querySelector(".f-value").value = value;
  $("featureList").appendChild(item);
  addClearButtons(item); // give the new feature inputs their x button
}

$("addFeature").addEventListener("click", () => addFeatureRow());

$("featureList").addEventListener("click", (e) => {
  if (e.target.classList.contains("feature-remove")) {
    e.target.closest(".feature-item").remove();
    updatePreview();
  }
});
$("featureList").addEventListener("input", updatePreview);

function getFeatures() {
  return Array.from(document.querySelectorAll(".feature-item"))
    .map((item) => ({
      name: item.querySelector(".f-name").value.trim(),
      value: item.querySelector(".f-value").value.trim(),
    }))
    .filter((f) => f.name && f.value);
}

/* ---------- Live preview ---------- */
function updatePreview() {
  // name
  const name = nameInput.value.trim();
  $("pvName").textContent = name || "Product name";
  $("pvName").classList.toggle("empty", !name);

  // description
  $("pvDesc").textContent = descInput.value.trim() || "Your description will appear here.";
  $("descCount").textContent = descInput.value.length;

  // price
  const price = Number(priceInput.value);
  $("pvPrice").textContent = "₹" + (price ? price.toLocaleString("en-IN") : "0");

  // category badge (subcategory if chosen, otherwise the main category)
  const badgeText = subSel.value || categorySel.value;
  $("pvBadge").textContent = badgeText;
  $("pvBadge").hidden = !badgeText;

  // cover image
  const hasImage = images.length > 0;
  $("pvImage").hidden = !hasImage;
  $("pvPlaceholder").hidden = hasImage;
  if (hasImage) $("pvImage").src = images[0].url;

  // first three features as small chips
  const chips = $("pvFeatures");
  chips.innerHTML = "";
  getFeatures().slice(0, 3).forEach((f) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = `${f.name}: ${f.value}`; // textContent keeps user input safe
    chips.appendChild(chip);
  });

  // stock
  const qty = Number(qtyInput.value);
  $("pvStock").textContent = qty ? `${qty} available` : "";
  $("pvStock").hidden = !qty;

  // visibility text
  $("visibleText").textContent = visibleInput.checked ? "Visible to customers" : "Hidden from customers";
}

[nameInput, categorySel, subSel, priceInput, qtyInput, descInput, visibleInput].forEach((el) => {
  el.addEventListener("input", updatePreview);
  el.addEventListener("change", updatePreview);
});

/* ---------- Validation and submit ---------- */
function setInvalid(input, bad) {
  input.classList.toggle("invalid", bad);
  const msg = input.closest(".form-group").querySelector(".error");
  if (msg) msg.hidden = !bad;
}

function validate() {
  const checks = [
    [nameInput, nameInput.value.trim() === ""],
    [categorySel, categorySel.value === ""],
    [priceInput, !(Number(priceInput.value) > 0)],
    [qtyInput, !(Number(qtyInput.value) >= 1)],
  ];
  checks.forEach(([el, bad]) => setInvalid(el, bad));

  const noImage = images.length === 0;
  $("imgErr").hidden = !noImage;

  return !checks.some(([, bad]) => bad) && !noImage;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!validate()) {
    showToast("Please fix the highlighted fields.");
    const firstBad = document.querySelector(".invalid") || $("imgErr");
    firstBad.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  // This object is what you will send to the Django API later
  const product = {
    name: nameInput.value.trim(),
    category: categorySel.value,
    subcategory: subSel.value,
    price_per_day: Number(priceInput.value),
    quantity: Number(qtyInput.value),
    description: descInput.value.trim(),
    features: getFeatures(),
    is_visible: visibleInput.checked,
    images: images.map((i) => i.file),
  };
  console.log("Product ready to save:", product);
  showToast("Product saved (demo only, check the console).");
});

/* ---------- Reset and cancel ---------- */
function resetForm() {
  form.reset();
  images.forEach((i) => URL.revokeObjectURL(i.url));
  images = [];
  $("featureList").innerHTML = "";
  addFeatureRow();

  subSel.innerHTML = '<option value="">Select a category first</option>';
  subSel.disabled = true;

  form.querySelectorAll(".invalid").forEach((el) => setInvalid(el, false));
  $("imgErr").hidden = true;
  renderImages();
  syncClearButtons(); // form.reset() fires no input events, so refresh the x buttons
  updatePreview();
}
$("resetBtn").addEventListener("click", resetForm);
$("cancelBtn").addEventListener("click", () => {
  if (confirm("Discard this product and go back?")) history.back();
});

/* ---------- Toast ---------- */
let toastTimer;
function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}
/* ---------- Clear (x) buttons inside inputs ---------- */
function addClearButtons(root = document) {
  root.querySelectorAll('input[type="text"].field, input[type="number"].field, textarea.field').forEach((el) => {
    if (el.parentElement.classList.contains("input-wrap")) return; // already done

    const wrap = document.createElement("div");
    wrap.className = "input-wrap";
    wrap.classList.toggle("is-textarea", el.tagName === "TEXTAREA");
    el.parentNode.insertBefore(wrap, el);
    wrap.appendChild(el);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "clear-btn";
    btn.setAttribute("aria-label", "Clear");
    btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
    wrap.appendChild(btn);

    const sync = () => wrap.classList.toggle("has-value", el.value !== "");
    el.addEventListener("input", sync);
    btn.addEventListener("click", () => {
      el.value = "";
      sync();
      el.dispatchEvent(new Event("input", { bubbles: true })); // updates the live preview
      el.focus();
    });
    sync();
  });
}

function syncClearButtons() {
  document.querySelectorAll(".input-wrap").forEach((w) => {
    w.classList.toggle("has-value", w.querySelector(".field").value !== "");
  });
}

/* ---------- Start ---------- */
addClearButtons();
addFeatureRow();
renderImages();
updatePreview();