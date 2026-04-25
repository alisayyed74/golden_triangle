import React from "react";

const cabs = [
  {
    name: "Economy Cab",
    seats: "4 Seater",
    price: "₹12/km",
  },
  {
    name: "Sedan",
    seats: "4 Seater",
    price: "₹15/km",
  },
  {
    name: "SUV",
    seats: "6 Seater",
    price: "₹20/km",
  },
  {
    name: "Luxury Car",
    seats: "4 Seater",
    price: "₹30/km",
  },
];

function Cabs() {
  return (
    <div className="bg-black text-white">

      {/* HERO SECTION */}

      <section className="py-20 text-center bg-gradient-to-r from-black to-gray-900">
        <h1 className="text-5xl font-bold text-yellow-400 mb-6">
          Book Comfortable Cabs
        </h1>

        <p className="text-gray-300 max-w-2xl mx-auto">
          Travel safely and comfortably with our reliable cab services.
          Choose from economy to luxury cars for your perfect journey.
        </p>
      </section>

      {/* CAB BOOKING FORM */}

      <section className="py-16 px-10">

        <h2 className="text-4xl text-center text-yellow-400 font-bold mb-10">
          Book Your Cab
        </h2>

        <div className="max-w-4xl mx-auto bg-gray-900 p-8 rounded-xl border border-gray-700">

          <div className="grid md:grid-cols-2 gap-6">

            <input
              type="text"
              placeholder="Pickup Location"
              className="p-3 rounded bg-black border border-gray-700"
            />

            <input
              type="text"
              placeholder="Drop Location"
              className="p-3 rounded bg-black border border-gray-700"
            />

            <input
              type="date"
              className="p-3 rounded bg-black border border-gray-700"
            />

            <input
              type="time"
              className="p-3 rounded bg-black border border-gray-700"
            />

          </div>

          <div className="text-center mt-6">
            <button className="bg-yellow-500 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400">
              Search Cabs
            </button>
          </div>

        </div>

      </section>

      {/* CAB TYPES */}

      <section className="py-20 px-10">

        <h2 className="text-4xl text-center text-yellow-400 font-bold mb-12">
          Our Cab Options
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          {cabs.map((cab, index) => (
            <div
              key={index}
              className="bg-gray-900 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition text-center"
            >
              <h3 className="text-2xl font-bold text-yellow-400 mb-3">
                {cab.name}
              </h3>

              <p className="text-gray-300 mb-2">{cab.seats}</p>

              <p className="text-yellow-400 text-xl mb-4">{cab.price}</p>

              <button className="bg-yellow-500 text-black px-5 py-2 rounded hover:bg-yellow-400">
                Book Now
              </button>
            </div>
          ))}

        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="py-20 bg-gray-900 text-center">

        <h2 className="text-4xl text-yellow-400 font-bold mb-10">
          Why Choose Our Cabs
        </h2>

        <div className="grid md:grid-cols-4 gap-8 px-10">

          <div>
            🚗
            <p className="mt-2">Well Maintained Cars</p>
          </div>

          <div>
            👨‍✈️
            <p className="mt-2">Professional Drivers</p>
          </div>

          <div>
            ⏱
            <p className="mt-2">On-Time Pickup</p>
          </div>

          <div>
            💰
            <p className="mt-2">Affordable Prices</p>
          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-20 text-center">

        <h2 className="text-4xl text-yellow-400 font-bold mb-6">
          Need a Ride Right Now? 🚖
        </h2>

        <p className="text-gray-300 mb-8">
          Book your cab in minutes and enjoy a smooth journey.
        </p>

        <button className="bg-yellow-500 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400">
          Book Your Cab
        </button>

      </section>

    </div>
  );
}

export default Cabs;