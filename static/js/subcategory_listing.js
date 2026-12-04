
/* =========================================
   SUBCATEGORY LISTING DATA
========================================= */

let subcategories = [
  {
    id: 1,
    name: "Mobile Phones",
    category: "Electronics",
    productCount: 12,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=150"
  },
  {
    id: 2,
    name: "Laptops",
    category: "Electronics",
    productCount: 8,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=150"
  },
  {
    id: 3,
    name: "Smart Watches",
    category: "Electronics",
    productCount: 6,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150"
  },
  {
    id: 4,
    name: "Refrigerators",
    category: "Appliances",
    productCount: 5,
    image: "https://images.unsplash.com/photo-1572085313466-6710de8d7ba3?w=150"
  },
  {
    id: 5,
    name: "Fry Pan",
    category: "Cooking",
    productCount: 9,
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=150"
  },
  {
    id: 6,
    name: "Sofas",
    category: "Furniture",
    productCount: 4,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=150"
  },
  {
    id: 7,
    name: "Men's Clothing",
    category: "Fashion",
    productCount: 15,
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=150"
  },
  {
    id: 8,
    name: "Headphones",
    category: "Electronics",
    productCount: 10,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150"
  },
  {
    id: 9,
    name: "Washing Machines",
    category: "Appliances",
    productCount: 7,
    image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=150"
  },
  {
    id: 10,
    name: "Dining Tables",
    category: "Furniture",
    productCount: 3,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=150"
  },
  {
    id: 11,
    name: "Cookware",
    category: "Cooking",
    productCount: 11,
    image: "https://images.unsplash.com/photo-1584990347449-a8e8a7b6b9e5?w=150"
  },
  {
    id: 12,
    name: "Women's Clothing",
    category: "Fashion",
    productCount: 14,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=150"
  }
];

/* =========================================
   ELEMENT REFERENCES
========================================= */

const $ = (id) => document.getElementById(id);

const tableBody = $("subcategoryTable");
const searchInput = $("searchInput");
const nameFilter = $("nameFilter");
const categoryFilter = $("categoryFilter");
const resetBtn = $("resetBtn");
const totalCount = $("totalCount");
const emptyMessage = $("emptyMessage");

const subcategoryModal = $("subcategoryModal");
const deleteModal = $("deleteModal");
const subcategoryForm = $("subcategoryForm");

const modalTitle = $("modalTitle");
const editId = $("editId");
const subcategoryName = $("subcategoryName");
const subcategoryCategory = $("subcategoryCategory");
const productCount = $("productCount");
const subcategoryImage = $("subcategoryImage");

const toast = $("toast");

const pagination = $("pagination");
const paginationInfo = $("paginationInfo");

let deleteTargetId = null;
let toastTimer = null;

let currentPage = 1;
const rowsPerPage = 10;

/* =========================================
   FILTER SUBCATEGORIES
========================================= */

function getFilteredSubcategories() {

  const searchValue =
    searchInput.value.trim().toLowerCase();

  const nameValue =
    nameFilter.value.trim().toLowerCase();

  const categoryValue =
    categoryFilter.value;

  return subcategories.filter((item) => {

    const matchesSearch =
      item.name.toLowerCase().includes(searchValue) ||
      item.category.toLowerCase().includes(searchValue);

    const matchesName =
      item.name.toLowerCase().includes(nameValue);

    const matchesCategory =
      !categoryValue || item.category === categoryValue;

    return matchesSearch && matchesName && matchesCategory;

  });

}

/* =========================================
   RENDER SUBCATEGORY TABLE
========================================= */

