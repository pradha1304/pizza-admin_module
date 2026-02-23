let orders = JSON.parse(localStorage.getItem("orders")) || [];

function loadOrders() {
  renderOrders();
}

function updateStatus(id, status) {
  const order = orders.find(o => o.orderId === id);
  order.status = status;
  localStorage.setItem("orders", JSON.stringify(orders));
}

function renderOrders() {
  orderList.innerHTML = "";

  orders.forEach(o => {
    orderList.innerHTML += `
      <div class="card">
        <b>Order ID:</b> ${o.orderId}<br>
        <b>Total:</b> ₹${o.total}<br>
        <b>Payment:</b> ${o.payment}<br>

        <select onchange="updateStatus(${o.orderId}, this.value)">
          <option ${o.status === "Preparing" ? "selected" : ""}>Preparing</option>
          <option ${o.status === "Out for Delivery" ? "selected" : ""}>Out for Delivery</option>
          <option ${o.status === "Delivered" ? "selected" : ""}>Delivered</option>
        </select>
      </div>
    `;
  });
}