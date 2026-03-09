import { useEffect, useState } from "react";
import { getProducts } from "../services/api";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";

import "../styles/product.css";

const ProductListing = () => {
  const [products, setProducts] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  //   const [brands, setBrands] = useState([]);

  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [search, setSearch] = useState("");

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [limit] = useState(8);
  const [skip, setSkip] = useState(0);
  const [total, setTotal] = useState(0);

  //   const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    setSkip(0);
  }, [category, brand, minPrice, maxPrice]);

  const filteredProducts = products.filter((product) => {
    const categoryMatch = !category || product.category === category;

    const brandMatch = !brand || product.brand === brand;

    const minMatch = !minPrice || product.price >= minPrice;

    const maxMatch = !maxPrice || product.price <= maxPrice;

    const searchMatch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return categoryMatch && brandMatch && minMatch && maxMatch && searchMatch;
  });
  //   useEffect(() => {
  //     let data = [...products];

  //     if (category) {
  //       data = data.filter((p) => p.category === category);
  //     }

  //     if (brand) {
  //       data = data.filter((p) => p.brand === brand);
  //     }

  //     if (minPrice) {
  //       data = data.filter((p) => p.price >= minPrice);
  //     }

  //     if (maxPrice) {
  //       data = data.filter((p) => p.price <= maxPrice);
  //     }

  //     setFilteredProducts(data);
  //   }, [category, brand, minPrice, maxPrice, products]);

  useEffect(() => {
    fetchProducts();
  }, [skip]);

  const fetchProducts = async () => {
    const res = await getProducts(limit, skip);

    const productData = res.data.products;

    setProducts(productData);
    // setFilteredProducts(productData);
  };
  const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))];

  return (
    <div>
      <Navbar
        setSearch={setSearch}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="container">
        <Sidebar
          sidebarOpen={sidebarOpen}
          category={category}
          setCategory={setCategory}
          brands={brands}
          brand={brand}
          setBrand={setBrand}
          minPrice={minPrice}
          maxPrice={maxPrice}
          setMinPrice={setMinPrice}
          setMaxPrice={setMaxPrice}
        />

        <div className="products-section">
          <div className="product-grid">
            {/* {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="no-data">No data found</div>
            )} */}
          </div>

          {filteredProducts.length > 0 ? (
            <>
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              <Pagination
                total={total}
                limit={limit}
                skip={skip}
                setSkip={setSkip}
              />
            </>
          ) : (
            <div className="no-data"></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductListing;
