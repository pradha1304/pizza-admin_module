function loadReports() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  totalOrders.innerText = orders.length;
  revenue.innerText = orders
    .filter(o => o.payment === "Success")
    .reduce((s, o) => s + o.total, 0);

  prep.innerText = orders.filter(o => o.status === "Preparing").length;
  out.innerText = orders.filter(o => o.status === "Out for Delivery").length;
  del.innerText = orders.filter(o => o.status === "Delivered").length;
}