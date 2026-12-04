/* =========================================
   RENTOPEDIA - USER DETAILS
   SEARCH, FILTER, CRUD AND PAGINATION
========================================= */

let users = [
  { id: 1, name: "Anjali Nair", email: "anjali.nair@gmail.com", phone: "9876543210", location: "Kochi", status: "Active" },
  { id: 2, name: "Athira Menon", email: "athira.menon@gmail.com", phone: "9876543211", location: "Thrissur", status: "Active" },
  { id: 3, name: "Amal Raj", email: "amal.raj@gmail.com", phone: "9876543212", location: "Kozhikode", status: "Inactive" },
  { id: 4, name: "Arjun Kumar", email: "arjun.kumar@gmail.com", phone: "9876543213", location: "Thiruvananthapuram", status: "Active" },
  { id: 5, name: "Meera Pillai", email: "meera.pillai@gmail.com", phone: "9876543214", location: "Alappuzha", status: "Active" },
  { id: 6, name: "Anoop Krishnan", email: "anoop.krishnan@gmail.com", phone: "9876543215", location: "Palakkad", status: "Active" },
  { id: 7, name: "Devika Suresh", email: "devika.suresh@gmail.com", phone: "9876543216", location: "Kottayam", status: "Inactive" },
  { id: 8, name: "Rahul Das", email: "rahul.das@gmail.com", phone: "9876543217", location: "Kannur", status: "Active" },
  { id: 9, name: "Lakshmi Krishnan", email: "lakshmi.krishnan@gmail.com", phone: "9876543218", location: "Malappuram", status: "Active" },
  { id: 10, name: "Vishnu Prasad", email: "vishnu.prasad@gmail.com", phone: "9876543219", location: "Ernakulam", status: "Inactive" },
  { id: 11, name: "Nikhil Mohan", email: "nikhil.mohan@gmail.com", phone: "9876543220", location: "Kollam", status: "Active" },
  { id: 12, name: "Sreelakshmi Raj", email: "sreelakshmi.raj@gmail.com", phone: "9876543221", location: "Pathanamthitta", status: "Active" },
  { id: 13, name: "Adarsh Babu", email: "adarsh.babu@gmail.com", phone: "9876543222", location: "Kannur", status: "Active" },
  { id: 14, name: "Parvathy Krishna", email: "parvathy.krishna@gmail.com", phone: "9876543223", location: "Kochi", status: "Active" },
  { id: 15, name: "Gokul Ramesh", email: "gokul.ramesh@gmail.com", phone: "9876543224", location: "Kozhikode", status: "Inactive" },
  { id: 16, name: "Keerthana S", email: "keerthana.s@gmail.com", phone: "9876543225", location: "Thrissur", status: "Active" },
  { id: 17, name: "Sanjay Kumar", email: "sanjay.kumar@gmail.com", phone: "9876543226", location: "Kollam", status: "Active" },
  { id: 18, name: "Neethu Joseph", email: "neethu.joseph@gmail.com", phone: "9876543227", location: "Kottayam", status: "Inactive" },
  { id: 19, name: "Abhinav Mathew", email: "abhinav.mathew@gmail.com", phone: "9876543228", location: "Ernakulam", status: "Active" },
  { id: 20, name: "Aiswarya Mohan", email: "aiswarya.mohan@gmail.com", phone: "9876543229", location: "Alappuzha", status: "Active" }
];

/* =========================================
   ELEMENT REFERENCES
========================================= */

const $ = (id) => document.getElementById(id);

const tableBody = $("userTable");
const searchInput = $("searchInput");
const nameFilter = $("nameFilter");
const statusFilter = $("statusFilter");
const resetBtn = $("resetBtn");

const totalCount = $("totalCount");
const emptyMessage = $("emptyMessage");

const userModal = $("userModal");
const deleteModal = $("deleteModal");
const userForm = $("userForm");

const editId = $("editId");
const userName = $("userName");
const userEmail = $("userEmail");
const userPhone = $("userPhone");
const userLocation = $("userLocation");
const userStatus = $("userStatus");

const modalTitle = $("modalTitle");
const saveBtn = $("saveBtn");
const toast = $("toast");

const rowsPerPage = 10;
const paginationInfo = $("paginationInfo");
const pageNumbers = $("pageNumbers");

let currentPage = 1;
let deleteTargetId = null;
let toastTimer = null;

/* =========================================
   GET FILTERED USERS
========================================= */

function getFilteredUsers() {
  const searchValue = searchInput.value.trim().toLowerCase();
  const nameValue = nameFilter.value.trim().toLowerCase();
  const statusValue = statusFilter.value;

  return users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchValue) ||
      user.email.toLowerCase().includes(searchValue) ||
      user.phone.includes(searchValue) ||
      user.location.toLowerCase().includes(searchValue);

    const matchesName =
      user.name.toLowerCase().includes(nameValue);

    const matchesStatus =
      !statusValue || user.status === statusValue;

    return matchesSearch && matchesName && matchesStatus;
  });
}

/* =========================================
   CREATE TABLE CELL
========================================= */

