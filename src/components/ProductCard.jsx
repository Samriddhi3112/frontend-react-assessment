import { useNavigate } from "react-router-dom";
import "../styles/product.css";

const ProductCard = ({ product }) => {

  const navigate = useNavigate();

  return (
    <div
      className="product-card"
      onClick={() => navigate(`/product/${product.id}`)}
    >

      <img
        src={product.thumbnail}
        alt={product.title}
        className="product-image"
      />

      <h4 className="product-title">
        {product.title}
      </h4>

      <p className="product-price">
        ${product.price}
      </p>

      <p className="product-rating">
        ⭐ {product.rating}
      </p>

    </div>
  );
};

export default ProductCard;