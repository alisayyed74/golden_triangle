/* eslint-disable no-unused-vars */
import {
  ComposableMap,
  Geographies,
  Geography
} from "react-simple-maps";

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube
} from "react-icons/fa";

const geoUrl =
  "https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson";

function Footer() {
  return (
    <footer className="bg-black text-gray-300 pt-16">

      {/* TOP GRID */}
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">

        {/* COMPANY */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            GoldenTriangle
          </h2>

          <p className="text-gray-400 text-sm mb-6">
            Explore India and the world with premium travel packages,
            flights, visa services and unforgettable journeys.
          </p>

          <div className="flex gap-4">
            <div className="bg-gray-800 p-3 rounded-full hover:bg-yellow-400 hover:text-black cursor-pointer">
              <FaFacebookF />
            </div>

            <div className="bg-gray-800 p-3 rounded-full hover:bg-yellow-400 hover:text-black cursor-pointer">
              <FaTwitter />
            </div>

            <div className="bg-gray-800 p-3 rounded-full hover:bg-yellow-400 hover:text-black cursor-pointer">
              <FaInstagram />
            </div>

            <div className="bg-gray-800 p-3 rounded-full hover:bg-yellow-400 hover:text-black cursor-pointer">
              <FaYoutube />
            </div>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">
            Travel Links
          </h3>

          <ul className="space-y-2 text-sm">
            <li className="hover:text-yellow-400 cursor-pointer">Flights</li>
            <li className="hover:text-yellow-400 cursor-pointer">Hotels</li>
            <li className="hover:text-yellow-400 cursor-pointer">Holiday Packages</li>
            <li className="hover:text-yellow-400 cursor-pointer">Visa Services</li>
            <li className="hover:text-yellow-400 cursor-pointer">Travel Insurance</li>
          </ul>
        </div>

        {/* APP DOWNLOAD */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">
            Download App
          </h3>

          <p className="text-sm text-gray-400 mb-4">
            Book flights, hotels & tours easily using our mobile app.
          </p>

          <div className="flex flex-col gap-3">

            <button className="bg-gray-800 hover:bg-gray-700 p-3 rounded-lg text-sm">
              📱 Download for Android
            </button>

            <button className="bg-gray-800 hover:bg-gray-700 p-3 rounded-lg text-sm">
              🍎 Download for iOS
            </button>

          </div>

          {/* PAYMENT */}
          <div className="mt-6">
            <h4 className="text-white mb-2">Payment Methods</h4>

            <div className="flex gap-3 text-sm">
              <span className="bg-gray-800 px-3 py-1 rounded">Visa</span>
              <span className="bg-gray-800 px-3 py-1 rounded">Mastercard</span>
              <span className="bg-gray-800 px-3 py-1 rounded">PayPal</span>
            </div>
          </div>
        </div>

        {/* CONTACT CARD */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">

          <h3 className="text-white font-semibold text-lg mb-3">
            Developer Contact
          </h3>

          <p className="text-yellow-400 font-semibold">
            Er. Monish Ali
          </p>

          <p className="text-sm mt-2">
            ☎ 7451099802
          </p>

          <p className="text-sm mt-2">
            Available for travel tech solutions
          </p>

        </div>
      </div>


      {/* SEO DESTINATIONS */}
      <div className="max-w-7xl mx-auto px-6 mt-16">

        <h3 className="text-white text-lg mb-4">
          Popular Countries
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-2 text-sm text-gray-400">

          <span className="hover:text-yellow-400 cursor-pointer">India</span>
          <span className="hover:text-yellow-400 cursor-pointer">USA</span>
          <span className="hover:text-yellow-400 cursor-pointer">UK</span>
          <span className="hover:text-yellow-400 cursor-pointer">Canada</span>
          <span className="hover:text-yellow-400 cursor-pointer">Dubai</span>
          <span className="hover:text-yellow-400 cursor-pointer">Singapore</span>
          <span className="hover:text-yellow-400 cursor-pointer">Thailand</span>
          <span className="hover:text-yellow-400 cursor-pointer">Australia</span>
          <span className="hover:text-yellow-400 cursor-pointer">Japan</span>
          <span className="hover:text-yellow-400 cursor-pointer">Germany</span>
          <span className="hover:text-yellow-400 cursor-pointer">France</span>
          <span className="hover:text-yellow-400 cursor-pointer">Italy</span>

        </div>
      </div>


      {/* COPYRIGHT */}
      <div className="border-t border-gray-800 mt-16 pt-6 pb-8 text-center text-sm text-gray-500">

        © {new Date().getFullYear()} GoldenTriangle Travel Platform

        <div className="mt-2 text-gray-400">
          Designed & Developed by <span className="text-yellow-400">Er. Monish Ali</span>
        </div>

      </div>

    </footer>
  );
}

export default Footer;