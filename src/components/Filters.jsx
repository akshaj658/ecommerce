import { formatCategoryLabel } from "../utils/helpers";
import "./Filters.css";

const priceOptions = [
  { value: "all", label: "All prices" },
  { value: "0-100", label: "$0 - $100" },
  { value: "100-500", label: "$100 - $500" },
  { value: "500-1000", label: "$500 - $1,000" },
  { value: "1000+", label: "$1,000+" },
];

export default function Filters({
  categories,
  selectedCategory,
  setSelectedCategory,
  selectedPriceRange,
  setSelectedPriceRange,
  sort,
  setSort,
}) {
  const tabs = ["all", ...categories];

  return (
    <div className="filters">
      <div className="filters__tabs" role="tablist" aria-label="Product categories">
        {tabs.map((category) => (
          <button
            key={category}
            type="button"
            className={`filters__tab${
              selectedCategory === category ? " filters__tab--active" : ""
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category === "all" ? "All Products" : formatCategoryLabel(category)}
          </button>
        ))}
      </div>

      <div className="filters__controls">
        <label className="filters__field">
          <span className="filters__label">Category</span>
          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className="filters__select"
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {formatCategoryLabel(category)}
              </option>
            ))}
          </select>
        </label>

        <label className="filters__field">
          <span className="filters__label">Price</span>
          <select
            value={selectedPriceRange}
            onChange={(event) => setSelectedPriceRange(event.target.value)}
            className="filters__select"
          >
            {priceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="filters__field">
          <span className="filters__label">Sort</span>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="filters__select"
          >
            <option value="newest">Newest</option>
            <option value="low">Price low to high</option>
            <option value="high">Price high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </label>
      </div>
    </div>
  );
}
