/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion } from "framer-motion";

function Auth() {
  const [isSignup, setIsSignup] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(isSignup ? "Account Created!" : "Login Successful!");
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center pt-32 px-4">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/10 backdrop-blur-xl border border-white/20 
                   w-full max-w-md p-8 rounded-3xl shadow-2xl text-white"
      >

        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-6">
          {isSignup ? "Create Account" : "Welcome Back"}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {isSignup && (
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-white/10 border border-white/20 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-white/10 border border-white/20 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400"
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-white/10 border border-white/20 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400"
            required
          />

          {isSignup && (
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full bg-white/10 border border-white/20 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
          )}

          <button
            type="submit"
            className="w-full bg-yellow-400 text-black py-3 rounded-xl font-semibold hover:bg-yellow-500 transition duration-300"
          >
            {isSignup ? "Create Account" : "Login"}
          </button>
        </form>

        {/* Toggle */}
        <p className="text-center mt-6 text-sm text-gray-300">
          {isSignup ? "Already have an account?" : "Don't have an account?"}
          <span
            onClick={() => setIsSignup(!isSignup)}
            className="text-yellow-400 font-semibold cursor-pointer ml-2"
          >
            {isSignup ? "Login" : "Create one"}
          </span>
        </p>

      </motion.div>
    </div>
  );
}

export default Auth;