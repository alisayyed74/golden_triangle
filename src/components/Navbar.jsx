import { useState, useEffect, useRef } from "react";
import { Menu, X, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showCurrencyModal, setShowCurrencyModal] = useState(false);
  const [showLangModal, setShowLangModal] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [selectedCurrency, setSelectedCurrency] = useState("INR");
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  const location = useLocation();
  const currencyRef = useRef();
  const langRef = useRef();

  // Navbar color change on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (currencyRef.current && !currencyRef.current.contains(e.target))
        setCurrencyOpen(false);
      if (langRef.current && !langRef.current.contains(e.target))
        setLangOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeClass = (path) =>
    location.pathname === path
      ? "text-yellow-400 border-b-2 border-yellow-400 pb-1"
      : "hover:text-yellow-400";

  return (
    <>
      <nav
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-black shadow-lg" : "bg-black/40 backdrop-blur-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-yellow-400">
            Golden Triangle
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-8 text-white font-medium items-center">
            <li><Link to="/" className={activeClass("/")}>Home</Link></li>
            <li><Link to="/flights" className={activeClass("/flights")}>Flights</Link></li>
            <li><Link to="/trains" className={activeClass("/trains")}>Trains</Link></li>
            <li><Link to="/bus" className={activeClass("/bus")}>Bus</Link></li>
            <li><Link to="/my-bookings" className={activeClass("/my-bookings")}>My Bookings</Link></li>
          </ul>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-5 text-white">
            
            {/* Currency */}
            <div className="relative" ref={currencyRef}>
              <button
                onClick={() => setCurrencyOpen(!currencyOpen)}
                className="border px-3 py-1 rounded-lg"
              >
                {selectedCurrency} ▼
              </button>

              {currencyOpen && (
                <div className="absolute right-0 mt-2 bg-white text-black rounded-lg shadow-lg w-32">
                  {["INR", "USD", "EUR"].map((cur) => (
                    <p
                      key={cur}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => {
                        setSelectedCurrency(cur);
                        setCurrencyOpen(false);
                        setShowCurrencyModal(true);
                      }}
                    >
                      {cur}
                    </p>
                  ))}
                </div>
              )}
            </div>

            {/* Language */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="border px-3 py-1 rounded-lg"
              >
                {selectedLanguage} ▼
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 bg-white text-black rounded-lg shadow-lg w-36">
                  {["English", "Hindi", "French"].map((lang) => (
                    <p
                      key={lang}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => {
                        setSelectedLanguage(lang);
                        setLangOpen(false);
                        setShowLangModal(true);
                      }}
                    >
                      {lang}
                    </p>
                  ))}
                </div>
              )}
            </div>

            {/* Login / Profile */}
            {!isLoggedIn ? (
              <Link
                to="/auth"
                className="bg-yellow-400 text-black px-4 py-2 rounded-xl font-semibold hover:bg-yellow-500 transition"
              >
                Login / Create Account
              </Link>
            ) : (
              <div className="relative group cursor-pointer">
                <User size={28} />
                <div className="absolute hidden group-hover:block right-0 mt-2 bg-white text-black rounded-lg shadow-lg w-32">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Profile
                  </Link>
                  <p
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    onClick={() => setIsLoggedIn(false)}
                  >
                    Logout
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Icon */}
          <div className="md:hidden text-white cursor-pointer" onClick={() => setOpen(!open)}>
            {open ? <X size={28} /> : <Menu size={28} />}
          </div>
        </div>
      </nav>

      {/* Currency Modal */}
      {showCurrencyModal && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl p-8 w-96 relative">
            <button onClick={() => setShowCurrencyModal(false)} className="absolute top-3 right-3">✖</button>
            <h2 className="text-xl font-bold mb-4">Currency Updated</h2>
            <p>Your currency has been changed to {selectedCurrency}.</p>
          </div>
        </div>
      )}

      {/* Language Modal */}
      {showLangModal && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl p-8 w-96 relative">
            <button onClick={() => setShowLangModal(false)} className="absolute top-3 right-3">✖</button>
            <h2 className="text-xl font-bold mb-4">Language Updated</h2>
            <p>Your language has been changed to {selectedLanguage}.</p>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;