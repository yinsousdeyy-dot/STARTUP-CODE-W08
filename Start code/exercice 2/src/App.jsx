import React from "react";
import StuffForm from "./components/StuffForm";
import StuffCard from "./components/StuffCard";

const INITIAL_STUFFS = [
  { name: "Banana", price: 54.5 },
  { name: "Computer", price: 100.5 },
  { name: "Table", price: 60 },
];

export default function App() {
  const [stuffs, setStuffs] = React.useState(INITIAL_STUFFS);

  // Function to add new stuff
  const addStuff = (newStuff) => {
    // USE SPREAD OPERATOR: Create a new array with old items + the new one
    setStuffs((prevStuffs) => [newStuff, ...prevStuffs]);
  };

  return (
    <div className="p-8">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">My Stuff</h1>
      </header>

      {/* Pass the function as a prop */}
      <StuffForm onAdd={addStuff} />

      <div className="stuff-list grid grid-cols-1 gap-4 mt-6">
        {stuffs.map((stuff, index) => (
          <StuffCard key={index} name={stuff.name} price={stuff.price} />
        ))}
      </div>
    </div>
  );
}