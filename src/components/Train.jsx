import { useState, useEffect } from "react";

const trainsData = [
  {
    route: "Delhi → Mumbai",
    trains: [
      {
        number: "12952",
        name: "Mumbai Rajdhani",
        departure: "04:25 PM",
        arrival: "08:15 AM",
        duration: "15h 50m",
        availability: "AVAILABLE 32",
        classes: { SL: 750, "3AC": 1850, "2AC": 2650, "1AC": 4200 },
      },
      {
        number: "12926",
        name: "Paschim Express",
        departure: "05:00 PM",
        arrival: "10:30 AM",
        duration: "17h 30m",
        availability: "AVAILABLE 21",
        classes: { SL: 680, "3AC": 1750, "2AC": 2400, "1AC": 3900 },
      },
      {
        number: "22222",
        name: "CSMT Duronto",
        departure: "11:00 PM",
        arrival: "02:45 PM",
        duration: "15h 45m",
        availability: "AVAILABLE 18",
        classes: { SL: 700, "3AC": 1800, "2AC": 2550, "1AC": 4100 },
      },
      {
        number: "12138",
        name: "Punjab Mail",
        departure: "07:15 AM",
        arrival: "12:10 AM",
        duration: "16h 55m",
        availability: "AVAILABLE 27",
        classes: { SL: 650, "3AC": 1650, "2AC": 2350, "1AC": 3600 },
      },
      {
        number: "19020",
        name: "Dehradun Express",
        departure: "09:40 PM",
        arrival: "03:20 PM",
        duration: "17h 40m",
        availability: "AVAILABLE 40",
        classes: { SL: 720, "3AC": 1780, "2AC": 2500, "1AC": 3950 },
      },
    ],
  },

  {
    route: "Delhi → Jaipur",
    trains: [
      {
        number: "12015",
        name: "Ajmer Shatabdi",
        departure: "06:05 AM",
        arrival: "10:40 AM",
        duration: "4h 35m",
        availability: "AVAILABLE 45",
        classes: { SL: 350, "3AC": 950, "2AC": 1450, "1AC": 2200 },
      },
      {
        number: "12986",
        name: "Double Decker",
        departure: "05:35 PM",
        arrival: "10:15 PM",
        duration: "4h 40m",
        availability: "AVAILABLE 22",
        classes: { SL: 320, "3AC": 900, "2AC": 1350, "1AC": 2100 },
      },
      {
        number: "19701",
        name: "Aravali Express",
        departure: "08:00 PM",
        arrival: "12:45 AM",
        duration: "4h 45m",
        availability: "AVAILABLE 38",
        classes: { SL: 300, "3AC": 850, "2AC": 1200, "1AC": 1950 },
      },
      {
        number: "14021",
        name: "Jaipur Express",
        departure: "02:30 PM",
        arrival: "07:10 PM",
        duration: "4h 40m",
        availability: "AVAILABLE 19",
        classes: { SL: 340, "3AC": 910, "2AC": 1400, "1AC": 2150 },
      },
      {
        number: "22463",
        name: "Superfast Jaipur",
        departure: "11:10 AM",
        arrival: "03:45 PM",
        duration: "4h 35m",
        availability: "AVAILABLE 29",
        classes: { SL: 360, "3AC": 980, "2AC": 1500, "1AC": 2250 },
      },
    ],
  },

  {
    route: "Delhi → Kolkata",
    trains: [
      {
        number: "12302",
        name: "Howrah Rajdhani",
        departure: "04:55 PM",
        arrival: "10:00 AM",
        duration: "17h 05m",
        availability: "AVAILABLE 33",
        classes: { SL: 850, "3AC": 2100, "2AC": 3100, "1AC": 4800 },
      },
      {
        number: "12314",
        name: "Sealdah Rajdhani",
        departure: "05:10 PM",
        arrival: "09:50 AM",
        duration: "16h 40m",
        availability: "AVAILABLE 24",
        classes: { SL: 820, "3AC": 2050, "2AC": 2950, "1AC": 4600 },
      },
      {
        number: "12260",
        name: "Duronto Kolkata",
        departure: "10:30 PM",
        arrival: "02:15 PM",
        duration: "15h 45m",
        availability: "AVAILABLE 18",
        classes: { SL: 800, "3AC": 1980, "2AC": 2900, "1AC": 4500 },
      },
      {
        number: "13120",
        name: "Upper India Express",
        departure: "02:15 PM",
        arrival: "08:30 AM",
        duration: "18h 15m",
        availability: "AVAILABLE 41",
        classes: { SL: 780, "3AC": 1900, "2AC": 2800, "1AC": 4300 },
      },
      {
        number: "12304",
        name: "Poorva Express",
        departure: "08:00 PM",
        arrival: "01:30 PM",
        duration: "17h 30m",
        availability: "AVAILABLE 27",
        classes: { SL: 830, "3AC": 2000, "2AC": 3000, "1AC": 4700 },
      },
    ],
  },

  {
    route: "Delhi → Varanasi",
    trains: [
      {
        number: "12368",
        name: "Vikramshila Express",
        departure: "02:00 PM",
        arrival: "04:30 AM",
        duration: "14h 30m",
        availability: "AVAILABLE 30",
        classes: { SL: 550, "3AC": 1400, "2AC": 2000, "1AC": 3200 },
      },
      {
        number: "14258",
        name: "Kashi Vishwanath",
        departure: "01:00 PM",
        arrival: "03:45 AM",
        duration: "14h 45m",
        availability: "AVAILABLE 25",
        classes: { SL: 520, "3AC": 1350, "2AC": 1950, "1AC": 3100 },
      },
      {
        number: "12582",
        name: "Banaras Express",
        departure: "07:00 PM",
        arrival: "08:15 AM",
        duration: "13h 15m",
        availability: "AVAILABLE 37",
        classes: { SL: 580, "3AC": 1450, "2AC": 2100, "1AC": 3300 },
      },
      {
        number: "22418",
        name: "Mahaman Express",
        departure: "06:00 AM",
        arrival: "06:30 PM",
        duration: "12h 30m",
        availability: "AVAILABLE 22",
        classes: { SL: 600, "3AC": 1500, "2AC": 2200, "1AC": 3500 },
      },
      {
        number: "15160",
        name: "Sarnath Express",
        departure: "09:15 PM",
        arrival: "11:00 AM",
        duration: "13h 45m",
        availability: "AVAILABLE 44",
        classes: { SL: 540, "3AC": 1380, "2AC": 2050, "1AC": 3150 },
      },
    ],
  },

  {
    route: "Delhi → Ahmedabad",
    trains: [
      {
        number: "12958",
        name: "Swarna Jayanti",
        departure: "08:40 PM",
        arrival: "09:30 AM",
        duration: "12h 50m",
        availability: "AVAILABLE 28",
        classes: { SL: 620, "3AC": 1600, "2AC": 2300, "1AC": 3700 },
      },
      {
        number: "12916",
        name: "Ashram Express",
        departure: "03:20 PM",
        arrival: "05:00 AM",
        duration: "13h 40m",
        availability: "AVAILABLE 19",
        classes: { SL: 600, "3AC": 1550, "2AC": 2250, "1AC": 3600 },
      },
      {
        number: "22452",
        name: "Ahmedabad SF",
        departure: "10:30 PM",
        arrival: "12:15 PM",
        duration: "13h 45m",
        availability: "AVAILABLE 35",
        classes: { SL: 640, "3AC": 1650, "2AC": 2400, "1AC": 3800 },
      },
      {
        number: "19032",
        name: "Yog Express",
        departure: "01:15 PM",
        arrival: "03:00 AM",
        duration: "13h 45m",
        availability: "AVAILABLE 42",
        classes: { SL: 590, "3AC": 1500, "2AC": 2150, "1AC": 3400 },
      },
      {
        number: "12216",
        name: "Garib Rath",
        departure: "07:00 PM",
        arrival: "07:30 AM",
        duration: "12h 30m",
        availability: "AVAILABLE 26",
        classes: { SL: 610, "3AC": 1580, "2AC": 2350, "1AC": 3750 },
      },
    ],
  },

  {
    route: "Delhi → Bhopal",
    trains: [
      {
        number: "12001",
        name: "Bhopal Shatabdi",
        departure: "06:00 AM",
        arrival: "02:00 PM",
        duration: "8h 00m",
        availability: "AVAILABLE 39",
        classes: { SL: 450, "3AC": 1100, "2AC": 1600, "1AC": 2600 },
      },
      {
        number: "12192",
        name: "Shram Shakti",
        departure: "08:30 PM",
        arrival: "05:30 AM",
        duration: "9h 00m",
        availability: "AVAILABLE 31",
        classes: { SL: 470, "3AC": 1150, "2AC": 1700, "1AC": 2800 },
      },
      {
        number: "12155",
        name: "Habibganj Express",
        departure: "05:00 PM",
        arrival: "01:30 AM",
        duration: "8h 30m",
        availability: "AVAILABLE 24",
        classes: { SL: 480, "3AC": 1180, "2AC": 1750, "1AC": 2900 },
      },
      {
        number: "12594",
        name: "Gwalior Express",
        departure: "11:15 PM",
        arrival: "07:30 AM",
        duration: "8h 15m",
        availability: "AVAILABLE 36",
        classes: { SL: 460, "3AC": 1120, "2AC": 1650, "1AC": 2700 },
      },
      {
        number: "12405",
        name: "Superfast Bhopal",
        departure: "02:00 PM",
        arrival: "10:30 PM",
        duration: "8h 30m",
        availability: "AVAILABLE 29",
        classes: { SL: 490, "3AC": 1200, "2AC": 1800, "1AC": 3000 },
      },
    ],
  },
];

