let pizzas = JSON.parse(localStorage.getItem("pizzas")) || [];

function loadPizzas() {
  renderPizzas();
}

function addPizza() {
  if (!pname.value || !pprice.value || !pimg.value) {
    alert("All fields required");
    return;
  }

  pizzas.push({
    id: Date.now(),
    name: pname.value,
    price: Number(pprice.value),
    img: pimg.value
  });

  localStorage.setItem("pizzas", JSON.stringify(pizzas));
  renderPizzas();

  pname.value = pprice.value = pimg.value = "";
}

function deletePizza(id) {
  pizzas = pizzas.filter(p => p.id !== id);
  localStorage.setItem("pizzas", JSON.stringify(pizzas));
  renderPizzas();
}

function renderPizzas() {
  pizzaList.innerHTML = "";
  pizzas.forEach(p => {
    pizzaList.innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button class="btn" onclick="deletePizza(${p.id})">Delete</button>
      </div>
    `;
  });
}