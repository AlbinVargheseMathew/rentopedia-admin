/* =========================================================
   Rentopedia Admin - Add Category page
   ========================================================= */

const $ = (id) => document.getElementById(id);
const sidebar = $("sidebar");
const form = $("categoryForm");
const nameInput = $("name");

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



/* ---------- Validation and submit ---------- */
function setInvalid(bad) {
  nameInput.classList.toggle("invalid", bad);
  nameInput.parentElement.querySelector(".error").hidden = !bad;
}

nameInput.addEventListener("input", () => setInvalid(false));

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (nameInput.value.trim() === "") {
    setInvalid(true);
    nameInput.focus();
    return;
  }

  // This object is what you will send to the Django API later
  const category = { name: nameInput.value.trim() };
  console.log("Category ready to save:", category);
  showToast("Category saved (demo only, check the console).");
});

/* ---------- Reset and cancel ---------- */
$("resetBtn").addEventListener("click", () => {
  form.reset();
  setInvalid(false);
});

$("cancelBtn").addEventListener("click", () => {
  if (confirm("Discard this category and go back?")) history.back();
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

/* ---------- Clear (X) buttons ---------- */
function syncClearBtn(input) {
  input.parentElement.querySelector(".clear-btn").hidden = input.value === "";
}

document.querySelectorAll(".input-wrap").forEach((wrap) => {
  const input = wrap.querySelector(".field");
  const btn = wrap.querySelector(".clear-btn");

  input.addEventListener("input", () => syncClearBtn(input));

  btn.addEventListener("click", () => {
    input.value = "";
    syncClearBtn(input);
    input.focus();
  });
});


/* =====================================
     IMAGE UPLOAD
     Maximum 2 images allowed.
  ===================================== */

  function updateImageInput() {

    const dataTransfer = new DataTransfer();

    selectedImages.forEach(file => {
      dataTransfer.items.add(file);
    });

    imageInput.files = dataTransfer.files;

    imageCount.textContent = `${selectedImages.length} / ${MAX_IMAGES}`;

    imageHint.textContent = selectedImages.length
      ? `${selectedImages.length} image(s) added. Maximum ${MAX_IMAGES}.`
      : `No images added yet. Up to ${MAX_IMAGES}.`;

    imageError.hidden = selectedImages.length > 0;

    // Disable the Add Images button when the limit is reached.
    if (selectedImages.length >= MAX_IMAGES) {
      addImagesButton.classList.add("disabled");
      addImagesButton.setAttribute("aria-disabled", "true");
    } else {
      addImagesButton.classList.remove("disabled");
      addImagesButton.removeAttribute("aria-disabled");
    }
  }

  function renderImages() {

    imageGrid.innerHTML = "";

    selectedImages.forEach((file, index) => {

      const imageUrl = URL.createObjectURL(file);

      const imageCard = document.createElement("div");
      imageCard.className = "image-card";

      const image = document.createElement("img");
      image.src = imageUrl;
      image.alt = file.name;

      image.onload = () => {
        URL.revokeObjectURL(imageUrl);
      };

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "remove-image";
      removeButton.innerHTML = '<i class="fa-solid fa-xmark"></i>';
      removeButton.setAttribute("aria-label", "Remove image");

      removeButton.addEventListener("click", () => {
        selectedImages.splice(index, 1);

        renderImages();
        updateImageInput();
      });

      imageCard.appendChild(image);
      imageCard.appendChild(removeButton);

      // The first uploaded image is the cover image.
      if (index === 0) {
        const coverLabel = document.createElement("span");

        coverLabel.className = "cover-label";
        coverLabel.textContent = "Cover";

        imageCard.appendChild(coverLabel);
      }

      imageGrid.appendChild(imageCard);
    });
  }

  imageInput.addEventListener("change", () => {

    const newFiles = Array.from(imageInput.files);

    if (!newFiles.length) {
      return;
    }

    // Check image file types.
    const invalidFile = newFiles.find(file =>
      !file.type.startsWith("image/")
    );

    if (invalidFile) {
      showToast("Please select valid image files.");
      updateImageInput();
      return;
    }

    // Prevent more than 2 images.
    if (selectedImages.length + newFiles.length > MAX_IMAGES) {
      showToast("You can upload a maximum of 2 images.");
      updateImageInput();
      return;
    }

    selectedImages = [...selectedImages, ...newFiles];

    renderImages();
    updateImageInput();
  });