function renderSubcategories() {

  const filteredData = getFilteredSubcategories();

  const totalItems = filteredData.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / rowsPerPage)
  );

  // Keep current page within valid range
  if (currentPage > totalPages) {
    currentPage = totalPages;
  }

  if (currentPage < 1) {
    currentPage = 1;
  }

  const startIndex = (currentPage - 1) * rowsPerPage;

  const endIndex = Math.min(
    startIndex + rowsPerPage,
    totalItems
  );

  const currentData = filteredData.slice(
    startIndex,
    endIndex
  );

  tableBody.replaceChildren();

  currentData.forEach((item) => {

    const row = document.createElement("tr");

    /* IMAGE */

    const imageCell = document.createElement("td");

    if (item.image) {

      const image = document.createElement("img");

      image.className = "subcategory-img";
      image.src = item.image;
      image.alt = item.name;
      image.loading = "lazy";

      image.onerror = () => {
        image.style.visibility = "hidden";
      };

      imageCell.appendChild(image);

    } else {

      imageCell.textContent = "—";

    }

    /* SUBCATEGORY NAME */

    const nameCell = document.createElement("td");

    nameCell.className = "subcategory-name";
    nameCell.textContent = item.name;

    /* CATEGORY NAME */

    const categoryCell = document.createElement("td");

    const categoryBadge = document.createElement("span");

    categoryBadge.className = "category-badge";
    categoryBadge.textContent = item.category;

    categoryCell.appendChild(categoryBadge);

    /* PRODUCT COUNT */

    const countCell = document.createElement("td");

    const countBadge = document.createElement("span");

    countBadge.className = "product-count";
    countBadge.textContent = String(item.productCount);

    countCell.appendChild(countBadge);

    /* ACTIONS */

    const actionCell = document.createElement("td");

    actionCell.className = "actions";

    /* EDIT BUTTON */

    const editButton = document.createElement("button");

    editButton.type = "button";
    editButton.className = "action-btn edit-btn";
    editButton.title = "Edit Subcategory";

    editButton.setAttribute(
      "aria-label",
      `Edit ${item.name}`
    );

    editButton.innerHTML =
      '<i class="fa-regular fa-pen-to-square"></i>';

    editButton.addEventListener("click", () => {
      openEditModal(item.id);
    });

    /* DELETE BUTTON */

    const deleteButton = document.createElement("button");

    deleteButton.type = "button";
    deleteButton.className = "action-btn delete-btn";
    deleteButton.title = "Delete Subcategory";

    deleteButton.setAttribute(
      "aria-label",
      `Delete ${item.name}`
    );

    deleteButton.innerHTML =
      '<i class="fa-regular fa-trash-can"></i>';

    deleteButton.addEventListener("click", () => {
      openDeleteModal(item.id);
    });

    actionCell.append(editButton, deleteButton);

    row.append(
      imageCell,
      nameCell,
      categoryCell,
      countCell,
      actionCell
    );

    tableBody.appendChild(row);

  });

  /* TOTAL COUNT */

  totalCount.textContent =
    `${totalItems} Subcategories`;

  /* EMPTY MESSAGE */

  emptyMessage.hidden = totalItems > 0;

  /* PAGINATION */

  renderPagination(totalItems, totalPages, startIndex, endIndex);

}

/* =========================================
   PAGINATION
   « First | ‹ Previous | Page numbers |
   › Next | » Last
========================================= */

