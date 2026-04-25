import { useState, useEffect } from "react";


const hotelsData = [
  {
    city: "Mumbai",
    hotels: [
      { name: "Taj Mahal Palace", image: "/mumbai1.jpg", rating: 5, price: 18000, amenities: ["Sea View", "Pool", "Spa"] },
      { name: "The Oberoi Mumbai", image: "/mumbai2.jpg", rating: 5, price: 16500, amenities: ["Luxury Rooms", "Gym", "Fine Dining"] },
      { name: "JW Marriott Juhu", image: "/mumbai3.jpg", rating: 5, price: 15000, amenities: ["Beach Access", "Spa", "Pool"] },
      { name: "Trident Nariman Point", image: "/mumbai4.jpg", rating: 4, price: 11000, amenities: ["City View", "Bar", "WiFi"] },
      { name: "ITC Maratha", image: "/mumbai5.jpg", rating: 5, price: 14500, amenities: ["Heritage Design", "Pool", "Spa"] },
    ],
  },
  {
    city: "Jaipur",
    hotels: [
      { name: "Rambagh Palace", image: "/jaipur1.jpg", rating: 5, price: 22000, amenities: ["Royal Palace", "Spa", "Pool"] },
      { name: "Leela Palace Jaipur", image: "/jaipur2.jpg", rating: 5, price: 20000, amenities: ["Luxury Suites", "Garden", "Fine Dining"] },
      { name: "Fairmont Jaipur", image: "/jaipur3.jpg", rating: 5, price: 17000, amenities: ["Mountain View", "Pool", "Spa"] },
      { name: "ITC Rajputana", image: "/jaipur4.jpg", rating: 4, price: 12000, amenities: ["Traditional Style", "Bar", "WiFi"] },
      { name: "Trident Jaipur", image: "/jaipur5.jpg", rating: 4, price: 10500, amenities: ["Lake View", "Pool", "Gym"] },
    ],
  },
  {
    city: "Kerala",
    hotels: [
      { name: "Kumarakom Lake Resort", image: "/kerala1.jpg", rating: 5, price: 21000, amenities: ["Backwater View", "Spa", "Pool"] },
      { name: "The Leela Kovalam", image: "/kerala2.jpg", rating: 5, price: 19500, amenities: ["Beach Resort", "Luxury Spa", "Infinity Pool"] },
      { name: "Spice Village Thekkady", image: "/kerala3.jpg", rating: 4, price: 13000, amenities: ["Nature Stay", "Organic Food", "Pool"] },
      { name: "Brunton Boatyard", image: "/kerala4.jpg", rating: 4, price: 12500, amenities: ["Colonial Style", "Sea View", "WiFi"] },
      { name: "Vivanta Kochi", image: "/kerala5.jpg", rating: 5, price: 15000, amenities: ["City Luxury", "Gym", "Fine Dining"] },
    ],
  },
  {
    city: "Delhi",
    hotels: [
      { name: "The Imperial", image: "/delhi1.jpg", rating: 5, price: 17000, amenities: ["Heritage Luxury", "Spa", "Pool"] },
      { name: "Taj Palace Delhi", image: "/delhi2.jpg", rating: 5, price: 16000, amenities: ["Luxury Rooms", "Gym", "Bar"] },
      { name: "Leela Palace Delhi", image: "/delhi3.jpg", rating: 5, price: 21000, amenities: ["Royal Suites", "Fine Dining", "Spa"] },
      { name: "ITC Maurya", image: "/delhi4.jpg", rating: 5, price: 15500, amenities: ["Luxury Stay", "Pool", "WiFi"] },
      { name: "The Lalit Delhi", image: "/delhi5.jpg", rating: 4, price: 11500, amenities: ["City Center", "Bar", "Gym"] },
    ],
  },
  {
    city: "Rishikesh",
    hotels: [
      { name: "Ananda in the Himalayas", image: "/rishi1.jpg", rating: 5, price: 25000, amenities: ["Yoga Retreat", "Spa", "Mountain View"] },
      { name: "Aloha on the Ganges", image: "/rishi2.jpg", rating: 4, price: 9000, amenities: ["River View", "Pool", "WiFi"] },
      { name: "Divine Resort", image: "/rishi3.jpg", rating: 4, price: 8500, amenities: ["Ganga View", "Yoga", "Spa"] },
      { name: "EllBee Ganga View", image: "/rishi4.jpg", rating: 4, price: 7800, amenities: ["River Facing", "Restaurant", "WiFi"] },
      { name: "The Glasshouse", image: "/rishi5.jpg", rating: 5, price: 19000, amenities: ["Nature Stay", "Luxury Rooms", "Spa"] },
    ],
  },
  {
    city: "Agra",
    hotels: [
      { name: "The Oberoi Amarvilas", image: "/agra1.jpg", rating: 5, price: 24000, amenities: ["Taj View", "Luxury Spa", "Pool"] },
      { name: "ITC Mughal", image: "/agra2.jpg", rating: 5, price: 15000, amenities: ["Mughal Style", "Garden", "Spa"] },
      { name: "Trident Agra", image: "/agra3.jpg", rating: 4, price: 11000, amenities: ["Pool", "Gym", "Restaurant"] },
      { name: "Taj Hotel & Convention", image: "/agra4.jpg", rating: 4, price: 10500, amenities: ["Modern Stay", "WiFi", "Bar"] },
      { name: "Radisson Agra", image: "/agra5.jpg", rating: 4, price: 9800, amenities: ["City View", "Pool", "Restaurant"] },
    ],
  },
  {
    city: "Ladakh",
    hotels: [
      { name: "The Grand Dragon Ladakh", image: "/ladakh1.jpg", rating: 5, price: 21000, amenities: ["Mountain View", "Luxury Rooms", "Spa"] },
      { name: "Ladakh Sarai Resort", image: "/ladakh2.jpg", rating: 4, price: 15000, amenities: ["Nature Stay", "Garden", "Restaurant"] },
      { name: "The Indus Valley", image: "/ladakh3.jpg", rating: 4, price: 13500, amenities: ["Valley View", "WiFi", "Restaurant"] },
      { name: "Hotel Singge Palace", image: "/ladakh4.jpg", rating: 4, price: 12000, amenities: ["Mountain Facing", "Bar", "Gym"] },
      { name: "Nimmu House", image: "/ladakh5.jpg", rating: 5, price: 18000, amenities: ["Heritage Stay", "River View", "Luxury Rooms"] },
    ],
  },
];

