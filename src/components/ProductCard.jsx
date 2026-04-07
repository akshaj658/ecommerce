import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaCartPlus, FaStar } from "react-icons/fa";
import { useCart } from "../hooks/useCart";
import { formatCategoryLabel, formatCurrency } from "../utils/helpers";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <motion.article
      className="product-card"
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
    >
      <Link to={`/products/${product.id}`} className="product-card__media">
        <img
          src={product.image}
          alt={product.title}
          className="product-card__image"
        />
      </Link>

      <div className="product-card__body">
        <p className="product-card__category">
          {formatCategoryLabel(product.category)}
        </p>
        <h3 className="product-card__title">{product.title}</h3>

        <div className="product-card__meta">
          <span className="product-card__price">{formatCurrency(product.price)}</span>
          <span className="product-card__rating">
            <FaStar /> {product.rating.rate}
          </span>
        </div>

        <div className="product-card__actions">
          <button
            type="button"
            className="product-card__button product-card__button--primary"
            onClick={() => addToCart(product)}
          >
            <FaCartPlus />
            Add to cart
          </button>

          <Link
            to={`/products/${product.id}`}
            className="product-card__button product-card__button--ghost"
          >
            View details
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
