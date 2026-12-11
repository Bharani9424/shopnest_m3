
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../redux/cartSlice";

import { Link } from "react-router-dom";

function Cart() {
  const dispatch = useDispatch();
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const cartItems = useSelector((state) => state.cart.items);
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    dispatch(clearCart());
    setCheckoutComplete(true);
  };

  if (checkoutComplete) {
    return (
      <div className="container text-center my-5">
        <i className="bi bi-check-circle-fill text-success display-1"></i>
        <h2 className="mt-3">Order Confirmed</h2>
        <p className="text-muted">
          Thank you for shopping with ShopNest.
        </p>
        <Link to="/products" className="btn btn-primary">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container text-center my-5">
        <i className="bi bi-cart-x display-1 text-muted"></i>

        <h2 className="mt-3">Your Cart is Empty</h2>

        <p className="text-muted">
          Start shopping to add products to your cart.
        </p>

        <Link to="/products" className="btn btn-primary">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h2 className="fw-bold mb-4">Shopping Cart</h2>

      {cartItems.map((item) => (
        <div className="card mb-3 p-3" key={item.id}>
          <div className="row align-items-center g-3">
            <div className="col-4 col-md-2">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="img-fluid"
              />
            </div>

            <div className="col-8 col-md-4">
              <h6>{item.title}</h6>
              <p className="text-primary mb-0">
                ${item.price}
              </p>
            </div>

            <div className="col-6 col-md-3">
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() =>
                  dispatch(decreaseQuantity(item.id))
                }
                disabled={item.quantity <= 1}
              >
                -
              </button>

              <span className="mx-3">
                {item.quantity}
              </span>

              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() =>
                  dispatch(increaseQuantity(item.id))
                }
                disabled={
                  item.stock != null &&
                  item.quantity >= item.stock
                }
              >
                +
              </button>
            </div>

            <div className="col-6 col-md-3 text-end">
              <button
                className="btn btn-danger btn-sm"
                onClick={() =>
                  dispatch(removeFromCart(item.id))
                }
              >
                <i className="bi bi-trash"></i> Remove
              </button>
            </div>
          </div>
        </div>
      ))}

      <div className="card p-4 mt-4">
        <div className="d-flex justify-content-between">
          <h4>Total Amount</h4>
          <h4 className="text-primary">
            ${total.toFixed(2)}
          </h4>
        </div>

        <div className="text-end mt-3">
          <button
            className="btn btn-outline-danger me-2"
            onClick={() => dispatch(clearCart())}
          >
            Clear Cart
          </button>

          <button
            className="btn btn-success"
            type="button"
            onClick={handleCheckout}
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
