import { Link } from "react-router-dom";

const destinations = [
  { name: "Delhi", image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1470&auto=format&fit=crop" },
  { name: "Agra", image: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1470&auto=format&fit=crop" },
  { name: "Jaipur", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1470&auto=format&fit=crop" },
  { name: "Goa", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1470&auto=format&fit=crop" },
  { name: "Kerala", image: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=1470&auto=format&fit=crop" },
  { name: "Ladakh", image: "https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?q=80&w=1470&auto=format&fit=crop" },
  { name: "Rishikesh", image: "/rishikesh.jpg" },
  { name: "Mumbai", image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=1470&auto=format&fit=crop" },
];

function Destinations() {
  return (
    <section
      className="relative py-20 px-6 bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1470&auto=format&fit=crop')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
          Explore All India Destinations
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {destinations.map((place, index) => (
            <Link
              to={`/destination/${place.name.toLowerCase()}`}
              key={index}
              className="relative group overflow-hidden rounded-2xl cursor-pointer block 
              bg-white/10 backdrop-blur-md border border-white/20
              hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/20
              transition duration-500"
            >
              <img
                src={place.image}
                alt={place.name}
                className="h-64 w-full object-cover transform group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition"></div>

              <div className="absolute bottom-4 left-4 text-white text-xl font-semibold">
                {place.name}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Destinations;