
import { useState } from "react";

import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import { useApi } from "../hooks/useApi";

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const {
    data,
    loading,
    error,
  } = useApi(
    "https://dummyjson.com/products?limit=0",
    "Unable to load products. Please try again."
  );

  const products = Array.isArray(data?.products) ? data.products : [];
  const responseError =
    !loading && data && !Array.isArray(data.products)
      ? "Unable to load products. Please try again."
      : error;

  const categories = [
    ...new Set(products.map((product) => product.category).filter(Boolean)),
  ].sort();
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  if (loading) return <Loader />;

  if (responseError) {
    return (
      <div className="container text-center mt-5">
        <p className="text-danger">{responseError}</p>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <h2 className="fw-bold mb-0">Our Products</h2>

        <div>
          <label htmlFor="category-filter" className="form-label me-2 mb-0">
            Category
          </label>
          <select
            id="category-filter"
            className="form-select d-inline-block w-auto"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category.replaceAll("-", " ")}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <p className="text-muted">No products found in this category.</p>
      ) : (
        <div className="row g-4">
          {filteredProducts.map((product) => (
            <div
              className="col-12 col-sm-6 col-md-4 col-lg-3"
              key={product.id}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;
