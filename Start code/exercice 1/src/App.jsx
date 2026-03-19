import React, { useState } from "react";

export default function App() {
  // 1. Initialize state for the score (default to 0)
  const [score, setScore] = useState(0);

  const getScoreBarStyle = () => {
    // 2. Compute width dynamically (Score * 10 to get percentage)
    // If score is 5, width becomes 50%
    const scoreWidth = `${score * 10}%`;

    // 3. Compute color based on the score value
    let scoreColor = "#f3bc47"; // Default Yellow
    if (score < 3) scoreColor = "red";
    if (score >= 7) scoreColor = "green";

    // 4. Return the style object
    return {
      width: scoreWidth,
      backgroundColor: scoreColor,
      transition: "width 0.3s ease", // Makes the bar grow smoothly
    };
  };

  return (
    <div className="p-8">
      <div className="score-panel border p-4 rounded shadow-sm">
        <h1 className="text-xl font-bold mb-4">My Score in React</h1>

        <label className="block mb-2 text-sm">Enter a score (0 to 10): </label>
        <input 
          type="number" 
          min="0" 
          max="10"
          value={score}
          // 5. Update state whenever the input changes
          onChange={(e) => setScore(Number(e.target.value))}
          className="border p-1 mb-4 w-20"
        />

        <div className="score-bar h-8 w-full bg-gray-200 rounded-full overflow-hidden">
          {/* Apply the dynamic style object here */}
          <div className="score-bar-value h-full" style={getScoreBarStyle()}></div>
        </div>
        
        <p className="mt-2 text-sm font-medium">Current Progress: {score * 10}%</p>
      </div>
    </div>
  );
}