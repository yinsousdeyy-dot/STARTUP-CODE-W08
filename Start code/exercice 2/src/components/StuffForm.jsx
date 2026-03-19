import React, { useState } from "react";

export default function StuffForm({ onAdd }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price) return; // Basic validation

    // Call the parent function with the new object
    onAdd({ name, price: parseFloat(price) });

    // Clear the form
    setName("");
    setPrice("");
  };

  return (
    <form onSubmit={handleSubmit} className="border p-4 bg-gray-50 rounded">
      <div className="flex gap-4">
        <input 
          placeholder="Stuff name" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 flex-1"
        />
        <input 
          type="number" 
          placeholder="Price" 
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-2 w-32"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Stuff
        </button>
      </div>
    </form>
  );
}