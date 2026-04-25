import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import DestinationsDetails from "./components/DestinationsDetails";
import MyBookings from "./components/MyBookings";
import { Routes, Route } from "react-router-dom";
import ServiceTabs from "./components/ServiceTabs";
import Flights from "./components/Flights";
import Hotels from "./components/Hotels";
import Train from "./components/Train"; 
import Bus from "./components/Bus";
import Auth from "./components/Auth";
import Villas from "./components/Villas";
import HolidayPackages from "./components/HolidayPackages";
import Cabs from "./components/Cabs";
import Tours from "./components/Tours";
import Forex from "./components/Forex";
import Insurance from "./components/Insurance";
import Cruise from "./components/Cruise";
import Visa from "./components/Visa";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <ServiceTabs />

      <Routes>

        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Destinations />
            </>
          }
        />

        {/* Destination Details */}
        <Route
          path="/destination/:name"
          element={<DestinationsDetails />}
        />

        {/* My Bookings */}
        <Route
          path="/my-bookings"
          element={<MyBookings />}
        />

        {/* Flights */}
        <Route
          path="/flights"
          element={<Flights />}
        />

        {/* Hotels */}
        <Route
          path="/hotels"
          element={<Hotels />}
        />
        {/* Train */}
        <Route
          path="/trains"
          element={<Train />}
        />
        {/* Bus */}
        <Route
          path="/bus"
          element={<Bus />}
        />
        {/* Auth */}
        <Route
          path="/auth"
          element={<Auth />}
        />
        {/* Villas */}
        <Route
          path="/villas"
          element={<Villas />}
        />
        {/* Holiday Packages */}
        <Route
          path="/packages"
          element={<HolidayPackages />}
        />
        {/* Cabs */}
        <Route
          path="/cabs"
          element={<Cabs />}
        />
        {/* Tours */}
        <Route
          path="/tours"
          element={<Tours />}
        />  
        {/* Forex */}
        <Route
          path="/forex"
          element={<Forex />}
        />
        {/* Insurance */}
        <Route
          path="/insurance"
          element={<Insurance />}
        />
        {/* Cruise */}
        <Route
          path="/cruise"
          element={<Cruise />}
        />
        {/* Visa */}
        <Route
          path="/visa"
          element={<Visa />}
        />
        
      </Routes>
      <Footer />
    </div>
  );
}

export default App;