import React, { useState } from "react";
import jsPDF from "jspdf";

function Cruise() {

const [selectedCabin, setSelectedCabin] = useState("Standard");
const [name, setName] = useState("");

const cabins = {
  Standard: 1200,
  Deluxe: 1600,
  Suite: 2200
};

const price = cabins[selectedCabin];


// PDF Ticket
const downloadTicket = () => {

  const doc = new jsPDF();

  doc.setFontSize(22);
  doc.text("Luxury Cruise Ticket", 20, 20);

  doc.setFontSize(14);
  doc.text(`Passenger: ${name}`, 20, 40);
  doc.text(`Cabin: ${selectedCabin}`, 20, 50);
  doc.text(`Price: $${price}`, 20, 60);
  doc.text(`Cruise: Caribbean Luxury Cruise`, 20, 70);

  doc.save("cruise-ticket.pdf");
};


// Razorpay Payment
const handlePayment = () => {

  const options = {
    key: "rzp_test_123456",
    amount: price * 100,
    currency: "USD",
    name: "Luxury Cruise Booking",
    description: selectedCabin,
    handler: function () {
      alert("Payment Successful!");
      downloadTicket();
    },
    theme: {
      color: "#0ea5e9"
    }
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};


return (

<div className="min-h-screen bg-gradient-to-b from-blue-900 to-blue-500 text-white overflow-hidden">

{/* HERO SECTION */}

<div className="relative h-[500px] flex items-center justify-center">

<img
src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21"
className="absolute w-full h-full object-cover opacity-40"
/>

<h1 className="text-6xl font-bold z-10">
Luxury Ocean Cruise
</h1>

</div>


{/* WAVES */}

<div className="relative -mt-10">
<div className="wave"></div>
</div>


{/* CABIN SELECTOR */}

<div className="max-w-6xl mx-auto py-16 px-6">

<h2 className="text-3xl font-bold mb-8">
Select Your Cabin
</h2>

<div className="grid md:grid-cols-3 gap-8">

{Object.keys(cabins).map((cabin) => (

<div
key={cabin}
onClick={() => setSelectedCabin(cabin)}
className={`p-6 rounded-2xl cursor-pointer transition ${
selectedCabin === cabin
? "bg-yellow-400 text-black"
: "bg-white/10"
}`}
>

<h3 className="text-xl font-bold">{cabin}</h3>
<p className="mt-2">${cabins[cabin]}</p>

</div>

))}

</div>

</div>


{/* ROUTE MAP */}

<div className="max-w-6xl mx-auto py-16 px-6">

<h2 className="text-3xl font-bold mb-6">
Cruise Route
</h2>

<img
src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1"
className="rounded-2xl shadow-lg"
/>

</div>


{/* BOOKING */}

<div className="max-w-xl mx-auto py-16 px-6">

<h2 className="text-3xl font-bold mb-6">
Book Your Cruise
</h2>

<input
placeholder="Your Name"
value={name}
onChange={(e)=>setName(e.target.value)}
className="w-full p-3 rounded-xl text-black mb-4"
/>

<div className="text-xl mb-6">
Total Price: ${price}
</div>

<button
onClick={handlePayment}
className="w-full bg-green-500 py-3 rounded-xl font-bold hover:scale-105 transition"
>
Pay & Book
</button>

</div>


{/* REVIEWS */}

<div className="max-w-6xl mx-auto py-16 px-6">

<h2 className="text-3xl font-bold mb-8">
Customer Reviews
</h2>

<div className="grid md:grid-cols-3 gap-6">

<div className="bg-white/10 p-6 rounded-xl">
⭐ ⭐ ⭐ ⭐ ⭐  
<p className="mt-2">Amazing cruise experience!</p>
</div>

<div className="bg-white/10 p-6 rounded-xl">
⭐ ⭐ ⭐ ⭐  
<p className="mt-2">Luxury cabins and great food.</p>
</div>

<div className="bg-white/10 p-6 rounded-xl">
⭐ ⭐ ⭐ ⭐ ⭐  
<p className="mt-2">Best vacation ever.</p>
</div>

</div>

</div>

</div>
);
}

export default Cruise;