function createCell(value, className = "") {
  const cell = document.createElement("td");

  if (className) {
    cell.className = className;
  }

  cell.textContent = value;
  return cell;
}

/* =========================================
   RENDER USER TABLE
========================================= */

function renderUsers() {
  const filteredUsers = getFilteredUsers();
  const totalUsers = filteredUsers.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalUsers / rowsPerPage)
  );

  currentPage = Math.min(currentPage, totalPages);

  const startIndex = (currentPage - 1) * rowsPerPage;

  const endIndex = Math.min(
    startIndex + rowsPerPage,
    totalUsers
  );

  const paginatedUsers = filteredUsers.slice(
    startIndex,
    endIndex
  );

  tableBody.replaceChildren();

  paginatedUsers.forEach((user) => {
    const row = document.createElement("tr");

    /* USER NAME */

    const userCell = document.createElement("td");

    const profile = document.createElement("div");
    profile.className = "user-profile";

    const avatar = document.createElement("div");
    avatar.className = "user-avatar";

    avatar.textContent = user.name
      .split(" ")
      .map(part => part.charAt(0))
      .slice(0, 2)
      .join("")
      .toUpperCase();

    const name = document.createElement("span");
    name.className = "user-name";
    name.textContent = user.name;

    profile.append(avatar, name);
    userCell.appendChild(profile);

    /* EMAIL */

    const emailCell = document.createElement("td");
    const emailLink = document.createElement("a");

    emailLink.className = "user-email";
    emailLink.href = "mailto:" + user.email;
    emailLink.textContent = user.email;

    emailCell.appendChild(emailLink);

    /* PHONE */

    const phoneCell = createCell(
      user.phone,
      "user-phone"
    );

    /* LOCATION */

    const locationCell = document.createElement("td");
    const locationBadge = document.createElement("span");

    locationBadge.className = "user-location";
    locationBadge.textContent = user.location;

    locationCell.appendChild(locationBadge);

    /* STATUS */

    const statusCell = document.createElement("td");
    const statusBadge = document.createElement("span");

    statusBadge.className =
      "user-status " + user.status.toLowerCase();

    statusBadge.textContent = user.status;
    statusCell.appendChild(statusBadge);

    /* ACTIONS */

    const actionCell = document.createElement("td");
    actionCell.className = "actions";

    const editButton = document.createElement("button");

    editButton.type = "button";
    editButton.className = "action-btn edit-btn";
    editButton.title = "Edit User";
    editButton.setAttribute(
      "aria-label",
      "Edit " + user.name
    );

    editButton.innerHTML =
      '<i class="fa-regular fa-pen-to-square"></i>';

    editButton.addEventListener("click", () => {
      openEditModal(user.id);
    });

    const deleteButton = document.createElement("button");

    deleteButton.type = "button";
    deleteButton.className = "action-btn delete-btn";
    deleteButton.title = "Delete User";
    deleteButton.setAttribute(
      "aria-label",
      "Delete " + user.name
    );

    deleteButton.innerHTML =
      '<i class="fa-regular fa-trash-can"></i>';

    deleteButton.addEventListener("click", () => {
      openDeleteModal(user.id);
    });

    actionCell.append(editButton, deleteButton);

    row.append(
      userCell,
      emailCell,
      phoneCell,
      locationCell,
      statusCell,
      actionCell
    );

    tableBody.appendChild(row);
  });

  /* TOTAL USERS */

  totalCount.textContent = `${totalUsers} Users`;

  /* EMPTY MESSAGE */

  emptyMessage.hidden = totalUsers > 0;

  /* PAGINATION INFORMATION */

  paginationInfo.textContent =
    totalUsers === 0
      ? "Showing 0 entries"
      : `Showing ${startIndex + 1} to ${endIndex} of ${totalUsers} entries`;

  renderPagination(totalPages);
}

/* =========================================
   RENDER PAGINATION
========================================= */

function renderPagination(totalPages) {
  pageNumbers.replaceChildren();

  let pages = [];

  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
  } else if (currentPage <= 3) {
    pages = [1, 2, 3, "...", totalPages];
  } else if (currentPage >= totalPages - 2) {
    pages = [
      1,
      "...",
      totalPages - 2,
      totalPages - 1,
      totalPages
    ];
  } else {
    pages = [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages
    ];
  }

  pages.forEach((page) => {
    const button = document.createElement("button");
    button.type = "button";

    if (page === "...") {
      button.textContent = "...";
      button.disabled = true;
    } else {
      button.textContent = page;

      if (page === currentPage) {
        button.classList.add("current");
        button.setAttribute("aria-current", "page");
      }

      button.addEventListener("click", () => {
        currentPage = page;
        renderUsers();
      });
    }

    pageNumbers.appendChild(button);
  });

  $("firstPage").disabled = currentPage === 1;
  $("prevPage").disabled = currentPage === 1;
  $("nextPage").disabled = currentPage === totalPages;
  $("lastPage").disabled = currentPage === totalPages;
}

/* =========================================
   PAGINATION EVENT LISTENERS
========================================= */

