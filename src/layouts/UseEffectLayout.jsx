import { Link, Outlet } from "react-router-dom";

export default function UseEffectLayout() {
  return (
    <>
    <div>
      <h2>useEffect Section</h2>

      <nav style={{ display: "flex", gap: "10px" }}>
        <Link to="one">One</Link>
        <Link to="two">Two</Link>
        <Link to="three">Three</Link>
      </nav>

      <hr />

      <Outlet />
    </div>
    </>
    
  );
}