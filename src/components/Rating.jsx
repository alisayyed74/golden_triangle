import React, { useState } from "react";

function Rating({ place }) {
  const [rating, setRating] = useState(() => {
    const saved = localStorage.getItem(`rating-${place}`);
    return saved ? Number(saved) : 0;
  });

  const handleClick = (value) => {
    setRating(value);
    localStorage.setItem(`rating-${place}`, value);
  };

  return (
    <div className="flex gap-2 mt-4">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => handleClick(star)}
          className={`cursor-pointer text-2xl ${
            star <= rating ? "text-yellow-400" : "text-gray-500"
          }`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default Rating;