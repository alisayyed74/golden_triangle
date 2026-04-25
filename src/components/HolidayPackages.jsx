import React from "react";

const packages = [
  {
    title: "Beach Escape Package",
    duration: "5 Days / 4 Nights",
    location: "Tropical Beach Destination",
    price: "$799",
  },
  {
    title: "Mountain Adventure",
    duration: "6 Days / 5 Nights",
    location: "Scenic Mountain Region",
    price: "$899",
  },
  {
    title: "City Explorer",
    duration: "4 Days / 3 Nights",
    location: "Famous City Destination",
    price: "$699",
  },
];

function HolidayPackages() {
  return (
    <div className="bg-black text-white">

      {/* HERO SECTION */}

      <section className="text-center py-20 bg-gradient-to-r from-black to-gray-900">
        <h1 className="text-5xl font-bold text-yellow-400 mb-6">
          Explore Amazing Holiday Packages
        </h1>

        <p className="max-w-2xl mx-auto text-gray-300 mb-8">
          Discover hand-picked travel experiences designed for unforgettable
          memories. From relaxing beach escapes to thrilling adventures —
          we have the perfect trip for you.
        </p>

        <div className="flex justify-center gap-4">
          <button className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400">
            View Packages
          </button>

          <button className="border border-yellow-500 px-6 py-3 rounded-lg hover:bg-yellow-500 hover:text-black">
            Contact Us
          </button>
        </div>
      </section>


      {/* POPULAR PACKAGES */}

      <section className="py-20 px-10">
        <h2 className="text-4xl text-center font-bold text-yellow-400 mb-12">
          Popular Holiday Packages
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {packages.map((pkg, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-xl p-6 border border-gray-700 hover:border-yellow-400 transition"
            >
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">
                {pkg.title}
              </h3>

              <p className="text-gray-300 mb-2">
                Duration: {pkg.duration}
              </p>

              <p className="text-gray-300 mb-4">
                Location: {pkg.location}
              </p>

              <ul className="text-gray-400 mb-6 list-disc ml-5">
                <li>Luxury hotel stay</li>
                <li>Daily breakfast</li>
                <li>Airport transfers</li>
                <li>Guided tour</li>
              </ul>

              <p className="text-yellow-400 text-xl font-semibold mb-4">
                Starting From: {pkg.price}
              </p>

              <button className="bg-yellow-500 text-black px-5 py-2 rounded hover:bg-yellow-400">
                View Details
              </button>
            </div>
          ))}

        </div>
      </section>


      {/* WHY BOOK WITH US */}

      <section className="py-20 bg-gray-900 text-center">
        <h2 className="text-4xl font-bold text-yellow-400 mb-10">
          Why Book With Us
        </h2>

        <div className="grid md:grid-cols-4 gap-8 px-10">

          <div>
            ⭐
            <p className="mt-2">Best Price Guarantee</p>
          </div>

          <div>
            ⭐
            <p className="mt-2">Handpicked Hotels</p>
          </div>

          <div>
            ⭐
            <p className="mt-2">24/7 Customer Support</p>
          </div>

          <div>
            ⭐
            <p className="mt-2">Easy Booking</p>
          </div>

        </div>
      </section>


      {/* CUSTOM PACKAGE */}

      <section className="py-20 text-center px-10">
        <h2 className="text-4xl font-bold text-yellow-400 mb-6">
          Create Your Own Holiday Package
        </h2>

        <p className="max-w-xl mx-auto text-gray-300 mb-8">
          Not finding the perfect package? Let us design a customized holiday
          based on your preferences, travel dates, and budget.
        </p>

        <button className="bg-yellow-500 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400">
          Plan My Trip
        </button>
      </section>


      {/* TESTIMONIALS */}

      <section className="py-20 bg-gray-900 text-center">

        <h2 className="text-4xl font-bold text-yellow-400 mb-10">
          What Our Travelers Say
        </h2>

        <div className="grid md:grid-cols-2 gap-10 px-10">

          <div className="bg-black p-6 rounded-lg border border-gray-700">
            <p className="text-gray-300">
              “Our trip was perfectly organized. Every detail was taken care of!”
            </p>
            <p className="mt-4 text-yellow-400">— Sarah M.</p>
          </div>

          <div className="bg-black p-6 rounded-lg border border-gray-700">
            <p className="text-gray-300">
              “Amazing experience and great customer service.”
            </p>
            <p className="mt-4 text-yellow-400">— James L.</p>
          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="py-20 text-center">

        <h2 className="text-4xl font-bold text-yellow-400 mb-6">
          Ready for Your Next Adventure? 🌍
        </h2>

        <p className="text-gray-300 mb-8">
          Browse our holiday packages and start planning your dream vacation today.
        </p>

        <button className="bg-yellow-500 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400">
          Book Your Holiday
        </button>

      </section>

    </div>
  );
}

export default HolidayPackages;