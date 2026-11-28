import { useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  getShopUser,
  getCart,
  updateQuantity,
  removeFromCart,
  cartTotal,
  money,
  getOrders,
  placeDemoOrder,
} from "../services/shop";

import "./ShopPages.css";

function useSavedList(reader) {
  const [state, setState] = useState(() => {
    try {
      return { items: reader(), error: "" };
    } catch (error) {
      return { items: [], error: error.message };
    }
  });

  return [state, setState];
}

function ShopLayout({ title, children }) {
  return (
    <main className="shop-page">
      <h1>{title}</h1>

      <nav className="shop-nav" aria-label="Shopping">
        <Link to="/books">Browse Books</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/my-orders">My Orders</Link>
        <Link to="/my-bookings">My Bookings</Link>
      </nav>

      <p className="shop-notice">
        Demo store: no money is collected. Orders are saved in this
        browser. Library reservations are separate.
      </p>

      {children}
    </main>
  );
}

function OrderSummary({ items }) {
  return (
    <>
      <ul className="shop-summary">
        {items.map((item) => (
          <li key={item.bookId}>
            <span>
              {item.title} × {item.quantity}
            </span>
            <strong>
              {money(item.unitPricePaise * item.quantity)}
            </strong>
          </li>
        ))}
      </ul>

      <p>Demo delivery: Free</p>
      <p className="shop-total">Total: {money(cartTotal(items))}</p>
    </>
  );
}

