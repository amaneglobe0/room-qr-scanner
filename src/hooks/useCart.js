import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  addItem, removeItem, increaseQty, decreaseQty, clearCart,
  selectCartItems, selectCartCount, selectCartTotal,
} from "../features/cart/cartSlice";

export const useCart = () => {
  const dispatch  = useDispatch();
  const items     = useSelector(selectCartItems);
  const count     = useSelector(selectCartCount);
  const total     = useSelector(selectCartTotal);

  const handleAdd = (item) => {
    dispatch(addItem(item));
    toast(`🛍️ ${item.name} added to cart`);
  };

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  const handleIncrease = (id) => dispatch(increaseQty(id));
  const handleDecrease = (id) => dispatch(decreaseQty(id));
  const handleClear    = ()   => dispatch(clearCart());

  return { items, count, total, handleAdd, handleRemove, handleIncrease, handleDecrease, handleClear };
};
