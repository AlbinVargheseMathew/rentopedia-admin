/// RENTOPEDIA ORDER LISTING
// Sample order data

const orders = [
  {
    id: "ORD-1001",
    customer: "Arjun Menon",
    email: "arjun@gmail.com",
    property: "Luxury Apartment",
    date: "2026-11-28",
    amount: 25000,
    payment: "Paid",
    status: "Completed",
    phone: "+91 9876543210",
    address: "Kochi, Kerala"
  },
  {
    id: "ORD-1002",
    customer: "Ananya Nair",
    email: "ananya@gmail.com",
    property: "Premium Villa",
    date: "2026-11-27",
    amount: 35000,
    payment: "Unpaid",
    status: "Pending",
    phone: "+91 9876543211",
    address: "Trivandrum, Kerala"
  },
  {
    id: "ORD-1003",
    customer: "Rahul Kumar",
    email: "rahul@gmail.com",
    property: "Modern Studio",
    date: "2026-11-26",
    amount: 15000,
    payment: "Paid",
    status: "Processing",
    phone: "+91 9876543212",
    address: "Calicut, Kerala"
  },
  {
    id: "ORD-1004",
    customer: "Meera Thomas",
    email: "meera@gmail.com",
    property: "Sea View Apartment",
    date: "2026-11-25",
    amount: 28000,
    payment: "Paid",
    status: "Completed",
    phone: "+91 9876543213",
    address: "Kochi, Kerala"
  },
  {
    id: "ORD-1005",
    customer: "Vishnu Raj",
    email: "vishnu@gmail.com",
    property: "Family House",
    date: "2026-11-24",
    amount: 18000,
    payment: "Unpaid",
    status: "Cancelled",
    phone: "+91 9876543214",
    address: "Thrissur, Kerala"
  },
  {
    id: "ORD-1006",
    customer: "Sneha Joseph",
    email: "sneha@gmail.com",
    property: "Luxury Apartment",
    date: "2026-11-23",
    amount: 22000,
    payment: "Paid",
    status: "Completed",
    phone: "+91 9876543215",
    address: "Kottayam, Kerala"
  },
  {
    id: "ORD-1007",
    customer: "Adithya S",
    email: "adithya@gmail.com",
    property: "Premium Villa",
    date: "2026-11-22",
    amount: 45000,
    payment: "Paid",
    status: "Processing",
    phone: "+91 9876543216",
    address: "Kannur, Kerala"
  },
  {
    id: "ORD-1008",
    customer: "Diya Mathew",
    email: "diya@gmail.com",
    property: "Modern Studio",
    date: "2026-11-21",
    amount: 12000,
    payment: "Paid",
    status: "Completed",
    phone: "+91 9876543217",
    address: "Alappuzha, Kerala"
  }
];


// ELEMENT REFERENCES

const $ = (id) => document.getElementById(id);

const tableBody = $("orderTableBody");
const searchInput = $("searchInput");
const statusFilter = $("statusFilter");
const paymentFilter = $("paymentFilter");
const pageNumbers = $("pageNumbers");
const emptyMessage = $("emptyMessage");
const orderModal = $("orderModal");
const paginationInfo = $("paginationInfo");

let currentPage = 1;
const rowsPerPage = 10;


// FORMAT CURRENCY

function formatCurrency(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}


// FORMAT DATE

function formatDate(date) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}


// CUSTOMER INITIALS