export function Cart() {
  const [state, setState] = useSavedList(getCart);

  function changeItem(bookId, quantity) {
    try {
      setState({
        items: updateQuantity(bookId, quantity),
        error: "",
      });
    } catch (error) {
      setState((previous) => ({ ...previous, error: error.message }));
    }
  }

  function removeItem(bookId) {
    try {
      setState({ items: removeFromCart(bookId), error: "" });
    } catch (error) {
      setState((previous) => ({ ...previous, error: error.message }));
    }
  }

  return (
    <ShopLayout title="Your Cart">
      {state.error && <p role="alert">{state.error}</p>}

      {state.items.length === 0 ? (
        <p>
          Your cart is empty. <Link to="/books">Browse books</Link>
        </p>
      ) : (
        <>
          {state.items.map((item) => (
            <article className="shop-card" key={item.bookId}>
              {item.image && (
                <img src={item.image} alt={`Cover of ${item.title}`} />
              )}

              <div>
                <h2>{item.title}</h2>
                <p>Unit price: {money(item.unitPricePaise)}</p>

                <label>
                  Quantity{" "}
                  <select
                    value={item.quantity}
                    onChange={(event) =>
                      changeItem(item.bookId, Number(event.target.value))
                    }
                  >
                    {Array.from({ length: 10 }, (_, index) => index + 1)
                      .map((quantity) => (
                        <option key={quantity} value={quantity}>
                          {quantity}
                        </option>
                      ))}
                  </select>
                </label>

                <p>
                  Subtotal:{" "}
                  {money(item.unitPricePaise * item.quantity)}
                </p>

                <button
                  type="button"
                  onClick={() => removeItem(item.bookId)}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}

          <p className="shop-total">
            Total: {money(cartTotal(state.items))}
          </p>

          <Link className="shop-button" to="/checkout">
            Proceed to Checkout
          </Link>
        </>
      )}
    </ShopLayout>
  );
}

export function Checkout() {
  const navigate = useNavigate();
  const [state] = useSavedList(getCart);
  const user = getShopUser();

  const [customer, setCustomer] = useState({
    name: user?.name || "",
    email: user?.email || "",
    address: "",
    city: "",
    postalCode: "",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submittingRef = useRef(false);
  const checkoutIdRef = useRef(null);

  function updateField(event) {
    const { name, value } = event.target;
    setCustomer((previous) => ({ ...previous, [name]: value }));
  }

  function handlePayment(event) {
    event.preventDefault();

    if (submittingRef.current) return;

    const details = Object.fromEntries(
      Object.entries(customer).map(([key, value]) => [
        key,
        value.trim(),
      ])
    );

    if (Object.values(details).some((value) => !value)) {
      setError("Please complete every delivery field.");
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    setError("");

    try {
      // Return to the cart if its contents changed in another tab.
      if (JSON.stringify(getCart()) !== JSON.stringify(state.items)) {
        throw new Error(
          "Your cart changed. Return to the cart and check out again."
        );
      }

      if (!checkoutIdRef.current) {
        checkoutIdRef.current = crypto.randomUUID();
      }

      const order = placeDemoOrder(details, checkoutIdRef.current);

      navigate(`/order-success/${order.id}`, { replace: true });
    } catch (paymentError) {
      setError(paymentError.message);
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  return (
    <ShopLayout title="Checkout">
      {state.error ? (
        <p role="alert">{state.error}</p>
      ) : state.items.length === 0 ? (
        <p>
          Your cart is empty. <Link to="/books">Browse books</Link>
        </p>
      ) : (
        <div className="checkout-grid">
          <form className="shop-panel" onSubmit={handlePayment}>
            <h2>Delivery Details</h2>

            <label>
              Full Name
              <input
                name="name"
                autoComplete="name"
                value={customer.name}
                onChange={updateField}
                required
                maxLength={100}
              />
            </label>

            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                value={customer.email}
                onChange={updateField}
                required
                maxLength={200}
              />
            </label>

            <label>
              Street Address
              <textarea
                name="address"
                autoComplete="street-address"
                value={customer.address}
                onChange={updateField}
                required
                maxLength={500}
              />
            </label>

            <label>
              City
              <input
                name="city"
                autoComplete="address-level2"
                value={customer.city}
                onChange={updateField}
                required
                maxLength={100}
              />
            </label>

            <label>
              Postal Code
              <input
                name="postalCode"
                autoComplete="postal-code"
                value={customer.postalCode}
                onChange={updateField}
                required
                maxLength={20}
              />
            </label>

            <h2>Demo Payment</h2>
            <p>
              Use sample delivery details. This button simulates a
              successful payment; do not enter card or UPI details.
            </p>

            {error && <p role="alert">{error}</p>}

            <button type="submit" disabled={submitting}>
              {submitting
                ? "Placing demo order..."
                : `Simulate Payment — ${money(cartTotal(state.items))}`}
            </button>
          </form>

          <aside className="shop-panel">
            <h2>Order Summary</h2>
            <OrderSummary items={state.items} />
          </aside>
        </div>
      )}
    </ShopLayout>
  );
}

export function OrderSuccess() {
  const { id } = useParams();
  const [state] = useSavedList(getOrders);

  const order = state.items.find((item) => item.id === id);

  return (
    <ShopLayout title="Order Confirmation">
      {state.error ? (
        <p role="alert">{state.error}</p>
      ) : !order ? (
        <p>
          Order not found. <Link to="/my-orders">View My Orders</Link>
        </p>
      ) : (
        <section className="shop-panel">
          <h2>Demo order placed successfully!</h2>
          <p>Order ID: {order.id}</p>
          <p>{order.paymentStatus}</p>
          <p>No payment was collected and no delivery will be made.</p>

          <OrderSummary items={order.items} />

          <Link className="shop-button" to="/my-orders">
            View My Orders
          </Link>
        </section>
      )}
    </ShopLayout>
  );
}

export function MyOrders() {
  const [state] = useSavedList(getOrders);

  return (
    <ShopLayout title="My Orders">
      {state.error ? (
        <p role="alert">{state.error}</p>
      ) : state.items.length === 0 ? (
        <p>
          No purchases yet. <Link to="/books">Browse books</Link>
        </p>
      ) : (
        state.items.map((order) => (
          <article className="shop-panel" key={order.id}>
            <h2>{order.status}</h2>
            <p>Order ID: {order.id}</p>
            <p>
              Placed: {new Date(order.createdAt).toLocaleString("en-IN")}
            </p>
            <p>{order.paymentStatus}</p>

            <OrderSummary items={order.items} />

            <Link to={`/order-success/${order.id}`}>
              View Confirmation
            </Link>
          </article>
        ))
      )}
    </ShopLayout>
  );
}