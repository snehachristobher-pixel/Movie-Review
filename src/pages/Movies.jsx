import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("Avengers");
  const [page, setPage] = useState(1);

  const [year, setYear] = useState("");
  const [type, setType] = useState("");

  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?s=${search}&page=${page}&apikey=d686130`)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.Search || []);
        setTotalResults(Number(data.totalResults) || 0);
      });
  }, [search, page]);

  const filteredMovies = movies.filter((movie) => {
    return (
      (year === "" || movie.Year.includes(year)) &&
      (type === "" || movie.Type === type)
    );
  });

  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Navbar />

      {/* MAIN WRAPPER */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "20px",
        }}
      >
        {/* 🔍 SEARCH */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "25px",
          }}
        >
          <div style={{ width: "100%", maxWidth: "400px" }}>
            <SearchBar setSearch={setSearch} />
          </div>
        </div>

        {/* 🎯 FILTERS (GLASS STYLE) */}
        <div
          style={{
            background: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(10px)",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "30px",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "white",
          }}
        >
          <h3 style={{ marginBottom: "15px", fontSize: "18px" }}>🎯 Filters</h3>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <input
              placeholder="Movie Name..."
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              style={{
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #444",
                background: "#111",
                color: "white",
              }}
            />

            <input
              placeholder="Year"
              value={year}
              onChange={(e) => {
                setYear(e.target.value);
                setPage(1);
              }}
              style={{
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #444",
                background: "#111",
                color: "white",
              }}
            />

            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value);
                setPage(1);
              }}
              style={{
                padding: "10px",
                borderRadius: "8px",
                background: "#111",
                color: "white",
                border: "1px solid #444",
              }}
            >
              <option value="">All</option>
              <option value="movie">Movie</option>
              <option value="series">Series</option>
            </select>

            <button
              onClick={() => {
                setYear("");
                setType("");
                setPage(1);
              }}
              style={{
                background: "#ff4d4d",
                color: "white",
                padding: "10px 14px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Clear
            </button>
          </div>
        </div>

        {/* 🎬 MOVIE GRID */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "25px",
          }}
        >
          {filteredMovies.length === 0 ? (
            <p style={{ color: "white" }}>No movies found...</p>
          ) : (
            filteredMovies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))
          )}
        </div>

        {/* ⭐ PAGINATION */}
        <div style={{ marginTop: "40px", textAlign: "center", color: "white" }}>
          <p style={{ marginBottom: "15px" }}>
            Page: {page} / {totalPages || 1}
          </p>

          <div
            style={{ display: "flex", justifyContent: "center", gap: "15px" }}
          >
            {/* BACK */}
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              style={{
                padding: "8px 14px",
                borderRadius: "6px",
                border: "none",
                background: "#333",
                color: "white",
                cursor: "pointer",
              }}
            >
              Back
            </button>

            {/* NEXT OR END */}
            {page >= totalPages ? (
              <div>
                <p style={{ color: "orange", fontWeight: "bold" }}>
                  🚫 No more movies
                </p>

                <button
                  onClick={() => (window.location.href = "/")}
                  style={{
                    marginTop: "10px",
                    background: "orange",
                    color: "black",
                    padding: "8px 14px",
                    borderRadius: "6px",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Go Home
                </button>
              </div>
            ) : (
              <button
                onClick={() => setPage(page + 1)}
                style={{
                  padding: "8px 14px",
                  borderRadius: "6px",
                  border: "none",
                  background: "#007bff",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Next
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Movies;
