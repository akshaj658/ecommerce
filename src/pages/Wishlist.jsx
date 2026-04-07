import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useWishlist } from "../hooks/useWishlist";
import { formatCategoryLabel, formatCurrency } from "../utils/helpers";
import "./Wishlist.css";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <section className="wishlist-page">
      <div className="wishlist-page__header">
        <div>
          <p className="wishlist-page__eyebrow">Wishlist</p>
          <h1 className="wishlist-page__title">Saved for later</h1>
        </div>
      </div>

      {wishlist.length === 0 && (
        <div className="wishlist-page__empty">
          <h2>No wishlist items yet</h2>
          <p>Save products here so you can come back to them later.</p>
          <Link to="/products" className="wishlist-page__link">
            Browse products
          </Link>
        </div>
      )}

      <div className="wishlist-page__grid">
        {wishlist.map((item) => (
          <motion.div
            key={item.id}
            className="wishlist-page__card"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.99 }}
          >
            <img src={item.image} alt={item.title} className="wishlist-page__image" />
            <p className="wishlist-page__category">{formatCategoryLabel(item.category)}</p>
            <h3 className="wishlist-page__item-title">{item.title}</h3>
            <p className="wishlist-page__price">{formatCurrency(item.price)}</p>

            <div className="wishlist-page__actions">
              <Link to={`/products/${item.id}`} className="wishlist-page__link wishlist-page__link--ghost">
                View details
              </Link>
              <button
                type="button"
                className="wishlist-page__button"
                onClick={() => removeFromWishlist(item.id)}
              >
                Remove
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
