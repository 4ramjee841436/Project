import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const Checkout = () => {
  const { totalPrice, clearCart } = useContext(CartContext);

  const handleCheckout = () => {
    alert("✅ Order placed successfully!");
    clearCart();
  };

  return (
    <div className="checkout">
      <h2>Checkout Summary</h2>
      <p>Total Payable: ₹{totalPrice.toFixed(2)}</p>
      <button onClick={handleCheckout}>Confirm Order</button>
      <Link to="/">Back to Home</Link>
    </div>
  );
};

export default Checkout;
