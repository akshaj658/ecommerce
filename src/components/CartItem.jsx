import { formatCategoryLabel, formatCurrency } from "../utils/helpers";
import "./CartItem.css";

export default function CartItem({
  item,
  onDecrease,
  onIncrease,
  onRemove,
}) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} className="cart-item__image" />

      <div className="cart-item__content">
        <div>
          <p className="cart-item__category">{formatCategoryLabel(item.category)}</p>
          <h3 className="cart-item__title">{item.title}</h3>
          <p className="cart-item__price">{formatCurrency(item.price)}</p>
          <p className="cart-item__line-total">
            Item total: {formatCurrency(item.price * item.quantity)}
          </p>
        </div>

        <div className="cart-item__actions">
          <div className="cart-item__stepper">
            <button type="button" onClick={() => onDecrease(item.id)}>
              -
            </button>
            <span>{item.quantity}</span>
            <button
              type="button"
              onClick={() => onIncrease(item)}
              disabled={item.quantity >= 10}
            >
              +
            </button>
          </div>

          <button type="button" className="cart-item__remove" onClick={() => onRemove(item.id)}>
            Remove item
          </button>
        </div>
      </div>
    </div>
  );
}