function renderPagination(
  totalItems,
  totalPages,
  startIndex,
  endIndex
) {

  pagination.replaceChildren();

  /* PAGINATION INFORMATION */

  if (totalItems === 0) {

    paginationInfo.textContent = "Showing 0 entries";

  } else {

    paginationInfo.textContent =
      `Showing ${startIndex + 1} to ${endIndex} of ${totalItems} entries`;

  }

  // Do not show pagination if there is only one page
  if (totalPages <= 1) {
    return;
  }

  function createPageButton(
    label,
    page,
    options = {}
  ) {

    const button = document.createElement("button");

    button.type = "button";
    button.innerHTML = label;

    if (options.active) {
      button.classList.add("active");
      button.setAttribute("aria-current", "page");
    }

    if (options.arrow) {
      button.classList.add("arrow-btn");
    }

    if (options.disabled) {
      button.disabled = true;
    }

    button.addEventListener("click", () => {

      if (page < 1 || page > totalPages) {
        return;
      }

      currentPage = page;

      renderSubcategories();

    });

    pagination.appendChild(button);

  }

  /* FIRST PAGE */

  createPageButton(
    "«",
    1,
    {
      arrow: true,
      disabled: currentPage === 1
    }
  );

  /* PREVIOUS PAGE */

  createPageButton(
    "‹",
    currentPage - 1,
    {
      arrow: true,
      disabled: currentPage === 1
    }
  );

  /* PAGE NUMBERS */

  const maxVisiblePages = 5;

  let startPage = Math.max(
    1,
    currentPage - Math.floor(maxVisiblePages / 2)
  );

  let endPage = Math.min(
    totalPages,
    startPage + maxVisiblePages - 1
  );

  if (endPage - startPage + 1 < maxVisiblePages) {

    startPage = Math.max(
      1,
      endPage - maxVisiblePages + 1
    );

  }

  for (let page = startPage; page <= endPage; page++) {

    createPageButton(
      String(page),
      page,
      {
        active: page === currentPage
      }
    );

  }

  /* NEXT PAGE */

  createPageButton(
    "›",
    currentPage + 1,
    {
      arrow: true,
      disabled: currentPage === totalPages
    }
  );

  /* LAST PAGE */

  createPageButton(
    "»",
    totalPages,
    {
      arrow: true,
      disabled: currentPage === totalPages
    }
  );

}

/* =========================================
   TOAST MESSAGE
========================================= */

function showToast(message) {

  toast.textContent = message;

  toast.classList.add("show", "success");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {

    toast.classList.remove("show", "success");

  }, 2800);

}

/* =========================================
   EDIT SUBCATEGORY MODAL
   Add Subcategory does not open this modal.
========================================= */

function openEditModal(id) {

  const item = subcategories.find(
    (entry) => entry.id === id
  );

  if (!item) return;

  subcategoryForm.reset();

  editId.value = String(item.id);

  subcategoryName.value = item.name;

  subcategoryCategory.value = item.category;

  productCount.value = String(item.productCount);

  subcategoryImage.value = item.image || "";

  modalTitle.textContent = "Edit Subcategory";

  $("saveBtn").innerHTML =
    '<i class="fa-solid fa-floppy-disk"></i> Update Subcategory';

  subcategoryModal.classList.add("show");

  document.body.classList.add("modal-open");

  subcategoryName.focus();

}

/* =========================================
   CLOSE EDIT MODAL
========================================= */

function closeSubcategoryModal() {

  subcategoryModal.classList.remove("show");

  subcategoryForm.reset();

  editId.value = "";

  document.body.classList.remove("modal-open");

}

/* =========================================
   DELETE SUBCATEGORY MODAL
========================================= */

function openDeleteModal(id) {

  deleteTargetId = id;

  deleteModal.classList.add("show");

  document.body.classList.add("modal-open");

}

function closeDeleteModal() {

  deleteTargetId = null;

  deleteModal.classList.remove("show");

  document.body.classList.remove("modal-open");

}

/* =========================================
   SEARCH AND FILTER
========================================= */

searchInput.addEventListener("input", () => {

  currentPage = 1;

  renderSubcategories();

});

nameFilter.addEventListener("input", () => {

  currentPage = 1;

  renderSubcategories();

});

categoryFilter.addEventListener("change", () => {

  currentPage = 1;

  renderSubcategories();

});

/* =========================================
   RESET FILTERS
========================================= */

resetBtn.addEventListener("click", () => {

  searchInput.value = "";

  nameFilter.value = "";

  categoryFilter.value = "";

  currentPage = 1;

  renderSubcategories();

});

/* =========================================
   ADD SUBCATEGORY BUTTON
   Intentionally has no modal or action.
========================================= */

// No click event is attached to addSubcategoryBtn.
// The Add Subcategory modal has been disconnected.

/* =========================================
   UPDATE SUBCATEGORY
========================================= */

