import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../hooks/useProducts";
import "./Home.css";

export default function Home() {
  const { products, loading, error, refetch } = useProducts();
  const featuredProducts = [...products]
    .sort((a, b) => b.rating.rate - a.rating.rate)
    .slice(0, 4);

  return (
    <section className="home-page">
      <div className="home-page__hero">
        <div className="home-page__panel">
          <p className="home-page__eyebrow">Modern storefront experience</p>
          <h1 className="home-page__title">Search, compare, save, and shop smarter</h1>
          <p className="home-page__subtitle">
            Explore products, filter by category and price, save favorites, and
            manage your cart with a smooth React shopping flow.
          </p>

          <div className="home-page__actions">
            <Link to="/products" className="home-page__button home-page__button--primary">
              Explore products
            </Link>
            <Link to="/wishlist" className="home-page__button home-page__button--ghost">
              View wishlist
            </Link>
          </div>
        </div>
      </div>

      <div className="home-page__featured">
        <div className="home-page__section-heading">
          <div>
            <p className="home-page__eyebrow">Featured products</p>
            <h2 className="home-page__section-title">Top-rated picks right now</h2>
          </div>
          <Link to="/products" className="home-page__browse-link">
            Browse all
          </Link>
        </div>

        {loading && <p className="home-page__status">Loading featured products...</p>}

        {error && (
          <div className="home-page__status-card">
            <p>{error}</p>
            <button type="button" className="home-page__retry" onClick={refetch}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className="home-page__grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
