export function getShopUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

function storageKey(type) {
  const user = getShopUser();

  if (user?.role !== "user" || user.id == null) {
    throw new Error("Please log in with a user account.");
  }

  return `library-shop:${String(user.id)}:${type}`;
}

function readList(type) {
  let value;
  try {
    value = JSON.parse(localStorage.getItem(storageKey(type)) || "[]");
  } catch {
    return [];
  }

  if (!Array.isArray(value)) {
    throw new Error("Saved shopping data could not be read.");
  }

  return value;
}

function saveList(type, value) {
  localStorage.setItem(storageKey(type), JSON.stringify(value));
}

export function getPrice(book) {
  const price = Number(book.price);

  return book.price != null &&
    Number.isFinite(price) &&
    price > 0
    ? Math.round(price * 100)
    : 29900;
}

export function money(paise) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(paise / 100);
}

export function getCart() {
  return readList("cart");
}

export function addToCart(book) {
  const cart = getCart();
  const existing = cart.find(
    (item) => String(item.bookId) === String(book.id)
  );

  if (existing) {
    if (existing.quantity >= 10) {
      throw new Error("Maximum 10 copies per book in this demo.");
    }

    existing.quantity += 1;
  } else {
    cart.push({
      bookId: String(book.id),
      title: book.title,
      image: book.image || "",
      unitPricePaise: getPrice(book),
      quantity: 1,
    });
  }

  saveList("cart", cart);
}

export function updateQuantity(bookId, quantity) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    throw new Error("Choose a quantity from 1 to 10.");
  }

  const cart = getCart().map((item) =>
    String(item.bookId) === String(bookId)
      ? { ...item, quantity }
      : item
  );

  saveList("cart", cart);

  return cart;
}

export function removeFromCart(bookId) {
  const cart = getCart().filter(
    (item) => String(item.bookId) !== String(bookId)
  );

  saveList("cart", cart);

  return cart;
}

export function cartTotal(cart) {
  return cart.reduce(
    (total, item) => total + item.unitPricePaise * item.quantity,
    0
  );
}

export function getOrders() {
  return readList("orders");
}

export function placeDemoOrder(customer, checkoutId) {
  const orders = getOrders();

  // Reusing the checkout ID prevents a duplicate order on retry.
  const existing = orders.find((order) => order.id === checkoutId);

  if (existing) {
    return existing;
  }

  const cart = getCart();

  if (cart.length === 0) {
    throw new Error("Your cart is empty.");
  }

  const valid = cart.every(
    (item) =>
      Number.isInteger(item.unitPricePaise) &&
      item.unitPricePaise > 0 &&
      Number.isInteger(item.quantity) &&
      item.quantity >= 1 &&
      item.quantity <= 10
  );

  if (!valid) {
    throw new Error("Invalid cart. Remove the items and add them again.");
  }

  const user = getShopUser();

  const order = {
    id: checkoutId,
    userId: String(user.id),
    createdAt: new Date().toISOString(),
    customer,
    items: cart,
    totalPaise: cartTotal(cart),
    paymentStatus: "Demo payment successful",
    status: "Demo order confirmed",
  };

  // Save the order before attempting to clear the cart.
  saveList("orders", [order, ...orders]);

  try {
    saveList("cart", []);
  } catch {
    // The order remains saved if clearing the cart fails.
  }

  return order;
}