$("firstPage").addEventListener("click", () => {
  currentPage = 1;
  renderUsers();
});

$("prevPage").addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderUsers();
  }
});

$("nextPage").addEventListener("click", () => {
  const totalPages = Math.max(
    1,
    Math.ceil(getFilteredUsers().length / rowsPerPage)
  );

  if (currentPage < totalPages) {
    currentPage++;
    renderUsers();
  }
});

$("lastPage").addEventListener("click", () => {
  currentPage = Math.max(
    1,
    Math.ceil(getFilteredUsers().length / rowsPerPage)
  );

  renderUsers();
});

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
   OPEN ADD USER MODAL (retained)
========================================= */

function openAddModal() {
  userForm.reset();
  editId.value = "";

  modalTitle.textContent = "Add User";

  saveBtn.innerHTML =
    '<i class="fa-solid fa-floppy-disk"></i> Save User';

  userModal.classList.add("show");
  document.body.classList.add("modal-open");

  userName.focus();
}

/* =========================================
   OPEN EDIT USER MODAL
========================================= */

function openEditModal(id) {
  const user = users.find(item => item.id === id);

  if (!user) return;

  editId.value = String(user.id);

  userName.value = user.name;
  userEmail.value = user.email;
  userPhone.value = user.phone;
  userLocation.value = user.location;
  userStatus.value = user.status;

  modalTitle.textContent = "Edit User";

  saveBtn.innerHTML =
    '<i class="fa-solid fa-floppy-disk"></i> Update User';

  userModal.classList.add("show");
  document.body.classList.add("modal-open");

  userName.focus();
}

/* =========================================
   CLOSE USER MODAL
========================================= */

function closeUserModal() {
  userModal.classList.remove("show");
  userForm.reset();
  editId.value = "";

  document.body.classList.remove("modal-open");
}

/* =========================================
   DELETE USER MODAL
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
  renderUsers();
});

nameFilter.addEventListener("input", () => {
  currentPage = 1;
  renderUsers();
});

statusFilter.addEventListener("change", () => {
  currentPage = 1;
  renderUsers();
});

/* =========================================
   RESET FILTERS
========================================= */

resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  nameFilter.value = "";
  statusFilter.value = "";

  currentPage = 1;
  renderUsers();
});

/* =========================================
   SAVE / UPDATE USER
========================================= */

userForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = userName.value.trim();
  const email = userEmail.value.trim().toLowerCase();
  const phone = userPhone.value.trim();
  const location = userLocation.value.trim();
  const status = userStatus.value;

  if (!name || !email || !phone || !location) {
    showToast("Please fill in all required fields.");
    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    showToast("Enter a valid 10-digit phone number.");
    return;
  }

  const currentId = editId.value
    ? Number(editId.value)
    : null;

  /* DUPLICATE EMAIL VALIDATION */

  const duplicateEmail = users.some((user) => {
    return (
      user.email.toLowerCase() === email &&
      user.id !== currentId
    );
  });

  if (duplicateEmail) {
    showToast("This email address already exists.");
    return;
  }

  /* DUPLICATE PHONE VALIDATION */

  const duplicatePhone = users.some((user) => {
    return (
      user.phone === phone &&
      user.id !== currentId
    );
  });

  if (duplicatePhone) {
    showToast("This phone number already exists.");
    return;
  }

  /* UPDATE EXISTING USER */

  if (currentId !== null) {
    const index = users.findIndex(
      user => user.id === currentId
    );

    if (index !== -1) {
      users[index] = {
        ...users[index],
        name,
        email,
        phone,
        location,
        status
      };
    }

    currentPage = 1;
    closeUserModal();
    renderUsers();

    showToast("User updated successfully.");
  } else {
    /* ADD NEW USER - retained */

    users.unshift({
      id: Date.now(),
      name,
      email,
      phone,
      location,
      status
    });

    currentPage = 1;
    closeUserModal();
    renderUsers();

    showToast("User added successfully.");
  }
});

/* =========================================
   CLOSE USER MODAL
========================================= */

$("closeModalBtn").addEventListener(
  "click",
  closeUserModal
);

$("cancelModalBtn").addEventListener(
  "click",
  closeUserModal
);

userModal.addEventListener("click", (event) => {
  if (event.target === userModal) {
    closeUserModal();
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

  users = users.filter(
    user => user.id !== deleteTargetId
  );

  closeDeleteModal();
  renderUsers();

  showToast("User deleted successfully.");
});

/* =========================================
   CLOSE DELETE MODAL ON BACKDROP
========================================= */

deleteModal.addEventListener("click", (event) => {
  if (event.target === deleteModal) {
    closeDeleteModal();
  }
});

/* =========================================
   CLOSE MODALS WITH ESCAPE
========================================= */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeUserModal();
    closeDeleteModal();
  }
});

/* =========================================
   SIDEBAR FUNCTIONALITY
========================================= */

const sidebar = $("sidebar");
const sidebarToggle =
  document.querySelector(".js-sidebar-toggle");

/* EXPAND SIDEBAR ON DESKTOP */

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

renderUsers();