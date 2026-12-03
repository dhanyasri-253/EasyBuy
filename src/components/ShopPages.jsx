import { useState } from "react";
import { Link } from "react-router-dom";

const formatPrice = (amount) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

function PageHeading({ eyebrow, title, description }) {
  return (
    <header className="page-heading">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  );
}

export function CartPage({ cart, onChangeQuantity, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="page-shell">
      <PageHeading eyebrow="Your bag" title="Shopping cart" description="Review your picks before checkout." />
      {cart.length === 0 ? (
        <div className="empty-state">
          <h2>Your cart is waiting</h2>
          <p>Find something you love and it will show up here.</p>
          <Link className="primary-button" to="/products">Browse products</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cart.map((item) => (
              <article className="cart-row" key={item.id}>
                <span className="cart-item-art" aria-hidden="true">{item.icon}</span>
                <div>
                  <h3>{item.name}</h3>
                  <p>{formatPrice(item.price)} each</p>
                </div>
                <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                  <button
                    type="button"
                    aria-label={`Decrease ${item.name} quantity`}
                    onClick={() => onChangeQuantity(item.id, item.quantity - 1)}
                  >−</button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase ${item.name} quantity`}
                    disabled={item.quantity >= item.stock}
                    onClick={() => onChangeQuantity(item.id, item.quantity + 1)}
                  >+</button>
                </div>
                <button
                  type="button"
                  className="remove-button"
                  onClick={() => onChangeQuantity(item.id, 0)}
                >Remove</button>
              </article>
            ))}
          </div>
          <aside className="summary-card">
            <h2>Order summary</h2>
            <div className="summary-line"><span>Items</span><span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span></div>
            <div className="summary-line"><span>Delivery</span><span>Free</span></div>
            <div className="summary-line summary-total"><span>Total</span><span>{formatPrice(total)}</span></div>
            <button type="button" className="primary-button" onClick={onCheckout}>Place order</button>
          </aside>
        </div>
      )}
    </section>
  );
}

export function OrdersPage({ orders, onCancel }) {
  return (
    <section className="page-shell">
      <PageHeading eyebrow="Your purchases" title="My orders" description="Keep track of your EasyBuy orders." />
      {orders.length === 0 ? (
        <div className="empty-state">
          <h2>No orders yet</h2>
          <p>Once you place an order, its details and status will appear here.</p>
          <Link className="primary-button" to="/products">Explore products</Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-topline">
                <div>
                  <h2>Order {order.id}</h2>
                  <p>Placed on {order.date}</p>
                </div>
                <span className={`order-status${order.status === "Cancelled" ? " cancelled" : ""}`}>
                  {order.status}
                </span>
              </div>
              <div className="order-items">
                {order.items.map((item) => (
                  <div className="order-item" key={item.id}>
                    <span className="order-item-art" aria-hidden="true">{item.icon}</span>
                    <div>
                      <strong>{item.name}</strong>
                      <p>Qty {item.quantity} · {formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="order-bottomline">
                <strong>Total {formatPrice(order.total)}</strong>
                {order.status === "Pending" && (
                  <button type="button" className="text-button" onClick={() => onCancel(order.id)}>
                    Cancel order
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const name = email.split("@")[0].replace(/[._-]/g, " ");
    onLogin(name || "Shopper");
  }

  return (
    <section className="auth-card">
      <div className="eyebrow">Welcome back</div>
      <h1>Log in</h1>
      <p>Sign in to continue to your EasyBuy account.</p>
      <form onSubmit={handleSubmit}>
        <label className="form-field">
          Email address
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
          />
        </label>
        <label className="form-field">
          Password
          <input type="password" autoComplete="current-password" minLength={6} required placeholder="At least 6 characters" />
        </label>
        <button className="primary-button full-width" type="submit">Log in</button>
      </form>
      <div className="auth-switch">New to EasyBuy? <Link to="/register">Create an account</Link></div>
    </section>
  );
}

export function RegisterPage({ onRegister }) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    onRegister(formData.get("name").trim());
  }

  return (
    <section className="auth-card">
      <div className="eyebrow">Join EasyBuy</div>
      <h1>Create account</h1>
      <p>Set up your account to start shopping.</p>
      <form onSubmit={handleSubmit}>
        <label className="form-field">
          Full name
          <input name="name" type="text" autoComplete="name" minLength={2} required placeholder="Your name" />
        </label>
        <label className="form-field">
          Email address
          <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
        </label>
        <label className="form-field">
          Password
          <input
            type="password"
            autoComplete="new-password"
            minLength={6}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="At least 6 characters"
          />
        </label>
        <label className="form-field">
          Confirm password
          <input
            type="password"
            autoComplete="new-password"
            minLength={6}
            required
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="Enter your password again"
          />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="primary-button full-width" type="submit">Create account</button>
      </form>
      <div className="auth-switch">Already have an account? <Link to="/login">Log in</Link></div>
    </section>
  );
}
