import products from "../api/products.json";
import { homeQuantityToggle } from "./homeQuantityToggle";
import { addToCart } from "./addToCart";

const mount = document.querySelector("#productDetail");

const createElement = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

const showMissingProduct = () => {
  const message = createElement("p", "pdp-missing", "Product not found. ");
  const homeLink = createElement("a", "", "Back to home");
  homeLink.href = "/";
  message.append(homeLink);
  mount.append(message);
};

const showProduct = (product) => {
  document.title = product.name;

  const layout = createElement("article", "pdp");
  layout.id = `card${product.id}`;

  const media = createElement("div", "pdp-media");
  const image = createElement("img", "productImage");
  image.src = product.image;
  image.alt = product.name;
  media.append(image);

  const info = createElement("div", "pdp-info information");

  const back = createElement("a", "pdp-back", "Back to products");
  back.href = "/src/product.html";

  const category = createElement("span", "category", product.category);
  const name = createElement("h1", "productName", product.name);
  const brand = createElement("p", "pdp-brand", product.brand);

  const rating = createElement("div", "productRating");
  for (let star = 0; star < 5; star += 1) {
    rating.append(createElement("i", "fa-solid fa-star"));
  }

  const description = createElement("p", "productDescription", product.description);

  const priceRow = createElement("div", "productPriceElement");
  priceRow.append(
    createElement("p", "productPrice", `₹${product.price}`),
    createElement("p", "productActualPrice", `₹${product.price * 4}`)
  );

  const stockRow = createElement("div", "productStockElement");
  stockRow.append(
    createElement("p", "productProperty", "Total Stocks Available:"),
    createElement("p", "productStock", String(product.stock))
  );

  const quantityRow = createElement("div", "productQuantityElement");
  const stockElement = createElement("div", "stockElement");
  const increment = createElement("button", "cartIncrement", "+");
  increment.type = "button";
  const quantity = createElement("p", "productQuantity", "1");
  quantity.setAttribute("data-quantity", "1");
  const decrement = createElement("button", "cartDecrement", "-");
  decrement.type = "button";
  stockElement.append(increment, quantity, decrement);
  quantityRow.append(
    createElement("p", "productProperty", "Quantity(Pieces)"),
    stockElement
  );

  const cartButton = createElement("button", "add-to-cart-button");
  cartButton.type = "button";
  cartButton.append(
    createElement("i", "fa-solid fa-cart-shopping"),
    document.createTextNode(" Add To Cart")
  );

  stockElement.addEventListener("click", (event) => {
    homeQuantityToggle(event, product.id, product.stock);
  });

  cartButton.addEventListener("click", (event) => {
    addToCart(event, product.id, product.stock);
  });

  info.append(
    back,
    category,
    name,
    brand,
    rating,
    description,
    priceRow,
    stockRow,
    quantityRow,
    cartButton
  );
  layout.append(media, info);
  mount.append(layout);
  showRelatedProducts(product);
};

const recommendProducts = (product) => {
  const sameCategory = products.filter(
    (item) => item.id !== product.id && item.category === product.category
  );
  const others = products.filter(
    (item) => item.id !== product.id && item.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, 4);
};

const renderRailCard = (item) => {
  const card = createElement("a", "pdp-rail-card");
  card.href = `/product-detail.html?id=${item.id}`;
  const image = createElement("img");
  image.src = item.image;
  image.alt = item.name;
  card.append(
    image,
    createElement("span", "category", item.category),
    createElement("h3", "", item.name),
    createElement("p", "pdp-rail-price", `₹${item.price}`)
  );
  return card;
};

const renderRail = (title, items) => {
  if (!items.length) return;

  const section = createElement("section", "pdp-rail");
  section.append(createElement("h2", "pdp-rail-title", title));
  const list = createElement("div", "pdp-rail-list");
  items.forEach((item) => list.append(renderRailCard(item)));
  section.append(list);
  mount.parentElement.append(section);
};

const showRelatedProducts = (product) => {
  renderRail("You may also like", recommendProducts(product));
};

const productId = Number(new URLSearchParams(window.location.search).get("id"));
const product = products.find((item) => item.id === productId);

if (!product) {
  showMissingProduct();
} else {
  showProduct(product);
}
