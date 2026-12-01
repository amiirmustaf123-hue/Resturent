const orderForm = document.querySelector(".order-section form");
const foodInput = document.getElementById("food");
const quantityInput = document.getElementById("quantity");
const totalOutput = document.getElementById("order-total");
const orderSummary = document.getElementById("order-summary");

const menuItems = [
  { name: "Classic Burger", price: 8.99 },
  { name: "Cheeseburger", price: 9.99 },
  { name: "Bariis", price: 1.99 },
  { name: "Baasto", price: 1.49 },
  { name: "Hilib Mandi", price: 12.99 },
  { name: "Hilib Shiilan", price: 10.99 },
  { name: "Digaag Duban", price: 7.99 },
];

menuItems.forEach(function (item) {
  const option = document.createElement("option");
  option.value = item.price;
  option.textContent = `${item.name} — $${item.price.toFixed(2)}`;
  foodInput.appendChild(option);
});

const calculateTotal = (price, quantity) => price * quantity;

function updateTotal() {
  const price = Number(foodInput.value || 0);
  const quantity = Number(quantityInput.value || 0);
  totalOutput.textContent = calculateTotal(price, quantity).toFixed(2);
}

foodInput.addEventListener("change", updateTotal);
quantityInput.addEventListener("input", updateTotal);
updateTotal();

const savedOrderText = localStorage.getItem("lastOrder");

if (savedOrderText) {
  const previousOrder = JSON.parse(savedOrderText);
  orderSummary.innerHTML = `
    <h2>Previous order</h2>
    <p>Food: ${previousOrder.food}</p>
    <p>Quantity: ${previousOrder.quantity}</p>
    <p>Total: $${previousOrder.total}</p>
  `;
}

orderForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const customerName = document.getElementById("customer-name").value.trim();
  const customerPhone = document.getElementById("customer-phone").value.trim();
  const foodName = foodInput.options[foodInput.selectedIndex].text;
  const quantity = Number(quantityInput.value);
  const address = document.getElementById("delivery-address").value.trim();
  const notes = document.getElementById("order-notes").value.trim();

  if (customerName === "") {
    alert("Fadlan magacaaga geli.");
    return;
  }

  if (customerPhone === "") {
    alert("Fadlan telefoonkaaga geli.");
    return;
  }

  if (!foodInput.value) {
    alert("Fadlan dooro cunto.");
    return;
  }

  if (quantity < 1) {
    alert("Fadlan geli tiro cunto oo ah 1 ama ka badan.");
    return;
  }

  if (address === "") {
    alert("Fadlan geli cinwaan sax ah.");
    return;
  }

  updateTotal();
  const orderTotal = totalOutput.textContent;

  let orderMessage = "";
  if (Number(orderTotal) >= 30) {
    orderMessage = "Dalabkaagu waa weyn yahay — mahadsanid!";
  } else {
    orderMessage = "Waad ku mahadsan tahay dalabkaaga!";
  }

  const savedOrder = {
    food: foodName,
    quantity: quantity,
    total: orderTotal,
    date: new Date().toLocaleString(),
    status: "Received",
  };

  const orderHistory = JSON.parse(localStorage.getItem("orderHistory")) || [];

  orderHistory.push(savedOrder);
  localStorage.setItem("orderHistory", JSON.stringify(orderHistory));
  localStorage.setItem("lastOrder", JSON.stringify(savedOrder));

  orderSummary.innerHTML = `
    <h2>Order received!</h2>
    <p>Hello ${customerName}, dalabkaaga waan helnay.</p>
    <p><strong>Cunto:</strong> ${foodName}</p>
    <p><strong>Tirada:</strong> ${quantity}</p>
    <p><strong>Wadarta:</strong> $${orderTotal}</p>
    <p><strong>Gaarsiin:</strong> ${address}</p>
    <p><strong>Fiiro gaar ah:</strong> ${notes || "Ma jiro"}</p>
    <p>${orderMessage}</p>
  `;

  orderForm.reset();
  updateTotal();
});
async function loadSampleData() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos/1",
    );

    if (!response.ok) {
      throw new Error("Server-ku jawaab sax ah ma soo celin.");
    }

    const data = await response.json();
    document.getElementById("server-data").textContent =
      `Xogta server-ka: ${data.title} | Completed: ${data.completed}`;
  } catch (error) {
    console.error("Fetch error:", error.message);
  }
}

async function loadSampleData() {
  const serverData = document.getElementById("server-data");
  serverData.textContent = "Xogta waa la soo dejinayaa...";

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos/1",
    );

    if (!response.ok) {
      throw new Error("Server-ku jawaab sax ah ma soo celin.");
    }

    const data = await response.json();

    serverData.textContent = `Xogta server-ka: ${data.title} | Completed: ${data.completed}`;
  } catch (error) {
    serverData.textContent = "Xogta lama soo dejin karin.";
    console.error("Fetch error:", error.message);
  }
}

async function loadSampleData() {
  const serverData = document.getElementById("server-data");
  serverData.textContent = "Xogta waa la soo dejinayaa...";

  try {
    serverData.textContent = "Xogta waa la soo dejinayaa...";
    serverData.textContent = "Xogta waa la soo dejinayaa...";

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos/1",
    );

    if (!response.ok) {
      throw new Error("Server-ku jawaab sax ah ma soo celin.");
    }
    const reloadButton = document.getElementById("reload-data");
    reloadButton.disabled = true;
    reloadButton.disabled = false;
    const data = await response.json();
    const { userId, id, title, completed } = data;

    serverData.textContent = `User: ${userId} | ID: ${id} | ${title} | Completed: ${completed}`;
  } catch (error) {
    serverData.textContent = "Xogta lama soo dejin. Isku day mar kale.";
    console.error("Fetch error:", error.message);
  }
}

loadSampleData();
document
  .getElementById("reload-data")
  .addEventListener("click", loadSampleData);
document
  .getElementById("reload-data")
  .addEventListener("click", loadSampleData);
