"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";

export default function CounterPage() {
  const [count, setCount] = useState(0);

  const increaseCount = () => {
    setCount(count + 1);
  };

  const decreaseCount = () => {
    setCount(count - 1);
  };

  const resetCount = () => {
    setCount(0);
  };

  return (
    <div style={{ padding: "20px" }}>
      <Navbar />

      <h1 style={{ fontSize: "30px" }}>Counter</h1>
      <p>Current Count: {count}</p>

      <button onClick={increaseCount} style={{
        padding: "3px",
        marginRight: "10px",
        marginTop: "10px",
        border: "1px solid white",
        backgroundColor: "#9C65B8",
        borderRadius: "3px" }}>Increase</button>

      <button onClick={decreaseCount} style={{ 
        padding: "3px",
        marginRight: "10px",
        marginTop: "10px",
        border: "1px solid white",
        backgroundColor: "#9C65B8",
        borderRadius: "3px" }}>Decrease</button>

      <button onClick={resetCount} style={{
        padding: "3px",
        marginRight: "10px",
        marginTop: "10px",
        border: "1px solid white",
        borderRadius: "3px",
        backgroundColor: "#6581B8"
      }}>Reset</button>
    </div>
  );
}