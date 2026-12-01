const ordersList = document.getElementById("orders-list");
const statusFilter = document.getElementById("status-filter");
const statusCounts = document.getElementById("status-counts");
const statsBox = document.getElementById("dashboard-stats");
const orderHistory = JSON.parse(localStorage.getItem("orderHistory")) || [];

const totalSales = orderHistory.reduce(function (sum, order) {
  return sum + Number(order.total);
}, 0);

statsBox.innerHTML = `
  <article class="stat-card">
    <h3>Total Orders</h3>
    <p>${orderHistory.length}</p>
  </article>

  <article class="stat-card">
    <h3>Total Sales</h3>
    <p>$${totalSales.toFixed(2)}</p>
  </article>
`;

function updateStatusCounts() {
  const received = orderHistory.filter(
    (order) => (order.status || "Received") === "Received",
  ).length;

  const preparing = orderHistory.filter(
    (order) => order.status === "Preparing",
  ).length;

  const ready = orderHistory.filter((order) => order.status === "Ready").length;

  statusCounts.innerHTML = `
    <article class="stat-card"><h3>Received</h3><p>${received}</p></article>
    <article class="stat-card"><h3>Preparing</h3><p>${preparing}</p></article>
    <article class="stat-card"><h3>Ready</h3><p>${ready}</p></article>
  `;
}

function filterOrders() {
  const selectedStatus = statusFilter.value;
  const cards = ordersList.querySelectorAll("article");

  cards.forEach(function (card) {
    card.style.display =
      selectedStatus === "All" || card.dataset.status === selectedStatus
        ? ""
        : "none";
  });
}

updateStatusCounts();

if (orderHistory.length === 0) {
  ordersList.textContent = "Weli dalab lama kaydin.";
} else {
  orderHistory.forEach(function (order, index) {
    if (!order.status) {
      order.status = "Received";
    }

    const card = document.createElement("article");
    card.dataset.status = order.status;

    const title = document.createElement("h3");
    const food = document.createElement("p");
    const quantity = document.createElement("p");
    const total = document.createElement("p");
    const orderDate = document.createElement("p");
    const statusLabel = document.createElement("label");
    const statusSelect = document.createElement("select");

    title.textContent = `Dalab ${index + 1}`;
    food.textContent = `Cunto: ${order.food}`;
    quantity.textContent = `Tirada: ${order.quantity}`;
    total.textContent = `Wadarta: $${order.total}`;
    orderDate.textContent = `Waqtiga: ${order.date || "Dalab hore"}`;
    statusLabel.textContent = "Xaaladda dalabka:";

    statusSelect.innerHTML = `
      <option value="Received">Received</option>
      <option value="Preparing">Preparing</option>
      <option value="Ready">Ready</option>
    `;
    statusSelect.value = order.status;

    statusSelect.addEventListener("change", function () {
      order.status = statusSelect.value;
      card.dataset.status = order.status;

      localStorage.setItem("orderHistory", JSON.stringify(orderHistory));
      updateStatusCounts();
      filterOrders();
    });

    card.append(
      title,
      food,
      quantity,
      total,
      orderDate,
      statusLabel,
      statusSelect,
    );
    ordersList.appendChild(card);
  });

  localStorage.setItem("orderHistory", JSON.stringify(orderHistory));
}

statusFilter.addEventListener("change", filterOrders);