function getInitials(name) {
  return name
    .split(" ")
    .map(word => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}


// SEARCH AND FILTER

function getFilteredOrders() {
  const search = searchInput.value.trim().toLowerCase();
  const status = statusFilter.value;
  const payment = paymentFilter.value;

  return orders.filter(order => {

    const searchable = [
      order.id,
      order.customer,
      order.email,
      order.property,
      order.phone,
      order.address
    ].join(" ").toLowerCase();

    return searchable.includes(search) &&
      (!status || order.status === status) &&
      (!payment || order.payment === payment);

  });
}


// CREATE TABLE CELL

function createCell(text, className = "") {
  const td = document.createElement("td");

  if (className) {
    td.className = className;
  }

  td.textContent = text;

  return td;
}


// RENDER ORDERS

function renderOrders() {

  const filteredOrders = getFilteredOrders();

  const total = filteredOrders.length;

  const totalPages = Math.max(
    1,
    Math.ceil(total / rowsPerPage)
  );

  currentPage = Math.min(currentPage, totalPages);

  const startIndex = (currentPage - 1) * rowsPerPage;

  const endIndex = Math.min(
    startIndex + rowsPerPage,
    total
  );

  const visibleOrders = filteredOrders.slice(
    startIndex,
    endIndex
  );

  tableBody.replaceChildren();


  visibleOrders.forEach(order => {

    const row = document.createElement("tr");


    // ORDER ID

    row.appendChild(
      createCell(order.id, "order-id")
    );


    // CUSTOMER DETAILS

    const customerCell = document.createElement("td");

    const customer = document.createElement("div");
    customer.className = "customer";

    const avatar = document.createElement("div");
    avatar.className = "customer-avatar";
    avatar.textContent = getInitials(order.customer);

    const customerInfo = document.createElement("div");

    const customerName = document.createElement("div");
    customerName.className = "customer-name";
    customerName.textContent = order.customer;

    const customerEmail = document.createElement("div");
    customerEmail.className = "customer-email";
    customerEmail.textContent = order.email;

    customerInfo.append(
      customerName,
      customerEmail
    );

    customer.append(
      avatar,
      customerInfo
    );

    customerCell.appendChild(customer);

    row.appendChild(customerCell);


    // PROPERTY

    row.appendChild(
      createCell(order.property, "property-name")
    );


    // ORDER DATE

    row.appendChild(
      createCell(formatDate(order.date))
    );


    // AMOUNT

    row.appendChild(
      createCell(formatCurrency(order.amount), "amount")
    );


    // PAYMENT STATUS

    const paymentCell = document.createElement("td");

    const paymentBadge = document.createElement("span");

    paymentBadge.className =
      "status " + order.payment.toLowerCase();

    paymentBadge.textContent = order.payment;

    paymentCell.appendChild(paymentBadge);

    row.appendChild(paymentCell);


    // ORDER STATUS

    const statusCell = document.createElement("td");

    const statusBadge = document.createElement("span");

    statusBadge.className =
      "status " + order.status.toLowerCase();

    statusBadge.textContent = order.status;

    statusCell.appendChild(statusBadge);

    row.appendChild(statusCell);


    // ACTION BUTTON

    const actionCell = document.createElement("td");

    const actions = document.createElement("div");
    actions.className = "actions";

    const viewButton = document.createElement("button");

    viewButton.type = "button";
    viewButton.className = "action-btn";
    viewButton.title = "View Details";

    viewButton.setAttribute(
      "aria-label",
      "View order " + order.id
    );

    viewButton.innerHTML =
      '<i class="fa-regular fa-eye"></i>';

    viewButton.addEventListener("click", () => {
      viewOrder(order.id);
    });

    actions.appendChild(viewButton);

    actionCell.appendChild(actions);

    row.appendChild(actionCell);


    // ADD ROW

    tableBody.appendChild(row);

  });


  // EMPTY MESSAGE

  emptyMessage.hidden = total !== 0;


  // TOTAL COUNT

  $("orderCount").textContent =
    `${total} ${total === 1 ? "Order" : "Orders"}`;


  // PAGINATION INFORMATION

  paginationInfo.textContent =
    total === 0
      ? "Showing 0 entries"
      : `Showing ${startIndex + 1} to ${endIndex} of ${total} entries`;


  // RENDER PAGINATION

  renderPagination(totalPages);

}


// RENDER PAGINATION BUTTONS

function renderPagination(totalPages) {

  pageNumbers.replaceChildren();

  let pages = [];

  if (totalPages <= 5) {

    for (let page = 1; page <= totalPages; page++) {
      pages.push(page);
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


  pages.forEach(page => {

    // ELLIPSIS

    if (page === "...") {

      const ellipsis = document.createElement("span");

      ellipsis.className = "page-ellipsis";
      ellipsis.textContent = "…";

      pageNumbers.appendChild(ellipsis);

      return;
    }


    // PAGE BUTTON

    const button = document.createElement("button");

    button.type = "button";

    button.className =
      "page-number" +
      (page === currentPage ? " current" : "");

    button.textContent = page;

    if (page === currentPage) {
      button.setAttribute("aria-current", "page");
    }

    button.addEventListener("click", () => {

      currentPage = page;

      renderOrders();

    });

    pageNumbers.appendChild(button);

  });


  // DISABLE NAVIGATION BUTTONS

  $("firstPage").disabled = currentPage === 1;

  $("prevPage").disabled = currentPage === 1;

  $("nextPage").disabled = currentPage === totalPages;

  $("lastPage").disabled = currentPage === totalPages;

}


// CHANGE PAGE

function changePage(page) {

  const totalPages = Math.max(
    1,
    Math.ceil(getFilteredOrders().length / rowsPerPage)
  );

  currentPage = Math.max(
    1,
    Math.min(page, totalPages)
  );

  renderOrders();

}


// VIEW ORDER DETAILS

function viewOrder(id) {

  const order = orders.find(item => item.id === id);

  if (!order) return;


  const details = [
    ["Order ID", order.id],
    ["Customer Name", order.customer],
    ["Email", order.email],
    ["Phone", order.phone],
    ["Property", order.property],
    ["Address", order.address],
    ["Order Date", formatDate(order.date)],
    ["Amount", formatCurrency(order.amount)],
    ["Payment Status", order.payment],
    ["Order Status", order.status]
  ];


  const container = $("orderDetails");

  container.replaceChildren();


  details.forEach(([label, value]) => {

    const row = document.createElement("div");

    row.className = "detail-row";

    const labelSpan = document.createElement("span");

    labelSpan.textContent = label;

    const strong = document.createElement("strong");

    strong.textContent = value;

    row.append(
      labelSpan,
      strong
    );

    container.appendChild(row);

  });


  // SHOW MODAL

  orderModal.classList.add("show");

  orderModal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  $("closeModal").focus();

}


// CLOSE MODAL

function closeModal() {

  orderModal.classList.remove("show");

  orderModal.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");

}


// MODAL EVENT LISTENERS

$("closeModal").addEventListener("click", closeModal);


orderModal.addEventListener("click", event => {

  if (event.target === orderModal) {
    closeModal();
  }

});


document.addEventListener("keydown", event => {

  if (
    event.key === "Escape" &&
    orderModal.classList.contains("show")
  ) {
    closeModal();
  }

});


// SEARCH EVENT

searchInput.addEventListener("input", () => {

  currentPage = 1;

  renderOrders();

});


// ORDER STATUS FILTER

statusFilter.addEventListener("change", () => {

  currentPage = 1;

  renderOrders();

});


// PAYMENT STATUS FILTER

paymentFilter.addEventListener("change", () => {

  currentPage = 1;

  renderOrders();

});


// FIRST PAGE

$("firstPage").addEventListener("click", () => {

  changePage(1);

});


// PREVIOUS PAGE

$("prevPage").addEventListener("click", () => {

  changePage(currentPage - 1);

});


// NEXT PAGE

$("nextPage").addEventListener("click", () => {

  changePage(currentPage + 1);

});


// LAST PAGE

$("lastPage").addEventListener("click", () => {

  changePage(
    Math.ceil(
      getFilteredOrders().length / rowsPerPage
    )
  );

});


// UPDATE STATISTICS

function updateStatistics() {

  $("totalOrders").textContent = orders.length;

  $("pendingOrders").textContent =
    orders.filter(order => order.status === "Pending").length;

  $("completedOrders").textContent =
    orders.filter(order => order.status === "Completed").length;


  const revenue = orders
    .filter(order => order.payment === "Paid")
    .reduce((sum, order) => sum + order.amount, 0);

  $("totalRevenue").textContent =
    formatCurrency(revenue);

}


// SIDEBAR BEHAVIOR

const sidebar = $("sidebar");

const sidebarToggle = document.querySelector(
  ".js-sidebar-toggle"
);


// EXPAND SIDEBAR ON LARGE SCREENS

if (sidebar && window.innerWidth >= 1024) {
  sidebar.classList.remove("collapsed");
}


// SIDEBAR COLLAPSE / EXPAND

if (sidebar && sidebarToggle) {

  sidebarToggle.addEventListener("click", () => {

    sidebar.classList.toggle("collapsed");

  });

}


// CATEGORY AND PRODUCT SUBMENUS

document.querySelectorAll(
  "#categoryToggle, #productGroup .submenu-toggle"
).forEach(button => {

  button.addEventListener("click", event => {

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


// INITIALIZE PAGE

updateStatistics();

renderOrders();