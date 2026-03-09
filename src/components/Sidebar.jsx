import "../styles/product.css";
import Navbar from "./Navbar";

const Sidebar = ({
  sidebarOpen,
  category,
  setCategory,
  brands,
  brand,
  setBrand,
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
}) => {
  if (!sidebarOpen) return null;

  return (
    <div className="sidebar">
      {/* <input className="filter-search" placeholder="Search..." /> */}

      <h3>Categories</h3>

      {[
        "smartphones",
        "laptops",
        "fragrances",
        "skincare",
        "groceries",
        "home-decoration",
      ].map((cat) => (
        <label key={cat}>
          <input
            type="checkbox"
            checked={category === cat}
            onChange={() => setCategory(category === cat ? "" : cat)}
          />
          {cat}
        </label>
      ))}

      <h3>Price Range</h3>

      <div className="price-range">
        <input
          placeholder="Min"
          type="number"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />

        <input
          placeholder="Max"
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      <button className="apply-btn">Apply</button>

      <h3>Brands</h3>

      {brands.map((b) => (
        <label key={b}>
          <input
            type="checkbox"
            checked={brand === b}
            onChange={() => setBrand(b)}
          />
          {b}
        </label>
      ))}
    </div>
  );
};

export default Sidebar;
