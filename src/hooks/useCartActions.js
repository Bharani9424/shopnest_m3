import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

export function useCartActions() {
  const dispatch = useDispatch();

  return {
    addProduct: (product) => dispatch(addToCart(product)),
  };
}
