import { useEffect, useState } from "react";

function Rating({ movieId }) {
  const [rating, setRating] = useState(0);

  // 🔹 Load saved rating
  useEffect(() => {
    const saved = localStorage.getItem(`rating-${movieId}`);
    if (saved) {
      setRating(Number(saved));
    }
  }, [movieId]);

  // 🔹 Save rating
  const handleRating = (star) => {
    setRating(star);
    localStorage.setItem(`rating-${movieId}`, star);
  };

  return (
    <div className="mt-4">
      <p className="font-semibold mb-2">Your Rating:</p>

      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            onClick={() => handleRating(star)}
            style={{
              cursor: "pointer",
              fontSize: "24px",
              color: star <= rating ? "gold" : "gray",
            }}
          >
            ★
          </span>
        ))}
      </div>

      {rating > 0 && (
        <p className="text-green-500 font-semibold mt-2">
          You rated this movie {rating} out of 5 stars.
        </p>
      )}
    </div>
  );
}

export default Rating;
