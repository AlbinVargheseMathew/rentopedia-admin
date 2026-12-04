document.addEventListener("DOMContentLoaded", () => {
  // SAMPLE CATEGORY DATA
  let categories = [
    { id: 1, name: "Electronics", quantity: 3 },
    { id: 2, name: "Tools", quantity: 5 },
    { id: 3, name: "Furniture", quantity: 4 },
    { id: 4, name: "Fashion", quantity: 6 },
    
  ];

  let editingId = null;
  let deletingId = null;

  // ELEMENTS
  const tableBody = document.getElementById("categoryTableBody");
  const emptyState = document.getElementById("emptyState");
  const categoryCount = document.getElementById("categoryCount");

  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const resetFilters = document.getElementById("resetFilters");

  const categoryModal = document.getElementById("categoryModal");
  const deleteModal = document.getElementById("deleteModal");
  const categoryForm = document.getElementById("categoryForm");

  const categoryName = document.getElementById("categoryName");
  const categoryQuantity = document.getElementById("categoryQuantity");

  const modalTitle = document.getElementById("modalTitle");
  const saveCategoryBtn = document.getElementById("saveCategoryBtn");

  const toast = document.getElementById("toast");

  // RENDER CATEGORY TABLE
  function renderCategories() {
    const searchText = searchInput.value.trim().toLowerCase();
    const filterText = categoryFilter.value.trim().toLowerCase();

    const filteredCategories = categories.filter(category => {
      const matchesSearch = category.name.toLowerCase().includes(searchText);
      const matchesCategory = category.name.toLowerCase().includes(filterText);

      return matchesSearch && matchesCategory;
    });

    tableBody.innerHTML = "";

    filteredCategories.forEach(category => {
      const row = document.createElement("tr");

      const nameCell = document.createElement("td");
      nameCell.textContent = category.name;

      const quantityCell = document.createElement("td");
      const quantityBadge = document.createElement("span");
      quantityBadge.className = "quantity-badge";
      quantityBadge.textContent = category.quantity;
      quantityCell.appendChild(quantityBadge);

      const editCell = document.createElement("td");
      editCell.className = "action-cell";

      const editButton = document.createElement("button");
      editButton.className = "action-btn edit-btn";
      editButton.type = "button";
      editButton.title = "Edit category";
      editButton.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>';
      editButton.addEventListener("click", () => openEditModal(category.id));
      editCell.appendChild(editButton);

      const deleteCell = document.createElement("td");
      deleteCell.className = "action-cell";

      const deleteButton = document.createElement("button");
      deleteButton.className = "action-btn delete-btn";
      deleteButton.type = "button";
      deleteButton.title = "Delete category";
      deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>';
      deleteButton.addEventListener("click", () => openDeleteModal(category.id));
      deleteCell.appendChild(deleteButton);

      row.append(nameCell, quantityCell, editCell, deleteCell);
      tableBody.appendChild(row);
    });

    categoryCount.textContent =
      `${filteredCategories.length} ${filteredCategories.length === 1 ? "Category" : "Categories"}`;

    emptyState.style.display =
      filteredCategories.length === 0 ? "block" : "none";
  }


  // OPEN EDIT CATEGORY MODAL
  function openEditModal(id) {
    const category = categories.find(item => item.id === id);
    if (!category) return;

    editingId = id;

    categoryName.value = category.name;
    categoryQuantity.value = category.quantity;

    modalTitle.textContent = "Edit Category";
    saveCategoryBtn.textContent = "Save Changes";

    categoryModal.classList.add("show");
    categoryName.focus();
  }

  // SAVE CATEGORY
  categoryForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = categoryName.value.trim();
    const quantity = Number(categoryQuantity.value);

    if (!name) {
      showToast("Please enter a category name");
      categoryName.focus();
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 0) {
      showToast("Please enter a valid quantity");
      categoryQuantity.focus();
      return;
    }

    const duplicate = categories.some(category =>
      category.name.toLowerCase() === name.toLowerCase() &&
      category.id !== editingId
    );

    if (duplicate) {
      showToast("This category already exists");
      categoryName.focus();
      return;
    }

    if (editingId !== null) {
      const index = categories.findIndex(item => item.id === editingId);

      if (index !== -1) {
        categories[index].name = name;
        categories[index].quantity = quantity;
      }

      showToast("Category updated successfully");
    } else {
      const newId = categories.length
        ? Math.max(...categories.map(item => item.id)) + 1
        : 1;

      categories.push({
        id: newId,
        name,
        quantity
      });

      showToast("Category added successfully");
    }

    closeCategoryModal();
    renderCategories();
  });

  // CLOSE ADD / EDIT MODAL
  function closeCategoryModal() {
    categoryModal.classList.remove("show");
    categoryForm.reset();
    editingId = null;
  }

  document.getElementById("closeModal")
    .addEventListener("click", closeCategoryModal);

  document.getElementById("cancelModal")
    .addEventListener("click", closeCategoryModal);

  // OPEN DELETE CONFIRMATION
  function openDeleteModal(id) {
    const category = categories.find(item => item.id === id);
    if (!category) return;

    deletingId = id;
    document.getElementById("deleteCategoryName").textContent = category.name;

    deleteModal.classList.add("show");
  }

  // CONFIRM DELETE
  document.getElementById("confirmDelete").addEventListener("click", () => {
    if (deletingId === null) return;

    categories = categories.filter(item => item.id !== deletingId);

    deletingId = null;
    deleteModal.classList.remove("show");

    renderCategories();
    showToast("Category deleted successfully");
  });

  // CANCEL DELETE
  function closeDeleteModal() {
    deleteModal.classList.remove("show");
    deletingId = null;
  }

  document.getElementById("cancelDelete")
    .addEventListener("click", closeDeleteModal);

  // FILTERS
  searchInput.addEventListener("input", renderCategories);
  categoryFilter.addEventListener("input", renderCategories);

  // RESET FILTERS
  resetFilters.addEventListener("click", () => {
    searchInput.value = "";
    categoryFilter.value = "";
    renderCategories();
  });

 
/* ---------- Sidebar toggle ---------- */
const sidebar = document.getElementById("sidebar");
const categoryGroup = document.getElementById("categoryGroup");
const categoryToggle = document.getElementById("categoryToggle");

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

  // TOAST MESSAGE
  let toastTimeout;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }

  // CLOSE MODALS WHEN CLICKING OUTSIDE
  categoryModal.addEventListener("click", event => {
    if (event.target === categoryModal) {
      closeCategoryModal();
    }
  });

  deleteModal.addEventListener("click", event => {
    if (event.target === deleteModal) {
      closeDeleteModal();
    }
  });

  // CLOSE MODALS WITH ESCAPE KEY
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeCategoryModal();
      closeDeleteModal();
    }
  });

  // INITIAL TABLE LOAD
  renderCategories();
});



