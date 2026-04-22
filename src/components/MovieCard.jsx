import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.imdbID}`}>
      <div className="w-full max-w-[180px] sm:max-w-[200px] mx-auto bg-white/80 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition duration-300 overflow-hidden">
        
        {/* 🎬 Poster */}
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x450?text=No+Image"
          }
          alt={movie.Title}
          className="w-full h-48 sm:h-56 object-cover"
        />

        {/* 📄 Content */}
        <div className="p-3 text-center">
          
          {/* 🎞 Title */}
          <h2 className="text-sm sm:text-base font-semibold text-gray-800 break-words line-clamp-2">
            {movie.Title}
          </h2>

          {/* 📅 Year */}
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            {movie.Year}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;