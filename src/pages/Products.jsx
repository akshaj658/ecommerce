import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Filters from "../components/Filters";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import { useDebounce } from "../hooks/useDebounce";
import { useProducts } from "../hooks/useProducts";
import "./Products.css";

function matchesPriceRange(product, priceRange) {
  if (priceRange === "all") return true;
  if (priceRange === "0-100") return product.price < 100;
  if (priceRange === "100-500") return product.price >= 100 && product.price < 500;
  if (priceRange === "500-1000") return product.price >= 500 && product.price < 1000;
  return product.price >= 1000;
}

export default function Products() {
  const { products, categories, loading, error, refetch } = useProducts();
  const [searchInput, setSearchInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPriceRange, setSelectedPriceRange] = useState("all");
  const [sort, setSort] = useState("newest");
  const debouncedSearch = useDebounce(searchInput, 300);

  const filteredProducts = useMemo(() => {
    return [...products]
      .filter((product) =>
        product.title.toLowerCase().includes(debouncedSearch.toLowerCase())
      )
      .filter((product) =>
        selectedCategory === "all" ? true : product.category === selectedCategory
      )
      .filter((product) => matchesPriceRange(product, selectedPriceRange))
      .sort((a, b) => {
        if (sort === "low") return a.price - b.price;
        if (sort === "high") return b.price - a.price;
        if (sort === "rating") return b.rating.rate - a.rating.rate;
        return b.id - a.id;
      });
  }, [products, debouncedSearch, selectedCategory, selectedPriceRange, sort]);

  return (
    <section className="products-page">
      <div className="products-page__header">
        <div>
          <p className="products-page__eyebrow">Product explorer</p>
          <h1 className="products-page__title">Browse everything in one place</h1>
        </div>

        <SearchBar value={searchInput} setSearch={setSearchInput} />
      </div>

      <Filters
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedPriceRange={selectedPriceRange}
        setSelectedPriceRange={setSelectedPriceRange}
        sort={sort}
        setSort={setSort}
      />

      {loading && <p className="products-page__status">Loading products...</p>}

      {error && (
        <div className="products-page__feedback">
          <p>{error}</p>
          <button type="button" onClick={refetch} className="products-page__retry">
            Retry
          </button>
        </div>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <p className="products-page__status">
          No products match the current search and filters.
        </p>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <motion.div
          className="products-page__grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      )}
    </section>
  );
}
