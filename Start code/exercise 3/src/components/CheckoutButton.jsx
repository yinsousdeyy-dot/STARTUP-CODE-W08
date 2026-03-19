import React from "react";

export default function CheckoutButton({ total }) {
  const handleCheckout = () => {
    alert(`Processing payment for: $${total}`);
  };

  return (
    <button 
      onClick={handleCheckout}
      className="checkout-button flex justify-between w-full p-4 bg-orange-500 text-white rounded-lg font-bold hover:bg-orange-600 transition-colors"
    >
      <span>Checkout</span>
      {/* The "right" class should handle the alignment of the price */}
      <span className="right">{"$ " + total}</span>
    </button>
  );
}