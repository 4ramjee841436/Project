import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, totalPrice } = useContext(CartContext);

  if (cart.length === 0)
    return (
      <div className="empty">
        <h2>Your cart is empty 🛍️</h2>
        <Link to="/">Go Shopping</Link>
      </div>
    );

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {cart.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
      <h3>Total: ₹{totalPrice.toFixed(2)}</h3>
      <Link to="/checkout">
        <button>Proceed to Checkout</button>
      </Link>
    </div>
  );
};

export default Cart;
