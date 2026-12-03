import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar({ cartCount = 0, user, onLogout }) {
  const linkClass = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

  return (
    <nav className="navbar">
      <Link to="/" className="logo" aria-label="EasyBuy home">
        EasyBuy<span>.</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/" className={linkClass} end>Home</NavLink>
        <NavLink to="/products" className={linkClass}>Products</NavLink>
        <NavLink to="/cart" className={linkClass}>
          Cart <span className="cart-badge">{cartCount}</span>
        </NavLink>
        <NavLink to="/orders" className={linkClass}>My Orders</NavLink>
      </div>

      <div className="nav-buttons">
        {user ? (
          <>
            <span className="nav-greeting">Hi, {user.name}</span>
            <button type="button" className="login-btn" onClick={onLogout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-btn">Log in</Link>
            <Link to="/register" className="register-btn">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
