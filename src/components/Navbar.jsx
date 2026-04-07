import { Link, NavLink } from "react-router-dom";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";
import "./Navbar.css";

export default function Navbar() {
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar__logo">
        ShopX
      </Link>

      <div className="navbar__links">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `navbar__link${isActive ? " navbar__link--active" : ""}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/products"
          className={({ isActive }) =>
            `navbar__link${isActive ? " navbar__link--active" : ""}`
          }
        >
          Products
        </NavLink>
        <NavLink
          to="/checkout"
          className={({ isActive }) =>
            `navbar__link${isActive ? " navbar__link--active" : ""}`
          }
        >
          Checkout
        </NavLink>
      </div>

      <div className="navbar__icons">
        <Link to="/wishlist" className="navbar__icon-link" aria-label="Wishlist">
          <FaHeart />
          {wishlist.length > 0 && <span className="navbar__badge">{wishlist.length}</span>}
        </Link>
        <Link to="/cart" className="navbar__icon-link" aria-label="Cart">
          <FaShoppingCart />
          {cartCount > 0 && <span className="navbar__badge">{cartCount}</span>}
        </Link>
      </div>
    </nav>
  );
}
