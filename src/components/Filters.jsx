import { useEffect, useState } from "react";
import { getCategories } from "../services/api";

const Filters = ({
  category,
  setCategory,
  brand,
  setBrand,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  brands,
}) => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories().then((res) => {
      setCategories(res.data);
    });
  }, []);

  return (
    <div>
      <h3>Filters</h3>

      <div>
        <label>Category</label>

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All</option>

          {categories.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Brand</label>

        <select value={brand} onChange={(e) => setBrand(e.target.value)}>
          <option value="">All</option>

          {brands?.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Min Price</label>

        <input
          type="number"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
      </div>

      <div>
        <label>Max Price</label>

        <input
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Filters;
