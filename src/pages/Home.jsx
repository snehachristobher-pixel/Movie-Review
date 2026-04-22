import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* 💎 DARK CARD FOR VISIBILITY */}
      <div className="bg-black/70 p-8 sm:p-10 rounded-2xl shadow-2xl text-center max-w-lg w-full">
        {/* 🔴 TITLE */}
        <h1 style={{ color: "red", fontSize: "40px", fontWeight: "bold" }}>
          🎬 Movie Review
        </h1>

        {/* 🤍 SUBTITLE */}
        <p style={{ color: "white", marginTop: "10px", marginBottom: "20px" }}>
          Discover movies, explore details, and rate your favorites ⭐
        </p>

        {/* 🚀 BUTTON */}
        <Link to="/movies">
          <button
            style={{
              background: "red",
              color: "white",
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Explore Movies 🚀
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
