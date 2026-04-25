import { useState } from "react";
import { Plane } from "lucide-react";

const flightsData = [
  {
    route: "Mumbai",
    flights: [
      {
        airline: "IndiGo",
        logo: "/indigo.png",
        from: "Delhi",
        to: "Mumbai",
        departure: "06:00 AM",
        arrival: "08:10 AM",
        duration: "2h 10m",
        price: 4599,
      },
      {
        airline: "Air India",
        logo: "/airindia.png",
        from: "Delhi",
        to: "Mumbai",
        departure: "09:30 AM",
        arrival: "11:45 AM",
        duration: "2h 15m",
        price: 5299,
      },
    ],
  },
  {
    route: "Kochi",
    flights: [
      {
        airline: "IndiGo",
        logo: "/indigo.png",
        from: "Delhi",
        to: "Kochi",
        departure: "05:45 AM",
        arrival: "09:10 AM",
        duration: "3h 25m",
        price: 6899,
      },
      {
        airline: "Air India",
        logo: "/airindia.png",
        from: "Delhi",
        to: "Kochi",
        departure: "10:30 AM",
        arrival: "02:05 PM",
        duration: "3h 35m",
        price: 7499,
      },
    ],
  },
  {
    route: "Jaipur",
    flights: [
      {
        airline: "IndiGo",
        logo: "/indigo.png",
        from: "Delhi",
        to: "Jaipur",
        departure: "11:00 AM",
        arrival: "12:00 PM",
        duration: "1h 00m",
        price: 2899,
      },
    ],
  },
  {
    route: "Leh",
    flights: [
      {
        airline: "Vistara",
        logo: "/vistara.png",
        from: "Delhi",
        to: "Leh",
        departure: "05:30 AM",
        arrival: "07:00 AM",
        duration: "1h 30m",
        price: 8999,
      },
    ],
  },
];

function Flights() {
  const [selectedRoute, setSelectedRoute] = useState(flightsData[0]);

  return (
  <div className="relative min-h-screen">

    {/* Background */}
    <div className="fixed inset-0">
      <img
        src="/flightbg.jpg"
        alt="bg"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/30"></div>
    </div>

    {/* Clouds */}
    <div className="fixed inset-0 pointer-events-none">
      <img
        src="/clouds.png"
        alt="clouds"
        className="absolute w-[180%] opacity-40 animate-cloudMove"
      />
    </div>

    {/* Content */}
    <div className="relative z-10 px-6 pt-40">

      <div className="text-center mb-16">
        <h1 className="text-6xl font-bold text-white drop-shadow-2xl">
          Fly Beyond
        </h1>
        <p className="text-gray-200 mt-4 text-lg">
          Experience luxury travel with seamless booking
        </p>
      </div>

      {/* Dropdown */}
      <div className="max-w-md mx-auto mb-12">
        <select
          value={selectedRoute.route}
          onChange={(e) =>
            setSelectedRoute(
              flightsData.find(route => route.route === e.target.value)
            )
          }
          className="w-full p-4 rounded-2xl bg-white shadow-xl font-semibold outline-none"
        >
          {flightsData.map((route, index) => (
            <option key={index} value={route.route}>
              Delhi → {route.route}
            </option>
          ))}
        </select>
      </div>

      {/* Cards */}
      <div className="space-y-10 max-w-5xl mx-auto pb-20">
        {selectedRoute.flights.map((flight, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 flex flex-col md:flex-row justify-between items-center gap-6"
          >
            <div className="flex items-center gap-4 text-white">
              <img
                src={flight.logo}
                alt={flight.airline}
                className="w-16 h-16 object-contain"
              />
              <div>
                <h2 className="font-semibold text-lg">
                  {flight.airline}
                </h2>
                <p className="text-sm opacity-80">
                  {flight.from} → {flight.to}
                </p>
              </div>
            </div>

            <div className="text-center text-white">
              <p className="font-bold text-xl">{flight.departure}</p>
              <p className="text-sm opacity-80">{flight.duration}</p>
              <p className="font-bold text-xl">{flight.arrival}</p>
            </div>

            <div className="text-right text-white">
              <p className="text-3xl font-bold text-yellow-400">
                ₹{flight.price}
              </p>
              <button className="mt-3 bg-yellow-400 text-black px-6 py-2 rounded-full font-semibold hover:bg-yellow-300 transition shadow-lg">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>

  </div>
);
}

export default Flights;