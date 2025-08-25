document.addEventListener("DOMContentLoaded", () => {
  const items = [
    { name: "Shirt", price: 29 },
    { name: "Shoes", price: 49 },
    { name: "Cap", price: 15 }
  ];

  const container = document.getElementById("items");
  items.forEach(item => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `<h3>${item.name}</h3><p>$${item.price}</p>`;
    container.appendChild(div);
  });
});
