import { useState } from "react";

function SearchBar({ setSearch }) {
  const [input, setInput] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(input);
  };

  return (
    <form
      onSubmit={handleSearch}
      style={{
        display: "flex",
        gap: "10px",
        width: "100%",
        justifyContent: "center",
        flexWrap: "wrap",
      }}
    >
      {/* 🔍 INPUT */}
      <input
        type="text"
        placeholder="Search movies..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          padding: "12px",
          borderRadius: "10px",
          border: "1px solid rgba(255,255,255,0.2)",
          background: "rgba(0,0,0,0.6)", // 🔥 same glass style
          color: "white",
          outline: "none",
          width: "100%",
          maxWidth: "300px",
          backdropFilter: "blur(10px)",
        }}
      />

      {/* 🔎 BUTTON */}
      <button
        type="submit"
        style={{
          padding: "12px 18px",
          borderRadius: "10px",
          border: "none",
          background: "orange",
          color: "black",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "0.3s",
        }}
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
