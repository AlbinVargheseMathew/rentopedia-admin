/* =========================================
   RENTOPEDIA - SALES REPORT JS
========================================= */




/* SIDEBAR TOGGLE */

const sidebar = document.getElementById("sidebar");

document.querySelectorAll(".js-sidebar-toggle").forEach(btn => {

    btn.addEventListener("click", () => {

        sidebar.classList.toggle("collapsed");

    });

});


/* SIDEBAR DROPDOWNS */

document.querySelectorAll(".nav-group").forEach(group => {

    const button = group.querySelector(
        "button.nav-item, .submenu-toggle"
    );

    if (!button) return;

    button.addEventListener("click", () => {

        // Sidebar collapsed ആണെങ്കിൽ expand ചെയ്യുക
        if (sidebar.classList.contains("collapsed")) {

            sidebar.classList.remove("collapsed");

        }

        // Dropdown open / close ചെയ്യുക
        group.classList.toggle("open");

        button.setAttribute(
            "aria-expanded",
            group.classList.contains("open")
        );

    });

});







/* =========================================
   SALES FILTER ELEMENTS
========================================= */

const categoryFilter = document.getElementById("category");

const dateFilter = document.getElementById("reportDate");

const accountFilter = document.getElementById("account");

const salesBody = document.getElementById("salesBody");

const totalAmount = document.getElementById("totalAmount");

const recordCount = document.getElementById("recordCount");

const emptyMessage = document.getElementById("emptyMessage");

const salesTable = document.getElementById("salesTable");



/* =========================================
   FILTER SALES
========================================= */

function filterSales() {

    const category = categoryFilter.value;

    const selectedDate = dateFilter.value;

    const account = accountFilter.value;

    const rows = salesBody.querySelectorAll("tr");

    let total = 0;

    let visibleCount = 0;


    rows.forEach(row => {

        const rowCategory = row.dataset.category;

        const rowAccount = row.dataset.account;

        const rowDate = row.dataset.date;


        // Category condition
        const categoryMatch =
            category === "all" ||
            category === rowCategory;


        // Date condition
        const dateMatch =
            selectedDate === "" ||
            selectedDate === rowDate;


        // Account condition
        const accountMatch =
            account === "all" ||
            account === rowAccount;


        // Check all filters
        const matches =
            categoryMatch &&
            dateMatch &&
            accountMatch;


        if (matches) {

            row.style.display = "";

            const amount = Number(
                row.querySelector(".amount").textContent
                    .replace(/[^0-9.-]/g, "")
            );

            total += amount;

            visibleCount++;

        } else {

            row.style.display = "none";

        }

    });


    // Update total amount
    totalAmount.textContent =
        "₹" + total.toLocaleString("en-IN");


    // Update record count
    recordCount.textContent =
        visibleCount + (visibleCount === 1 ? " Record" : " Records");


    // Show empty message
    emptyMessage.hidden = visibleCount !== 0;

    // Hide table when there are no matching records
    salesTable.hidden = visibleCount === 0;

}



/* =========================================
   FILTER EVENT LISTENERS
========================================= */

categoryFilter.addEventListener("change", filterSales);

dateFilter.addEventListener("change", filterSales);

accountFilter.addEventListener("change", filterSales);



/* =========================================
   RESET FILTERS
========================================= */

document.getElementById("resetFilters")
    .addEventListener("click", () => {

        categoryFilter.value = "all";

        dateFilter.value = "";

        accountFilter.value = "all";

        filterSales();

    });



/* =========================================
   DOWNLOAD CSV REPORT
========================================= */

function downloadReport() {

    const rows = salesBody.querySelectorAll("tr");

    const csv = [];

    // Table headings
    const headers = [
        "Order ID",
        "Customer",
        "Product",
        "Category",
        "Rental Date",
        "Account",
        "Amount",
        "Status"
    ];

    csv.push(headers.map(escapeCSV).join(","));

    let total = 0;

    let visibleCount = 0;


    // Export only visible rows
    rows.forEach(row => {

        if (row.style.display === "none") {
            return;
        }

        const cells = row.querySelectorAll("td");

        const rowData = [];

        cells.forEach((cell, index) => {

            let value = cell.innerText.trim();

            // Convert amount to number for calculation
            if (index === 6) {

                const amount = Number(
                    value.replace(/[^0-9.-]/g, "")
                );

                total += amount;

                value = amount.toString();

            }

            rowData.push(escapeCSV(value));

        });

        csv.push(rowData.join(","));

        visibleCount++;

    });


    // Add total row
    if (visibleCount > 0) {

        csv.push("");

        csv.push(
            [
                escapeCSV(""),
                escapeCSV(""),
                escapeCSV(""),
                escapeCSV(""),
                escapeCSV(""),
                escapeCSV("Total Amount"),
                escapeCSV(total),
                escapeCSV("")
            ].join(",")
        );

    }


    // Create CSV file
    const blob = new Blob(
        ["\uFEFF" + csv.join("\n")],
        {
            type: "text/csv;charset=utf-8;"
        }
    );


    // Download file
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "Rentopedia_Sales_Report.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

}


/* =========================================
   CSV ESCAPE FUNCTION
========================================= */

function escapeCSV(value) {

    return '"' +
        String(value).replace(/"/g, '""') +
        '"';

}



/* =========================================
   DOWNLOAD BUTTON
========================================= */

document.getElementById("downloadBtn")
    .addEventListener("click", downloadReport);



/* =========================================
   INITIAL PAGE LOAD
========================================= */

filterSales();