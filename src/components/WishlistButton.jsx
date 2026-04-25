import { useState } from "react";

function WishlistButton({ place }) {
  // Lazy initialization from localStorage
  const [isWishlisted, setIsWishlisted] = useState(() => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    return wishlist.includes(place);
  });

  const toggleWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    let updated;
    if (wishlist.includes(place)) {
      updated = wishlist.filter((p) => p !== place);
      setIsWishlisted(false);
    } else {
      updated = [...wishlist, place];
      setIsWishlisted(true);
    }
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  return (
    <button
      onClick={toggleWishlist}
      className={`text-3xl transition-transform ${
        isWishlisted ? "text-red-500 scale-110" : "text-white"
      }`}
    >
      ❤️
    </button>
  );
}

export default WishlistButton;