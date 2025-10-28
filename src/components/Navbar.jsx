import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        background: "#222",
        color: "#fff",
        padding: "10px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h1>🎬 Movie Tracker</h1>
      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
          Watchlist
        </Link>
        <Link to="/watched" style={{ color: "#fff", textDecoration: "none" }}>
          Watched
        </Link>
        <Link to="/add" style={{ color: "#fff", textDecoration: "none" }}>
          + Add
        </Link>
      </div>
    </nav>
  );
}


