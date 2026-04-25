/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BookingModal = ({ isOpen, onClose, destination }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    guests: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const saveBooking = () => {
    const existing = JSON.parse(localStorage.getItem("bookings")) || [];
    existing.push({ ...formData, destination });
    localStorage.setItem("bookings", JSON.stringify(existing));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
        >
          <motion.div
            initial={{ scale: 0.8, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-3xl w-96 text-white relative"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-5 text-xl"
            >
              ✕
            </button>

            {step === 1 && (
              <>
                <h2 className="text-2xl font-bold mb-6 text-center">
                  Book {destination}
                </h2>

                <div className="space-y-4">
                  <input type="text" name="name" placeholder="Your Name" onChange={handleChange} className="w-full p-2 rounded bg-white/20 border border-white/30" />
                  <input type="date" name="date" onChange={handleChange} className="w-full p-2 rounded bg-white/20 border border-white/30" />
                  <input type="number" name="guests" placeholder="Guests" onChange={handleChange} className="w-full p-2 rounded bg-white/20 border border-white/30" />
                  <input type="tel" name="phone" placeholder="Phone" onChange={handleChange} className="w-full p-2 rounded bg-white/20 border border-white/30" />

                  <button onClick={() => setStep(2)} className="w-full bg-yellow-400 text-black py-2 rounded-full font-semibold">
                    Continue to Payment →
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="text-2xl font-bold mb-6 text-center">
                  Payment
                </h2>

                <div className="space-y-4">
                  <input type="text" placeholder="Card Number" className="w-full p-2 rounded bg-white/20 border border-white/30" />
                  <input type="text" placeholder="Expiry Date" className="w-full p-2 rounded bg-white/20 border border-white/30" />
                  <input type="text" placeholder="CVV" className="w-full p-2 rounded bg-white/20 border border-white/30" />

                  <button
                    onClick={() => {
                      saveBooking();
                      setStep(3);
                    }}
                    className="w-full bg-green-400 text-black py-2 rounded-full font-semibold"
                  >
                    Pay & Confirm
                  </button>
                </div>
              </>
            )}

            {step === 3 && (
              <div className="text-center">
                <h2 className="text-2xl font-bold text-green-400">
                  🎉 Booking Confirmed!
                </h2>
                <p className="mt-4">Enjoy your trip to {destination}</p>

                <button
                  onClick={() => {
                    setStep(1);
                    onClose();
                  }}
                  className="mt-6 bg-yellow-400 text-black px-6 py-2 rounded-full"
                >
                  Close
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;