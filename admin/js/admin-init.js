function loadPage(page) {
  fetch(`pages/${page}.html`)
    .then(res => res.text())
    .then(html => {
      document.getElementById("content").innerHTML = html;

      if (page === "pizzas") loadPizzas();
      if (page === "orders") loadOrders();
      if (page === "reports") loadReports();
    });
}

// default load
loadPage("pizzas");