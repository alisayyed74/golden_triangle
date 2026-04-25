/* eslint-disable no-unused-vars */
import { useState } from "react";

const travelData = {
  agra: {
    distance: "233 km",
    flight: null,
    train: { time: "2-3 hrs", fare: "₹100 - ₹1500" },
    bus: { time: "4-5 hrs", fare: "₹300 - ₹800" },
  },
  mumbai: {
    distance: "1418 km",
    flight: { time: "2.5 hrs", fare: "₹3500 - ₹6500" },
    train: { time: "15-20 hrs", fare: "₹600 - ₹3000" },
    bus: { time: "20-30 hrs", fare: "₹1200 - ₹2500" },
  },
  goa: {
    distance: "1900 km",
    flight: { time: "3 hrs", fare: "₹4000 - ₹8000" },
    train: { time: "24-30 hrs", fare: "₹800 - ₹3500" },
    bus: { time: "30+ hrs", fare: "₹2000 - ₹3500" },
  },
  kerala: {
    distance: "2700 km",
    flight: { time: "3.5 hrs", fare: "₹5000 - ₹9000" },
    train: { time: "40-48 hrs", fare: "₹1000 - ₹4000" },
    bus: null,
  },
  ladakh: {
    distance: "1000 km",
    flight: { time: "1.5 hrs", fare: "₹3000 - ₹7000" },
    train: null,
    bus: null,
  },
  rishikesh: {
    distance: "240 km",
    flight: null,
    train: { time: "4-6 hrs", fare: "₹150 - ₹1000" },
    bus: { time: "6-7 hrs", fare: "₹400 - ₹900" },
  },
  jaipur: {
    distance: "750 km",
    flight: { time: "2-3 hrs", fare: "₹5500 - ₹8600" },
    train: { time: "7-9 hrs", fare: "₹500 - ₹1000" },
    bus: { time: "12-14 hrs", fare: "₹1000 - ₹2500" },
  },
};

function TravelInfo({ destination }) {
  const [date, setDate] = useState("");
  const [seatAvailable, setSeatAvailable] = useState(null);
  const [mode, setMode] = useState(
    travelData[destination]?.flight
      ? "flight"
      : travelData[destination]?.train
      ? "train"
      : "bus"
  );

  const data = travelData[destination];
  if (!data) return null;

  const currentModeData = data[mode];

  const checkSeat = () => {
    if (!date) return alert("Please select a date");
    let probability = mode === "flight" ? 0.7 : mode === "train" ? 0.5 : 0.6;
    const random = Math.random() < probability;
    setSeatAvailable(random);
  };

  const bookTravel = () => {
    if (!date) return alert("Select a date before booking");
    if (!seatAvailable) return alert("No seats available! Try another date or mode");

    const booking = { destination, mode, date, time: currentModeData.time, fare: currentModeData.fare };
    const savedBookings = JSON.parse(localStorage.getItem("myBookings")) || [];
    savedBookings.push(booking);
    localStorage.setItem("myBookings", JSON.stringify(savedBookings));
    alert(`Booking Confirmed ✅\n${mode.toUpperCase()} to ${destination} on ${date}`);
  };

  return (
    <div className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
        Travel from Delhi to {destination.toUpperCase()}
      </h2>

      <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20">
        <p className="text-xl mb-6">
          📍 Distance: <span className="text-yellow-300">{data.distance}</span>
        </p>

        {/* Mode Selection */}
        <div className="flex gap-4 mb-6 flex-wrap">
          {["flight", "train", "bus"].map(
            (m) =>
              data[m] && (
                <button
                  key={m}
                  onClick={() => {
                    setMode(m);
                    setSeatAvailable(null);
                  }}
                  className={`px-6 py-2 rounded-full font-semibold transition min-w-[120px] ${
                    mode === m
                      ? "bg-yellow-400 text-black"
                      : "bg-white/20 text-white hover:bg-white/30"
                  }`}
                >
                  {m === "flight" ? "✈ Flight" : m === "train" ? "🚆 Train" : "🚌 Bus"}
                </button>
              )
          )}
        </div>

        {/* Selected Mode Info */}
        {currentModeData && (
          <div className="mb-6">
            <h3 className="text-2xl font-semibold text-yellow-400">
              {mode === "flight" ? "✈ Flight" : mode === "train" ? "🚆 Train" : "🚌 Bus"}
            </h3>
            <p>Time: {currentModeData.time}</p>
            <p>Fare: {currentModeData.fare}</p>
          </div>
        )}

        {/* Date + Seat Check + Book Button */}
        <div className="mt-8 flex flex-wrap gap-4 items-center justify-start">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-4 py-2 rounded-lg text-black"
          />

          <button
            onClick={checkSeat}
            className="px-6 py-2 bg-yellow-400 text-black font-semibold rounded-full hover:bg-yellow-300 min-w-[140px]"
          >
            Check Seat Availability
          </button>

          <button
            onClick={bookTravel}
            className="px-6 py-2 bg-green-400 text-black font-semibold rounded-full hover:bg-green-300 min-w-[140px]"
          >
            Book Travel
          </button>

          {seatAvailable !== null && (
            <p className="w-full mt-4 text-lg">
              {seatAvailable ? (
                <span className="text-green-400">Seats Available ✅</span>
              ) : (
                <span className="text-red-400">No Seats Available ❌</span>
              )}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default TravelInfo;