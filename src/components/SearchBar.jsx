import "./SearchBar.css";

export default function SearchBar({ value, setSearch }) {
  return (
    <label className="search-bar">
      <span className="search-bar__label">Search products</span>
      <input
        type="text"
        placeholder="Search by product name..."
        value={value}
        onChange={(event) => setSearch(event.target.value)}
        className="search-bar__input"
      />
    </label>
  );
}
