// src/layouts/ConditionLayout.jsx
import { Link, Outlet } from "react-router-dom";

export default function CondtionLayout() {
  return (
    <>
     <div style={{ padding: "20px" }}>
      <h2>Conditional Rendering</h2>

      <nav style={{ display: "flex", gap: "15px" }}>
        
        <Link to="ifelse">If Else</Link>
        <Link to="ternary">Ternary</Link>
        <Link to="shortcircuit">Short Circuit</Link>
        <Link to="elementtext">Element Text</Link>
      </nav>

      <hr />

      <Outlet />
    </div>
    </>
   
  );
}