function Hotels() {
  const [selectedCity, setSelectedCity] = useState(hotelsData[0]);
  const [visibleCards, setVisibleCards] = useState([]);

  // Scroll Animation Trigger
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
  }, [selectedCity]);

  return (
    <div className="relative min-h-screen text-white overflow-hidden">

      {/* PARALLAX BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center parallax-bg"
        style={{ backgroundImage: "url('/hotelhero.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10">

        {/* Hero */}
        <section className="min-h-[70vh] flex flex-col justify-center items-center text-center px-6 pt-40">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Luxury Stays
          </h1>

          <p className="text-gray-300 mt-4 text-lg">
            Discover premium hotels with comfort & elegance
          </p>

          <div className="w-full max-w-md mt-8">
            <select
              value={selectedCity.city}
              onChange={(e) =>
                setSelectedCity(
                  hotelsData.find(city => city.city === e.target.value)
                )
              }
              className="w-full p-4 rounded-2xl bg-white text-black shadow-xl font-semibold outline-none"
            >
              {hotelsData.map((city, index) => (
                <option key={index} value={city.city}>
                  {city.city}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* Hotels Grid */}
        <section className="py-16 px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {selectedCity.hotels.map((hotel, index) => (
              <div
                key={index}
                className={`glow-card fade-in ${
                  visibleCards.includes(index) ? "show" : ""
                } bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl overflow-hidden`}
              >
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-56 object-cover"
                />

                <div className="p-6">
                  <h2 className="text-xl font-bold">{hotel.name}</h2>

                  <div className="flex gap-1 text-yellow-400 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>
                        {i < hotel.rating ? "★" : "☆"}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 text-sm opacity-80">
                    {hotel.amenities.join(" • ")}
                  </div>

                  <div className="mt-5 flex justify-between items-center">
                    <p className="text-2xl font-bold text-yellow-400">
                      ₹{hotel.price}
                    </p>
                    <button className="bg-yellow-400 text-black px-5 py-2 rounded-full font-semibold hover:bg-yellow-300 transition">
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

export default Hotels;