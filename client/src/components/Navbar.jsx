import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        padding: "15px",
        background: "#111",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <h2>StockSocial</h2>

      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/" style={{ color: "white" }}>Home</Link>
        <Link to="/watchlist" style={{ color: "white" }}>Watchlist</Link>
        <Link to="/portfolio" style={{ color: "white" }}>Portfolio</Link>
        <Link to="/chat" style={{ color: "white" }}>Chat</Link>
      </div>
    </nav>
  );
}

export default Navbar;