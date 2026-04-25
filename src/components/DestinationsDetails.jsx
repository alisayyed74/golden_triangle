/* eslint-disable no-unused-vars */
import { useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";

import Rating from "../components/Rating";
import BookingModal from "../components/BookingModal";
import WishlistButton from "../components/WishlistButton";
import TravelInfo from "../components/TravelInfo";

const destinationData = {
  delhi: {
    title: "Delhi",
    description:
      "Capital of India, famous for Red Fort, India Gate and street food.",
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1470&auto=format&fit=crop",
    highlights: ["Red Fort", "India Gate", "Qutub Minar", "Chandni Chowk"],
  },
  agra: {
    title: "Agra",
    description:
      "Home of the iconic Taj Mahal and Mughal heritage architecture.",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1470&auto=format&fit=crop",
    highlights: ["Taj Mahal", "Agra Fort", "Mehtab Bagh", "Fatehpur Sikri"],
  },
  jaipur: {
    title: "Jaipur",
    description:
      "The Pink City known for Hawa Mahal and royal palaces.",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1470&auto=format&fit=crop",
    highlights: ["Hawa Mahal", "Amber Fort", "City Palace", "Jantar Mantar"],
  },
  goa: {
    title: "Goa",
    description:
      "Famous for beaches, nightlife and Portuguese culture.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1470&auto=format&fit=crop",
    highlights: ["Baga Beach", "Calangute", "Dudhsagar Falls", "Nightlife"],
  },
  kerala: {
    title: "Kerala",
    description:
      "God’s Own Country known for backwaters and houseboats.",
    image:
      "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=1470&auto=format&fit=crop",
    highlights: ["Alleppey", "Munnar", "Backwaters", "Tea Gardens"],
  },
  ladakh: {
    title: "Ladakh",
    description:
      "Land of high passes with breathtaking mountain views.",
    image:
      "https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?q=80&w=1470&auto=format&fit=crop",
    highlights: ["Pangong Lake", "Nubra Valley", "Magnetic Hill", "Monasteries"],
  },
  rishikesh: {
    title: "Rishikesh",
    description:
      "Yoga Capital of the World and adventure hub.",
    image:
      "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?q=80&w=1470&auto=format&fit=crop",
    highlights: ["River Rafting", "Lakshman Jhula", "Ganga Aarti", "Yoga Ashrams"],
  },
  mumbai: {
    title: "Mumbai",
    description:
      "City of Dreams and Bollywood capital of India.",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=1470&auto=format&fit=crop",
    highlights: ["Gateway of India", "Marine Drive", "Juhu Beach", "Bollywood"],
  },
};

const hotelsData = {
  delhi: [
    { name: "The Taj Palace", price: 4500, rating: 4.5 },
    { name: "Hotel Royal Inn", price: 3200, rating: 4.2 },
  ],
  agra: [
    { name: "Taj View Resort", price: 3800, rating: 4.6 },
    { name: "Mughal Heritage Hotel", price: 2900, rating: 4.1 },
  ],
  jaipur: [
    { name: "Pink Palace Resort", price: 4200, rating: 4.7 },
    { name: "Raj Heritage Stay", price: 3100, rating: 4.3 },
  ],
  goa: [
    { name: "Sea Breeze Resort", price: 5200, rating: 4.8 },
    { name: "Beachside Inn", price: 4100, rating: 4.4 },
  ],
  kerala: [
    { name: "Backwater Retreat", price: 4700, rating: 4.6 },
    { name: "Coconut Grove Stay", price: 3600, rating: 4.2 },
  ],
  ladakh: [
    { name: "Mountain View Camp", price: 5200, rating: 4.8 },
    { name: "Snow Peak Lodge", price: 4100, rating: 4.4 },
  ],
  rishikesh: [
    { name: "Ganga View Resort", price: 3000, rating: 4.3 },
    { name: "Yoga Retreat Stay", price: 2500, rating: 4.1 },
  ],
  mumbai: [
    { name: "Marine Drive Hotel", price: 6500, rating: 4.6 },
    { name: "City Crown Residency", price: 4800, rating: 4.3 },
  ],
};

function DestinationDetails() {
  const { name } = useParams();
  const place = destinationData[name];
  const [isOpen, setIsOpen] = useState(false);

  if (!place) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white text-2xl">
        Destination Not Found
      </div>
    );
  }

  const bookHotel = (hotel) => {
    const existing = JSON.parse(localStorage.getItem("bookings")) || [];

    const newBooking = {
      destination: place.title,
      hotel: hotel.name,
      price: hotel.price,
      date: new Date().toISOString().split("T")[0],
    };

    localStorage.setItem("bookings", JSON.stringify([...existing, newBooking]));
    alert("Hotel booked successfully 🏨");
  };

  return (
    <div className="min-h-screen bg-black text-white">

      {/* HERO */}
      <div className="relative h-[80vh] w-full">
        <img
          src={place.image}
          alt={place.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute bottom-20 left-10"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-yellow-400">
            {place.title}
          </h1>

          <p className="mt-4 text-lg max-w-xl text-gray-300">
            {place.description}
          </p>

          <div className="flex items-center mt-6 gap-4">
            <button
              onClick={() => setIsOpen(true)}
              className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-full hover:bg-yellow-300 transition"
            >
              Book Now
            </button>

            <WishlistButton place={place.title} />
          </div>

          <div className="mt-4">
            <Rating place={name} />
          </div>
        </motion.div>
      </div>

      {/* HIGHLIGHTS */}
      <div className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
          Top Highlights
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {place.highlights.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md p-6 rounded-2xl text-center border border-white/20"
            >
              <h3 className="text-xl font-semibold">{item}</h3>
            </motion.div>
          ))}
        </div>
      </div>

      {/* HOTELS */}
      <div className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
          Available Hotels
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {hotelsData[name]?.map((hotel, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl"
            >
              <h3 className="text-2xl font-bold text-yellow-300 mb-3">
                {hotel.name}
              </h3>

              <p className="text-lg">₹{hotel.price} / night</p>
              <p className="text-lg mb-4">⭐ {hotel.rating}</p>

              <button
                onClick={() => bookHotel(hotel)}
                className="mt-4 px-6 py-3 bg-yellow-400 text-black font-semibold rounded-full hover:bg-yellow-300 transition"
              >
                Book Hotel 🏨
              </button>
              <TravelInfo destination={name} />
            </motion.div>
          ))}
        </div>
      </div>

      <BookingModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        destination={place.title}
      />
    </div>
  );
}

export default DestinationDetails;