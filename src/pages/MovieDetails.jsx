import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Rating from "../components/Rating";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?i=${id}&apikey=d686130`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  if (!movie) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(to bottom, #000, #1a1a1a)",
          color: "white",
        }}
      >
        <Navbar />
        <p style={{ textAlign: "center", marginTop: "40px" }}>Loading...</p>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
      }}
    >
      <Navbar />

      {/* 🔙 Back Button */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "20px",
        }}
      >
        <Link to="/movies">
          <button
            style={{
              background: "rgba(0,0,0,0.7)",
              color: "white",
              padding: "10px 16px",
              borderRadius: "8px",
              border: "1px solid rgba(255,255,255,0.2)",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.background = "orange")}
            onMouseOut={(e) => (e.target.style.background = "rgba(0,0,0,0.7)")}
          >
            ← Back to Movies
          </button>
        </Link>
      </div>

      {/* 🎬 MAIN CONTENT */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "20px",
          display: "flex",
          flexWrap: "wrap",
          gap: "40px",
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        {/* 🎬 POSTER (WITH PADDING + GLASS) */}
        <div
          style={{
            padding: "15px",
            background: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(10px)",
            borderRadius: "12px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          }}
        >
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450?text=No+Image"
            }
            alt={movie.Title}
            style={{
              width: "100%",
              maxWidth: "280px",
              borderRadius: "10px",
            }}
          />
        </div>

        {/* 📄 DETAILS */}
        <div style={{ maxWidth: "500px" }}>
          <h1
            style={{
              fontSize: "28px",
              marginBottom: "10px",
              color: "orange",
            }}
          >
            {movie.Title}
          </h1>

          <p style={{ color: "#bbb", marginBottom: "15px" }}>
            {movie.Released}
          </p>

          <p>
            <strong>Year:</strong> {movie.Year}
          </p>
          <p>
            <strong>Genre:</strong> {movie.Genre}
          </p>
          <p>
            <strong>Director:</strong> {movie.Director}
          </p>
          <p>
            <strong>Actors:</strong> {movie.Actors}
          </p>

          <p style={{ marginTop: "15px", lineHeight: "1.6" }}>{movie.Plot}</p>

          <p
            style={{
              marginTop: "20px",
              color: "orange",
              fontWeight: "bold",
              fontSize: "18px",
            }}
          >
            ⭐ IMDb Rating: {movie.imdbRating}
          </p>

          {/* ⭐ USER RATING */}
          <div style={{ marginTop: "15px" }}>
            <Rating movieId={movie.imdbID} />
          </div>
        </div>
      </div>

      {/* ⬅️ Previous Button */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          paddingBottom: "30px",
        }}
      >
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "#222",
            color: "white",
            padding: "10px 18px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.background = "orange")}
          onMouseOut={(e) => (e.target.style.background = "#222")}
        >
          ← Previous
        </button>
      </div>
    </div>
  );
}

export default MovieDetails;
