import { useMemo, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Products from "./components/Products";
import { CartPage, LoginPage, OrdersPage, RegisterPage } from "./components/ShopPages";

const initialProducts = [
  { id: "p1", name: "Wireless Headphones", category: "Electronics", price: 79.99, stock: 18, icon: "🎧", color: "lavender", description: "Comfortable over-ear sound with a long-lasting battery." },
  { id: "p2", name: "Everyday Backpack", category: "Accessories", price: 48.5, stock: 12, icon: "🎒", color: "peach", description: "A lightweight backpack with room for all your daily essentials." },
  { id: "p3", name: "Ceramic Coffee Mug", category: "Home", price: 18, stock: 30, icon: "☕", color: "mint", description: "A sturdy ceramic mug for your favorite morning coffee." },
  { id: "p4", name: "Classic Wristwatch", category: "Accessories", price: 119, stock: 7, icon: "⌚", color: "blue", description: "A timeless everyday watch with a clean, easy-to-read face." },
  { id: "p5", name: "Desk Plant", category: "Home", price: 24.75, stock: 20, icon: "🪴", color: "mint", description: "A cheerful low-maintenance plant to brighten your workspace." },
  { id: "p6", name: "Travel Camera", category: "Electronics", price: 249, stock: 5, icon: "📷", color: "peach", description: "Capture everyday moments with this compact travel camera." },
];

function Storefront() {
  const [products] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  );

  function addToCart(product) {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);
      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) }
            : item,
        );
      }
      return [...currentCart, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(productId, quantity) {
    setCart((currentCart) =>
      quantity < 1
        ? currentCart.filter((item) => item.id !== productId)
        : currentCart.map((item) =>
            item.id === productId
              ? { ...item, quantity: Math.min(quantity, item.stock) }
              : item,
          ),
    );
  }

  function placeOrder() {
    if (cart.length === 0) return;

    const newOrder = {
      id: `EB-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleDateString(),
      status: "Pending",
      items: cart,
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    };
    setOrders((currentOrders) => [newOrder, ...currentOrders]);
    setCart([]);
    navigate("/orders");
  }

  function cancelOrder(orderId) {
    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        order.id === orderId ? { ...order, status: "Cancelled" } : order,
      ),
    );
  }

  function signIn(name) {
    setUser({ name });
    navigate("/");
  }

  return (
    <>
      <Navbar cartCount={cartCount} user={user} onLogout={() => setUser(null)} />
      <main className="app-content">
        <Routes>
          <Route path="/" element={<Home products={products} onAddToCart={addToCart} />} />
          <Route
            path="/products"
            element={<Products products={products} onAddToCart={addToCart} />}
          />
          <Route
            path="/cart"
            element={<CartPage cart={cart} onChangeQuantity={changeQuantity} onCheckout={placeOrder} />}
          />
          <Route path="/orders" element={<OrdersPage orders={orders} onCancel={cancelOrder} />} />
          <Route path="/login" element={<LoginPage onLogin={signIn} />} />
          <Route path="/register" element={<RegisterPage onRegister={signIn} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <span className="footer-brand">EasyBuy<span>.</span></span>
        <span>Good finds. Easy shopping.</span>
      </footer>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Storefront />
    </BrowserRouter>
  );
}

export default App;
