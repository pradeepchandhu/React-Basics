import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Counter() {
  const [count, setCount] = useState(0);
  const navigate = useNavigate();

  // ✅ handle navigate
  const handleNavigate = () => {
    navigate("/services");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Counter</h2>

      <h3>{count}</h3>

      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>

      <br /><br />

      {/* ✅ Navigate to Services */}
      <button onClick={handleNavigate}>
        Go to Services
      </button>
    </div>
  );
}