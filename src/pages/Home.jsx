
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home-banner d-flex align-items-center">
      <div className="container text-center">
        <h1 className="display-3 fw-bold">
          Welcome to ShopNest
        </h1>

        <h3 className="mt-3">
          Your One-Stop Shopping Destination
        </h3>

        <p className="lead mt-3">
          Discover amazing products at affordable prices.
        </p>

        <Link
          to="/products"
          className="btn btn-primary btn-lg mt-3"
        >
          Shop Now <i className="bi bi-arrow-right"></i>
        </Link>
      </div>
    </section>
  );
}

export default Home;
