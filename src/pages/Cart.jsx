import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useCart } from "../hooks/useCart";
import { formatCurrency } from "../utils/helpers";
import "./Cart.css";

export default function Cart() {
  const {
    cart,
    subtotal,
    addToCart,
    decreaseCartQuantity,
    removeFromCart,
  } = useCart();

  return (
    <section className="cart-page">
      <div className="cart-page__header">
        <div>
          <p className="cart-page__eyebrow">Shopping cart</p>
          <h1 className="cart-page__title">Review your items</h1>
        </div>
        {cart.length > 0 && (
          <Link to="/checkout" className="cart-page__checkout-link">
            Go to checkout
          </Link>
        )}
      </div>

      {cart.length === 0 && (
        <div className="cart-page__empty">
          <h2>Your cart is empty</h2>
          <p>Add products from the catalog to build your order.</p>
          <Link to="/products" className="cart-page__checkout-link">
            Browse products
          </Link>
        </div>
      )}

      {cart.length > 0 && (
        <div className="cart-page__layout">
          <div className="cart-page__items">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onDecrease={decreaseCartQuantity}
                onIncrease={addToCart}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          <aside className="cart-page__summary">
            <p className="cart-page__summary-label">Subtotal</p>
            <h2>{formatCurrency(subtotal)}</h2>
            <p className="cart-page__summary-copy">
              Shipping and taxes are calculated on the checkout page.
            </p>
            <Link to="/checkout" className="cart-page__checkout-link">
              Continue to checkout
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
