import { useState, useEffect, useRef } from "react";

const busData = [
  {
    route: "Delhi → Mumbai",
    buses: [
      { name: "Volvo Multi Axle", type: "AC Sleeper", departure: "06:00 PM", arrival: "09:00 AM", duration: "15h", seats: 18, price: 1800 },
      { name: "Mercedes Benz", type: "AC Seater", departure: "08:00 PM", arrival: "11:00 AM", duration: "15h", seats: 25, price: 1500 },
      { name: "VRL Travels", type: "AC Sleeper", departure: "07:00 PM", arrival: "10:00 AM", duration: "15h", seats: 22, price: 1700 },
      { name: "Orange Travels", type: "Non-AC Sleeper", departure: "05:30 PM", arrival: "08:30 AM", duration: "15h", seats: 30, price: 1200 },
      { name: "SRS Travels", type: "AC Seater", departure: "09:00 PM", arrival: "12:00 PM", duration: "15h", seats: 28, price: 1400 },
    ],
  },

  {
    route: "Delhi → Jaipur",
    buses: [
      { name: "RSRTC Volvo", type: "AC Seater", departure: "07:00 AM", arrival: "12:00 PM", duration: "5h", seats: 32, price: 600 },
      { name: "Pink City Travels", type: "AC Sleeper", departure: "10:00 PM", arrival: "03:00 AM", duration: "5h", seats: 20, price: 850 },
      { name: "Royal Travels", type: "AC Seater", departure: "06:00 PM", arrival: "11:00 PM", duration: "5h", seats: 30, price: 650 },
      { name: "City Express", type: "Non-AC Seater", departure: "02:00 PM", arrival: "07:00 PM", duration: "5h", seats: 40, price: 500 },
      { name: "Metro Bus", type: "Sleeper", departure: "11:00 PM", arrival: "04:00 AM", duration: "5h", seats: 18, price: 900 },
    ],
  },

  {
    route: "Delhi → Agra",
    buses: [
      { name: "Taj Express Bus", type: "AC Seater", departure: "08:00 AM", arrival: "12:00 PM", duration: "4h", seats: 35, price: 450 },
      { name: "Yamuna Travels", type: "Non-AC Seater", departure: "01:00 PM", arrival: "05:00 PM", duration: "4h", seats: 40, price: 350 },
      { name: "Gatimaan Coach", type: "AC Sleeper", departure: "09:00 PM", arrival: "01:00 AM", duration: "4h", seats: 20, price: 700 },
      { name: "City Link", type: "AC Seater", departure: "05:00 PM", arrival: "09:00 PM", duration: "4h", seats: 30, price: 480 },
      { name: "Heritage Bus", type: "Non-AC Seater", departure: "11:00 AM", arrival: "03:00 PM", duration: "4h", seats: 42, price: 300 },
    ],
  },

  {
    route: "Delhi → Rishikesh",
    buses: [
      { name: "Himalayan Travels", type: "AC Sleeper", departure: "09:00 PM", arrival: "04:00 AM", duration: "7h", seats: 22, price: 1100 },
      { name: "Ganga Express", type: "AC Seater", departure: "06:00 AM", arrival: "01:00 PM", duration: "7h", seats: 30, price: 800 },
      { name: "Yoga Bus", type: "Non-AC Seater", departure: "02:00 PM", arrival: "09:00 PM", duration: "7h", seats: 38, price: 650 },
      { name: "Shiv Travels", type: "Sleeper", departure: "10:00 PM", arrival: "05:00 AM", duration: "7h", seats: 20, price: 1200 },
      { name: "River View Coach", type: "AC Seater", departure: "04:00 PM", arrival: "11:00 PM", duration: "7h", seats: 28, price: 850 },
    ],
  },

  {
    route: "Delhi → Ladakh",
    buses: [
      { name: "Mountain Rider", type: "Sleeper", departure: "05:00 PM", arrival: "02:00 PM", duration: "21h", seats: 15, price: 2500 },
      { name: "Leh Express Coach", type: "AC Sleeper", departure: "06:00 PM", arrival: "03:00 PM", duration: "21h", seats: 18, price: 2800 },
      { name: "Himalaya Roadways", type: "Non-AC Sleeper", departure: "04:00 PM", arrival: "01:00 PM", duration: "21h", seats: 20, price: 2000 },
      { name: "Snowline Travels", type: "AC Seater", departure: "07:00 PM", arrival: "04:00 PM", duration: "21h", seats: 25, price: 2300 },
      { name: "Adventure Bus", type: "Sleeper", departure: "03:00 PM", arrival: "12:00 PM", duration: "21h", seats: 16, price: 2600 },
    ],
  },
];

function Bus() {
  const [selectedRoute, setSelectedRoute] = useState(busData[0]);
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, [selectedRoute]);

  return (
    <div
      className="min-h-screen text-white bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/bushero.jpg')" }}
    >
      {/* Overlay */}
      <div className="min-h-screen bg-black/70">

        {/* Hero */}
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Luxury Bus Travel
          </h1>

          <p className="text-gray-300 mt-4 text-lg">
            Comfortable journeys across beautiful destinations
          </p>

          <div className="w-full max-w-md mt-10">
            <select
              value={selectedRoute.route}
              onChange={(e) =>
                setSelectedRoute(
                  busData.find((route) => route.route === e.target.value)
                )
              }
              className="w-full p-4 rounded-2xl bg-white text-black shadow-xl font-semibold outline-none"
            >
              {busData.map((route, index) => (
                <option key={index} value={route.route}>
                  {route.route}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* Bus Cards */}
        <section className="py-20 px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {selectedRoute.buses.map((bus, index) => (
              <div
                key={index}
                ref={(el) => (cardsRef.current[index] = el)}
                className="fade-in-card bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 transform transition duration-500 hover:-translate-y-3 hover:shadow-yellow-400/40"
              >
                <h2 className="text-xl font-bold">{bus.name}</h2>
                <p className="text-gray-300 mt-1">{bus.type}</p>

                <div className="mt-4">
                  <p>{bus.departure} → {bus.arrival}</p>
                  <p className="text-sm text-gray-400">
                    Duration: {bus.duration}
                  </p>
                </div>

                <div className="mt-4 text-green-400">
                  Seats Available: {bus.seats}
                </div>

                <div className="mt-6 flex justify-between items-center">
                  <p className="text-2xl font-bold text-yellow-400">
                    ₹{bus.price}
                  </p>

                  <button className="bg-yellow-400 text-black px-5 py-2 rounded-full font-semibold hover:bg-yellow-300 transition">
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

export default Bus;