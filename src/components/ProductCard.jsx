
import { Link } from "react-router-dom";
import { useCartActions } from "../hooks/useCartActions";

function ProductCard({ product }) {
  const { addProduct } = useCartActions();

  return (
    <div className="card h-100 product-card">
      <img
        src={product.thumbnail}
        className="card-img-top product-image"
        alt={product.title}
      />

      <div className="card-body d-flex flex-column">
        <h6 className="card-title">
          {product.title}
        </h6>

        <p className="text-muted small text-capitalize">
          {product.category}
        </p>

        <div className="mb-3">
          <span className="text-warning">
            <i className="bi bi-star-fill"></i>
          </span>
          {" "}{product.rating}
        </div>

        <h5 className="text-primary">
          ${product.price}
        </h5>

        <div className="mt-auto d-grid gap-2">
          <Link
            to={`/products/${product.id}`}
            className="btn btn-outline-dark"
          >
            View Details
          </Link>

          <button
            className="btn btn-primary"
            onClick={() => addProduct(product)}
            disabled={product.stock === 0}
          >
            <i className="bi bi-cart-plus me-2"></i>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