subcategoryForm.addEventListener("submit", (event) => {

  event.preventDefault();

  const currentId = editId.value;

  // Only editing is supported from this modal
  if (!currentId) {
    return;
  }

  const name = subcategoryName.value.trim();

  const category = subcategoryCategory.value;

  const count = Number(productCount.value);

  const image = subcategoryImage.value.trim();

  /* VALIDATION */

  if (!name || !category) {

    showToast("Please fill in the required fields.");

    return;

  }

  if (!Number.isInteger(count) || count < 0) {

    showToast("Enter a valid product count.");

    return;

  }

  if (image && !/^https?:\/\/.+/i.test(image)) {

    showToast("Please enter a valid image URL.");

    return;

  }

  /* CHECK DUPLICATE SUBCATEGORY */

  const duplicate = subcategories.some((item) => {

    return (
      item.name.toLowerCase() === name.toLowerCase() &&
      item.category === category &&
      String(item.id) !== currentId
    );

  });

  if (duplicate) {

    showToast(
      "This subcategory already exists in this category."
    );

    return;

  }

  /* UPDATE EXISTING SUBCATEGORY */

  const index = subcategories.findIndex(
    (item) => item.id === Number(currentId)
  );

  if (index === -1) {
    return;
  }

  subcategories[index] = {

    ...subcategories[index],

    name,

    category,

    productCount: count,

    image: image || subcategories[index].image

  };

  closeSubcategoryModal();

  renderSubcategories();

  showToast("Subcategory updated successfully.");

});

/* =========================================
   CLOSE EDIT MODAL BUTTONS
========================================= */

$("closeModalBtn").addEventListener(
  "click",
  closeSubcategoryModal
);

$("cancelModalBtn").addEventListener(
  "click",
  closeSubcategoryModal
);

subcategoryModal.addEventListener("click", (event) => {

  if (event.target === subcategoryModal) {

    closeSubcategoryModal();

  }

});

/* =========================================
   CANCEL DELETE
========================================= */

$("cancelDeleteBtn").addEventListener(
  "click",
  closeDeleteModal
);

/* =========================================
   CONFIRM DELETE
========================================= */

$("confirmDeleteBtn").addEventListener("click", () => {

  if (deleteTargetId === null) return;

  subcategories = subcategories.filter(
    (item) => item.id !== deleteTargetId
  );

  closeDeleteModal();

  renderSubcategories();

  showToast("Subcategory deleted successfully.");

});

/* =========================================
   CLOSE DELETE MODAL ON BACKDROP CLICK
========================================= */

deleteModal.addEventListener("click", (event) => {

  if (event.target === deleteModal) {

    closeDeleteModal();

  }

});

/* =========================================
   CLOSE MODALS WITH ESCAPE KEY
========================================= */

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {

    closeSubcategoryModal();

    closeDeleteModal();

  }

});

/* =========================================
   SIDEBAR FUNCTIONALITY
========================================= */

const sidebar = $("sidebar");

const sidebarToggle =
  document.querySelector(".js-sidebar-toggle");

/* Expand sidebar on desktop initially */

if (sidebar && window.innerWidth >= 1024) {

  sidebar.classList.remove("collapsed");

}

/* COLLAPSE / EXPAND SIDEBAR */

if (sidebar && sidebarToggle) {

  sidebarToggle.addEventListener("click", () => {

    sidebar.classList.toggle("collapsed");

  });

}

/* CATEGORY AND PRODUCTS DROPDOWNS */

document.querySelectorAll(
  "#categoryToggle, #productGroup .submenu-toggle"
).forEach((button) => {

  button.addEventListener("click", (event) => {

    event.preventDefault();

    const group = button.closest(".nav-group");

    if (!group || !sidebar) return;

    if (sidebar.classList.contains("collapsed")) {

      sidebar.classList.remove("collapsed");

    }

    const isOpen = group.classList.toggle("open");

    button.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

  });

});

/* =========================================
   INITIAL TABLE RENDER
========================================= */

renderSubcategories();
