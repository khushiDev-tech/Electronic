import products from "../api/products.json";
import { getCartProductLS } from "./getCart";

const TAX = 50;
const mount = document.querySelector("#checkout");

const createElement = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

const money = (amount) => `₹${amount}`;

const cartItems = getCartProductLS()
  .map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return {
      id: item.id,
      name: product ? product.name : "Product",
      image: product ? product.image : "",
      quantity: Number(item.quantity) || 1,
      price: parseInt(item.price, 10) || 0,
    };
  })
  .filter((item) => item.price >= 0);

const showEmptyCart = () => {
  const message = createElement("p", "checkout-empty", "Your cart is empty. ");
  const shopLink = createElement("a", "", "Continue shopping");
  shopLink.href = "/src/product.html";
  message.append(shopLink);
  mount.append(message);
};

const showCheckout = (items) => {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const total = subtotal + TAX;

  const layout = createElement("div", "checkout-layout");

  const summary = createElement("section", "checkout-card");
  summary.append(createElement("h1", "", "Order summary"));

  items.forEach((item) => {
    const row = createElement("article", "checkout-item");
    if (item.image) {
      const image = createElement("img");
      image.src = item.image;
      image.alt = item.name;
      row.append(image);
    }
    const details = createElement("div");
    details.append(
      createElement("p", "", item.name),
      createElement("p", "", `Qty: ${item.quantity}`)
    );
    row.append(details, createElement("p", "", money(item.price)));
    summary.append(row);
  });

  const totals = createElement("div", "checkout-totals");
  const subtotalRow = createElement("div");
  subtotalRow.append(
    createElement("p", "", "Sub Total:"),
    createElement("p", "", money(subtotal))
  );
  const taxRow = createElement("div");
  taxRow.append(createElement("p", "", "Tax:"), createElement("p", "", money(TAX)));
  const totalRow = createElement("div");
  totalRow.append(
    createElement("p", "", "Final Total:"),
    createElement("p", "", money(total))
  );
  totals.append(subtotalRow, taxRow, totalRow);
  summary.append(totals);

  const formCard = createElement("section", "checkout-card");
  formCard.append(createElement("h1", "", "Delivery details"));

  const form = createElement("form", "checkout-form");
  const error = createElement("p", "checkout-error");
  error.hidden = true;

  const nameField = createField("Full name", "text", "Enter full name");
  const phoneField = createField("Phone", "tel", "10-digit phone number");
  const addressField = createField("Address", "textarea", "Delivery address");
  const addressInput = addressField.input;

  const submit = createElement("button", "add-to-cart-button checkout-button", "Place Order");
  submit.type = "submit";

  form.append(error, nameField.wrap, phoneField.wrap, addressField.wrap, submit);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = nameField.input.value.trim();
    const phone = phoneField.input.value.trim();
    const address = addressInput.value.trim();
    const digits = phone.replace(/\D/g, "");

    if (!name || digits.length < 10 || !address) {
      error.hidden = false;
      error.textContent = "Enter your name, a 10-digit phone number, and address.";
      return;
    }

    const order = {
      id: `ORD-${Date.now().toString().slice(-8)}`,
      name,
      phone,
      address,
      items,
      subtotal,
      tax: TAX,
      total,
    };
    const savedOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    savedOrders.push(order);
    localStorage.setItem("orders", JSON.stringify(savedOrders));
    localStorage.removeItem("cartProductLS");
    window.location.href = `/order-confirmation.html?id=${order.id}`;
  });

  formCard.append(form);
  layout.append(summary, formCard);
  mount.append(layout);
};

const createField = (labelText, type, placeholder) => {
  const wrap = createElement("div", "mb-3");
  const input = createElement(type === "textarea" ? "textarea" : "input");
  if (input.tagName === "INPUT") input.type = type;
  if (input.tagName === "TEXTAREA") input.rows = 4;
  input.required = true;
  input.placeholder = placeholder;
  const fieldId = labelText.toLowerCase().replace(/\s+/g, "-");
  input.id = fieldId;
  const label = createElement("label", "", labelText);
  label.htmlFor = fieldId;
  wrap.append(label, input);
  return { wrap, input };
};

if (!cartItems.length) {
  showEmptyCart();
} else {
  showCheckout(cartItems);
}
