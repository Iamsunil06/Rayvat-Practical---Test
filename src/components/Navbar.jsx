import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const cartItems = useSelector((s) => s.cart.items);
  const location = useLocation();

  if (location.pathname === "/login") return null;

  return (
    <nav style={{ padding: 10, background: "#1976d2", color: "#fff" }}>
      <Link to="/" style={{ color: "#fff", marginRight: 20 }}>
        Home
      </Link>
      <Link to="/checkout" style={{ color: "#fff" }}>
        Cart ({cartItems.length})
      </Link>
    </nav>
  );
};

export default Navbar;
