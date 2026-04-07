import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { getProductById } from "../services/api";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";
import { buildGallery, formatCategoryLabel, formatCurrency } from "../utils/helpers";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError("We couldn't load this product right now.");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) return <h2 className="product-details__loading">Loading product...</h2>;
  if (error) return <h2 className="product-details__loading">{error}</h2>;
  if (!product) return <h2 className="product-details__loading">Product not found.</h2>;

  const gallery = buildGallery(product);

  return (
    <section className="product-details">
      <div className="product-details__gallery">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          className="product-details__swiper"
        >
          {gallery.map((image, index) => (
            <SwiperSlide key={`${product.id}-${index}`}>
              <div className="product-details__slide">
                <img src={image} alt={product.title} className="product-details__image" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="product-details__content">
        <p className="product-details__category">{formatCategoryLabel(product.category)}</p>
        <h1 className="product-details__title">{product.title}</h1>
        <p className="product-details__description">{product.description}</p>

        <div className="product-details__stats">
          <div>
            <span className="product-details__stat-label">Price</span>
            <strong>{formatCurrency(product.price)}</strong>
          </div>
          <div>
            <span className="product-details__stat-label">Rating</span>
            <strong>{product.rating.rate} / 5</strong>
          </div>
          <div>
            <span className="product-details__stat-label">Reviews</span>
            <strong>{product.rating.count}</strong>
          </div>
        </div>

        <div className="product-details__actions">
          <button type="button" className="product-details__button" onClick={() => addToCart(product)}>
            Add to cart
          </button>
          <button
            type="button"
            className="product-details__wishlist-button"
            onClick={() => addToWishlist(product)}
          >
            Add to wishlist
          </button>
        </div>
      </div>
    </section>
  );
}
