import { getCartProductLS } from "./getCart";

const mount = document.querySelector("#orderConfirmation");
const orderId = new URLSearchParams(window.location.search).get("id");
const orders = JSON.parse(localStorage.getItem("orders") || "[]");
const order = orders.find((entry) => entry.id === orderId);

getCartProductLS();

const createElement = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

const money = (amount) => `₹${amount}`;

if (!order) {
  const message = createElement("p", "checkout-empty", "Order not found. ");
  const homeLink = createElement("a", "", "Back to home");
  homeLink.href = "/";
  message.append(homeLink);
  mount.append(message);
} else {
  document.title = `Order ${order.id}`;
  const card = createElement("section", "order-confirm");
  card.append(
    createElement("h1", "", "Order confirmed"),
    createElement("p", "order-number", order.id),
    createElement("p", "", `Thank you, ${order.name}. Your order has been placed.`)
  );

  const delivery = createElement("div", "order-meta");
  delivery.append(
    createElement("p", "", "Deliver to"),
    createElement("p", "", `${order.phone}, ${order.address}`)
  );
  card.append(delivery);

  order.items.forEach((item) => {
    const row = createElement("article", "checkout-item no-image");
    const details = createElement("div");
    details.append(
      createElement("p", "", item.name),
      createElement("p", "", `Qty: ${item.quantity}`)
    );
    row.append(details, createElement("p", "", money(item.price)));
    card.append(row);
  });

  const totals = createElement("div", "checkout-totals");
  [
    ["Sub Total:", order.subtotal],
    ["Tax:", order.tax],
    ["Final Total:", order.total],
  ].forEach(([label, amount]) => {
    const row = createElement("div");
    row.append(createElement("p", "", label), createElement("p", "", money(amount)));
    totals.append(row);
  });

  const continueLink = createElement("a", "add-to-cart-button checkout-button", "Continue shopping");
  continueLink.href = "/";
  card.append(totals, continueLink);
  mount.append(card);
}
