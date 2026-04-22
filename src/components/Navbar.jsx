import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const isMoviesPage = location.pathname === "/movies";

  return (
    <div
      style={{
        background: "rgba(0,0,0,0.8)", // 🔥 dark glass
        backdropFilter: "blur(10px)",
        padding: "15px 25px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      {/* 🎬 TITLE */}
      <h1
        style={{
          fontSize: "22px",
          fontWeight: "bold",
          color: "orange", // 🔶 highlight
        }}
      >
        🎬 Movie Review
      </h1>

      {/* 🏠 HOME */}
      <Link
        to="/"
        style={{
          color: "#ddd",
          textDecoration: "none",
          fontWeight: "500",
          transition: "0.3s",
        }}
        onMouseOver={(e) => (e.target.style.color = "orange")}
        onMouseOut={(e) => (e.target.style.color = "#ddd")}
      >
        Home
      </Link>
    </div>
  );
}

export default Navbar;
