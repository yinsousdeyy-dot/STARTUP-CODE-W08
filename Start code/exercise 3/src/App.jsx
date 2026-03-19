import React, { useState } from "react";
import OrderCard from "./components/OrderCard";
import CheckoutButton from "./components/CheckoutButton";

const INITIAL_ORDERS = [
  { product: "Banana", price: 54.6, quantity: 3 },
  { product: "Computer", price: 100.5, quantity: 4 },
  { product: "Table", price: 1070, quantity: 3 },
];

export default function App() {
  const [orders, setOrders] = useState(INITIAL_ORDERS);

  // 1. Logic to change quantity (Increase/Decrease)
  const updateQuantity = (productName, amount) => {
    setOrders(prevOrders => 
      prevOrders.map(item => 
        item.product === productName 
          ? { ...item, quantity: Math.max(0, item.quantity + amount) } 
          : item
      )
    );
  };

  // 2. Calculate the Total Cost dynamically
  const totalCost = orders.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0);

  return (
    <div className="p-8 max-w-xl mx-auto bg-gray-50 min-h-screen">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Your Shopping Cart</h1>
      </header>

      {/* 3. The List of Items */}
      <div className="order-list space-y-3 mb-6">
        {orders.map((order, index) => (
          <OrderCard 
            key={index} 
            product={order.product} 
            price={order.price} 
            quantity={order.quantity}
            onIncrease={() => updateQuantity(order.product, 1)}
            onDecrease={() => updateQuantity(order.product, -1)}
          />
        ))}
      </div>

      {/* 4. The Checkout Button - Always at the bottom */}
      <CheckoutButton total={totalCost.toFixed(2)} />
    </div>
  );
}