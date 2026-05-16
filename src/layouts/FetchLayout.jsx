import React from "react";
import { Link, Outlet } from "react-router-dom";

export default function FetchLayout() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Fetch Layout</h2>

      <nav style={{ display: "flex", gap: "10px" }}>
        <Link to="api">Fetch API</Link>
        <Link to="server">Fetch Server</Link>
        <Link to="adduser">Add User</Link>
      </nav>

      <hr />

      {/* ✅ VERY IMPORTANT */}
      <Outlet />
    </div>
  );
}