/* eslint-disable no-unused-vars */
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import WishlistButton from "../components/WishlistButton";
import Rating from "../components/Rating";

const images = [
  "/indiagate.jpg",
  "/tajmahal.jpg",
  "/jaipur.jpg",
];

function Hero({ placeName }) {

  const [currentImage, setCurrentImage] = useState(0);
  const packageRef = useRef(null);

  // background slideshow
  useEffect(() => {

    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);

  }, []);

  const scrollToPackages = () => {
    packageRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (

<div className="relative h-screen w-full pt-24 overflow-hidden">

{/* Background Slideshow */}

{images.map((img, index) => (

<div
key={index}
className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
index === currentImage ? "opacity-100" : "opacity-0"
}`}
style={{ backgroundImage: `url(${img})` }}
/>

))}

{/* Overlay */}

<div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90"></div>

{/* Content */}

<div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-6">

{/* Heading */}

<motion.h1
initial={{ opacity: 0, y: 40 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 1 }}
className="text-4xl md:text-6xl font-bold text-white leading-tight"
>

Plan Your Dream Trip to <br/>

<span className="text-yellow-400">
Golden Triangle India
</span>

</motion.h1>

{/* Subtitle */}

<motion.p
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ delay: 0.5 }}
className="mt-6 text-gray-300 max-w-2xl"
>

Experience Delhi, Agra, and Jaipur with curated packages,
seamless bookings, and unforgettable memories.

</motion.p>

{/* Search Card */}

<motion.div
initial={{ opacity: 0, y: 30 }}
animate={{ opacity: 1, y: 0 }}
transition={{ delay: 0.8 }}
className="mt-10 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 w-full max-w-4xl shadow-2xl"
>

<div className="grid md:grid-cols-4 gap-4">

<input
type="text"
placeholder="From"
className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none"
/>

<input
type="text"
placeholder="To"
className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none"
/>

<input
type="date"
className="p-3 rounded-lg bg-white/20 text-white outline-none"
/>

<button className="bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 transition">

Search

</button>

</div>

</motion.div>

{/* CTA Buttons */}

<div className="flex gap-4 mt-8 flex-wrap justify-center">

<button
onClick={scrollToPackages}
className="bg-yellow-400 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition"
>

Explore Packages

</button>

<WishlistButton place={placeName} />

</div>

{/* Rating */}

<div className="mt-4">

<Rating place={placeName} />

</div>

{/* Stats */}

<div className="mt-10 flex gap-10 text-white text-sm md:text-base">

<div>
<p className="text-yellow-400 text-xl font-bold">1200+</p>
<p>Happy Travelers</p>
</div>

<div>
<p className="text-yellow-400 text-xl font-bold">4.8★</p>
<p>Average Rating</p>
</div>

<div>
<p className="text-yellow-400 text-xl font-bold">24/7</p>
<p>Support</p>
</div>

</div>

</div>

{/* Packages Section */}

<section ref={packageRef}></section>

</div>

  );
}

export default Hero;