function Train() {
  const [selectedRoute, setSelectedRoute] = useState(trainsData[0]);
  const [selectedClass, setSelectedClass] = useState("3AC");
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      const cards = document.querySelectorAll(".fade-in");
      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          setVisibleCards((prev) =>
            prev.includes(index) ? prev : [...prev, index]
          );
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [selectedRoute]);

  return (
    <div className="relative min-h-screen text-white overflow-hidden">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center parallax-bg"
        style={{ backgroundImage: "url('/trainhero.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10">

        {/* Hero */}
        <section className="min-h-[60vh] flex flex-col justify-center items-center text-center px-6 pt-40">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
            Train Booking
          </h1>
          <p className="text-gray-300 mt-4 text-lg">
            Fast • Comfortable • Reliable
          </p>

          <div className="w-full max-w-md mt-8">
            <select
              value={selectedRoute.route}
              onChange={(e) =>
                setSelectedRoute(
                  trainsData.find(route => route.route === e.target.value)
                )
              }
              className="w-full p-4 rounded-2xl bg-white text-black shadow-xl font-semibold outline-none"
            >
              {trainsData.map((route, index) => (
                <option key={index} value={route.route}>
                  {route.route}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* Train Cards */}
        <section className="py-16 px-6">
          <div className="space-y-8 max-w-5xl mx-auto">
            {selectedRoute.trains.map((train, index) => (
              <div
                key={index}
                className={`glow-card fade-in ${
                  visibleCards.includes(index) ? "show" : ""
                } bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-6`}
              >
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">

                  <div>
                    <h2 className="text-xl font-bold">
                      {train.number} - {train.name}
                    </h2>
                    <p className="text-sm text-gray-300">
                      {selectedRoute.route}
                    </p>
                  </div>

                  <div className="text-center">
                    <p className="font-bold text-lg">{train.departure}</p>
                    <p className="text-sm text-gray-400">{train.duration}</p>
                    <p className="font-bold text-lg">{train.arrival}</p>
                  </div>

                  <div className="text-center">
                    <p className="text-green-400 font-semibold">
                      {train.availability}
                    </p>

                    <select
                      value={selectedClass}
                      onChange={(e) => setSelectedClass(e.target.value)}
                      className="mt-2 p-2 rounded-lg text-black"
                    >
                      {Object.keys(train.classes).map((cls) => (
                        <option key={cls} value={cls}>
                          {cls}
                        </option>
                      ))}
                    </select>

                    <p className="text-2xl font-bold text-yellow-400 mt-2">
                      ₹{train.classes[selectedClass]}
                    </p>

                    <button className="mt-3 bg-green-500 text-black px-6 py-2 rounded-full font-semibold hover:bg-green-400 transition">
                      Book Now
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

export default Train;