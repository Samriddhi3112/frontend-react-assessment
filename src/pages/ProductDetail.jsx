import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../services/api";
import "../styles/product.css";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    const res = await getProductById(id);
    setProduct(res.data);
  };

  if (!product) return <div className="loader">Loading...</div>;

  return (
    <div className="detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="detail-wrapper">

        <div className="detail-left">
          <img src={product?.thumbnail} alt={product?.title} />
        </div>

        <div className="detail-right">
          <h1 className="product-title">{product.title}</h1>

          <div className="price-rating">
            <span className="detail-price">${product.price}</span>

            <span className="detail-rating">⭐⭐⭐⭐☆ ({product.rating})</span>
          </div>

          <div className="product-meta">
            <p>
              <b>Brand:</b> {product.brand}
            </p>

            <p>
              <b>Category:</b> {product.category}
            </p>
          </div>

          <hr />

          <div className="product-description">
            <h3>Description</h3>

            <p>{product.description}</p>
          </div>

          <hr />

          <div className="reviews">
            <h3>Reviews</h3>

            <div className="review-card">
              <div className="review-header">
                <b>Emily</b>
                <span>⭐⭐⭐⭐ (4.0)</span>
              </div>

              <p>
                Excellent phone with great camera and battery life. Highly
                recommended!
              </p>
            </div>

            <div className="review-card">
              <div className="review-header">
                <b>John</b>
                <span>⭐⭐⭐⭐ (4.0)</span>
              </div>

              <p>
                Very satisfied with the performance and features. Great value
                for money.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
