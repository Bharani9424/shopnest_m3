
import { useParams, Link } from "react-router-dom";

import Loader from "../components/Loader";
import { useApi } from "../hooks/useApi";
import { useCartActions } from "../hooks/useCartActions";

function ProductDetails() {
  const { id } = useParams();
  const { addProduct } = useCartActions();
  const {
    data: product,
    loading,
    error,
  } = useApi(
    `https://dummyjson.com/products/${id}`,
    "Product not found."
  );

  if (loading) return <Loader />;

  if (error || !product) {
    return (
      <div className="container text-center my-5">
        <h4>{error || "Product not found."}</h4>
        <Link to="/products" className="btn btn-primary mt-3">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="row align-items-center g-5">
        <div className="col-md-6">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="img-fluid rounded shadow-sm"
          />
        </div>

        <div className="col-md-6">
          <h2 className="fw-bold">{product.title}</h2>

          <p className="text-muted text-capitalize">
            {product.category}
          </p>

          <p>{product.description}</p>

          <h3 className="text-primary">${product.price}</h3>

          <p>
            <i className="bi bi-star-fill text-warning"></i>
            {" "}{product.rating} / 5
          </p>

          <p>Stock: {product.stock}</p>

          <button
            className="btn btn-primary btn-lg"
            onClick={() => addProduct(product)}
            disabled={product.stock === 0}
          >
            <i className="bi bi-cart-plus me-2"></i>
            Add to Cart
          </button>

          <Link
            to="/products"
            className="btn btn-outline-dark btn-lg ms-2"
          >
            Back
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
