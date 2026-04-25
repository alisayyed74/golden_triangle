import { useState } from "react";

function MyBookings() {
  const [bookings, setBookings] = useState(() =>
    JSON.parse(localStorage.getItem("bookings")) || []
  );

  const cancelBooking = (index) => {
    const updated = bookings.filter((_, i) => i !== index);
    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));
  };

  return (
    <div
      className="min-h-screen pt-32 px-6 bg-cover bg-center relative flex flex-col items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=2070&auto=format&fit=crop')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/90"></div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl">
        <h1 className="text-5xl font-bold text-center text-yellow-400 mb-12 drop-shadow-lg">
          My Bookings
        </h1>

        {bookings.length === 0 ? (
          <p className="text-center text-xl text-white">
            No bookings found
          </p>
        ) : (
          bookings.map((booking, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-3xl mb-10 shadow-2xl"
            >
              <h2 className="text-3xl font-bold text-yellow-300 mb-4">
                {booking.destination}
              </h2>

              <div className="space-y-2 text-white text-lg">
                <p><strong>Name:</strong> {booking.name || "N/A"}</p>
                <p><strong>Date:</strong> {booking.date || "N/A"}</p>
                <p><strong>Guests:</strong> {booking.guests || "N/A"}</p>
                <p><strong>Phone:</strong> {booking.phone || "N/A"}</p>
              </div>

              <button
                onClick={() => cancelBooking(index)}
                className="mt-6 bg-red-500 hover:bg-red-600 transition px-6 py-3 rounded-full text-white font-semibold shadow-lg"
              >
                Cancel Booking ❌
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyBookings;