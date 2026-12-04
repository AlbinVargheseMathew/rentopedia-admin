
document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
     SIDEBAR COLLAPSE / EXPAND
  ===================================== */

  const sidebar = document.getElementById("sidebar");
  const sidebarToggle = document.querySelector(".js-sidebar-toggle");

  if (sidebar && sidebarToggle) {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.toggle("collapsed");
    });
  }

  /* =====================================
     SIDEBAR DROPDOWNS
  ===================================== */

  document.querySelectorAll(".nav-dropdown, .submenu-toggle").forEach(button => {
    button.addEventListener("click", () => {

      if (sidebar && sidebar.classList.contains("collapsed")) {
        sidebar.classList.remove("collapsed");
      }

      const group = button.closest(".nav-group");
      if (!group) return;

      const isOpen = group.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });

  /* =====================================
     FORM ELEMENTS
  ===================================== */

  const form = document.getElementById("productForm");

  const categorySelect = document.getElementById("category");
  const nameInput = document.getElementById("name");
  const clearNameButton = document.getElementById("clearName");

  const categoryError = document.getElementById("categoryError");
  const nameError = document.getElementById("nameError");

  const imageInput = document.getElementById("imageInput");
  const imageGrid = document.getElementById("imageGrid");
  const imageCount = document.getElementById("imgCount");
  const imageHint = document.getElementById("imageHint");
  const imageError = document.getElementById("imgErr");
  const addImagesButton = document.getElementById("addImagesBtn");

  const resetButton = document.getElementById("resetBtn");
  const cancelButton = document.getElementById("cancelBtn");

  const toast = document.getElementById("toast");

  const MAX_IMAGES = 2;

  let selectedImages = [];
  let toastTimer;

  /* =====================================
     CATEGORY DATA

     Replace this list with your API data
     when connecting your backend.
  ===================================== */

  const categoryData = {
    "Electronics": [
      "Mobile Phones",
      "Laptops",
      "Smart Watches",
      "Cameras"
    ],
    "Appliances": [
      "Refrigerators",
      "Washing Machines",
      "Air Conditioners"
    ],
    "Furniture": [
      "Sofas",
      "Tables",
      "Chairs",
      "Beds"
    ],
    "Cooking": [
      "Cookware",
      "Fry Pans",
      "Kitchen Tools"
    ],
    "Fashion": [
      "Clothing",
      "Footwear",
      "Accessories"
    ]
  };

  /* Populate category dropdown */

  Object.keys(categoryData).forEach(category => {
    const option = document.createElement("option");

    option.value = category;
    option.textContent = category;

    categorySelect.appendChild(option);
  });

  /* =====================================
     TOAST MESSAGE
  ===================================== */

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  /* =====================================
     SUBCATEGORY NAME CLEAR BUTTON
  ===================================== */

  function updateClearButton() {
    clearNameButton.hidden = nameInput.value.trim().length === 0;
  }

  nameInput.addEventListener("input", () => {
    updateClearButton();

    if (nameInput.value.trim()) {
      nameError.hidden = true;
    }
  });

  clearNameButton.addEventListener("click", () => {
    nameInput.value = "";
    updateClearButton();

    nameError.hidden = true;
    nameInput.focus();
  });

  /* =====================================
     CATEGORY VALIDATION
  ===================================== */

  categorySelect.addEventListener("change", () => {
    if (categorySelect.value) {
      categoryError.hidden = true;
    }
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

  /* =====================================
     RESET CUSTOM FIELDS
  ===================================== */

  function resetCustomFields() {

    // Clear subcategory name and its clear button.
    nameInput.value = "";
    updateClearButton();

    // Clear validation messages.
    categoryError.hidden = true;
    nameError.hidden = true;
    imageError.hidden = true;

    // Clear selected images.
    selectedImages = [];

    imageInput.value = "";
    imageGrid.innerHTML = "";

    updateImageInput();
  }

  /* =====================================
     RESET BUTTON
  ===================================== */

  resetButton.addEventListener("click", () => {
    form.reset();
    resetCustomFields();

    showToast("Form has been reset.");
  });

  /* =====================================
     CANCEL BUTTON
  ===================================== */

  cancelButton.addEventListener("click", () => {
    form.reset();
    resetCustomFields();

    showToast("Form cancelled.");
  });

  /* =====================================
     FORM VALIDATION / SUBMISSION
  ===================================== */

  form.addEventListener("submit", event => {

    event.preventDefault();

    const category = categorySelect.value;
    const subcategory = nameInput.value.trim();

    // Validate category.
    if (!category) {
      categoryError.hidden = false;
      categorySelect.focus();

      showToast("Please choose a category.");
      return;
    }

    categoryError.hidden = true;

    // Validate subcategory name.
    if (!subcategory) {
      nameError.hidden = false;
      nameInput.focus();

      showToast("Please enter a Sub Category name.");
      return;
    }

    nameError.hidden = true;

    // Validate image upload.
    if (selectedImages.length === 0) {
      imageError.hidden = false;

      showToast("Please upload at least one image.");
      return;
    }

    // Final image limit check.
    if (selectedImages.length > MAX_IMAGES) {
      showToast("You can upload a maximum of 2 images.");
      return;
    }

    /* =====================================
       PREPARE FORM DATA
    ===================================== */

    const formData = new FormData();

    formData.append("category", category);
    formData.append("subcategory", subcategory);

    selectedImages.forEach(file => {
      formData.append("images[]", file);
    });

    console.log("Add Sub-category form data:", {
      category: category,
      subcategory: subcategory,
      images: selectedImages
    });


    showToast("Form validated successfully. Connect your API to save.");
  });

  /* =====================================
     INITIAL STATE
  ===================================== */

  updateClearButton();
  updateImageInput();

});
