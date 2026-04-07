import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import * as yup from "yup";
import { v4 as uuidv4 } from "uuid";
import { useCart } from "../hooks/useCart";
import { formatCurrency } from "../utils/helpers";
import "./Checkout.css";

const checkoutSchema = yup.object({
  fullName: yup.string().required("Full name is required."),
  email: yup.string().email("Enter a valid email.").required("Email is required."),
  address: yup.string().min(8, "Enter a full delivery address.").required("Address is required."),
  city: yup.string().required("City is required."),
  cardNumber: yup
    .string()
    .matches(/^\d{16}$/, "Card number must be 16 digits.")
    .required("Card number is required."),
});

export default function Checkout() {
  const { cart, subtotal, clearCart } = useCart();
  const tax = useMemo(() => subtotal * 0.08, [subtotal]);
  const total = subtotal + tax;
  const [validationErrors, setValidationErrors] = useState({});
  const [orderId, setOrderId] = useState(() => uuidv4().slice(0, 8).toUpperCase());

  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      address: "",
      city: "",
      cardNumber: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await checkoutSchema.validate(values, { abortEarly: false });
      setValidationErrors({});
      toast.success(`Order ${orderId} placed successfully.`);
      clearCart();
      reset();
      setOrderId(uuidv4().slice(0, 8).toUpperCase());
    } catch (error) {
      const nextErrors = {};
      error.inner?.forEach((issue) => {
        if (!nextErrors[issue.path]) {
          nextErrors[issue.path] = issue.message;
        }
      });
      setValidationErrors(nextErrors);
    }
  });

  return (
    <section className="checkout-page">
      <div className="checkout-page__summary">
        <p className="checkout-page__eyebrow">Checkout summary</p>
        <h1 className="checkout-page__title">Review order and confirm</h1>
        <p className="checkout-page__order-id">Order ref: {orderId}</p>

        <div className="checkout-page__items">
          {cart.length === 0 && <p className="checkout-page__empty">Your cart is empty.</p>}
          {cart.map((item) => (
            <div key={item.id} className="checkout-page__item">
              <span>{item.title}</span>
              <span>
                {item.quantity} x {formatCurrency(item.price)}
              </span>
            </div>
          ))}
        </div>

        <div className="checkout-page__totals">
          <div><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></div>
          <div><span>Tax</span><strong>{formatCurrency(tax)}</strong></div>
          <div className="checkout-page__grand-total"><span>Total</span><strong>{formatCurrency(total)}</strong></div>
        </div>
      </div>

      <form className="checkout-page__form" onSubmit={onSubmit}>
        <p className="checkout-page__eyebrow">Delivery and payment</p>
        <h2 className="checkout-page__form-title">Complete your order</h2>

        <label className="checkout-page__field">
          <span>Full name</span>
          <input {...register("fullName")} />
          {validationErrors.fullName && <small>{validationErrors.fullName}</small>}
        </label>

        <label className="checkout-page__field">
          <span>Email</span>
          <input type="email" {...register("email")} />
          {validationErrors.email && <small>{validationErrors.email}</small>}
        </label>

        <label className="checkout-page__field">
          <span>Address</span>
          <textarea rows="4" {...register("address")} />
          {validationErrors.address && <small>{validationErrors.address}</small>}
        </label>

        <div className="checkout-page__split">
          <label className="checkout-page__field">
            <span>City</span>
            <input {...register("city")} />
            {validationErrors.city && <small>{validationErrors.city}</small>}
          </label>

          <label className="checkout-page__field">
            <span>Card number</span>
            <input inputMode="numeric" {...register("cardNumber")} />
            {validationErrors.cardNumber && <small>{validationErrors.cardNumber}</small>}
          </label>
        </div>

        <button
          type="submit"
          className="checkout-page__button"
          disabled={cart.length === 0 || isSubmitting}
        >
          {isSubmitting ? "Processing..." : "Place order"}
        </button>
      </form>
    </section>
  );
}
