import { NavLink } from "react-router-dom";
import {
  Plane,
  Hotel,
  Home,
  Map,
  Train,
  Bus,
  Car,
  Compass,
  CreditCard,
  Shield,
  Ship,
  BadgeCheck,
} from "lucide-react";

const services = [
  { name: "Flights", path: "/flights", icon: Plane },
  { name: "Hotels", path: "/hotels", icon: Hotel },
  { name: "Villas", path: "/villas", icon: Home },
  { name: "Holiday Packages", path: "/packages", icon: Map },
  { name: "Trains", path: "/trains", icon: Train },
  { name: "Buses", path: "/bus", icon: Bus },
  { name: "Cabs", path: "/cabs", icon: Car },
  { name: "Tours", path: "/tours", icon: Compass },
  { name: "Cruise", path: "/cruise", icon: Ship },   // ⭐ Added
  { name: "Visa", path: "/visa", icon: BadgeCheck },
  { name: "Forex", path: "/forex", icon: CreditCard },
  { name: "Insurance", path: "/insurance", icon: Shield },
];

function ServiceTabs() {
  return (
    <div className="w-full bg-white border-b shadow-sm mt-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between overflow-x-auto py-4">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <NavLink
                key={index}
                to={service.path}
                className={({ isActive }) =>
                  `flex flex-col items-center min-w-[90px] gap-1 pb-2 transition duration-300
                  ${
                    isActive
                      ? "text-blue-600 border-b-2 border-blue-600"
                      : "text-gray-600 hover:text-blue-500"
                  }`
                }
              >
                <Icon size={26} strokeWidth={1.8} />

                <span className="text-sm font-medium text-center leading-tight">
                  {service.name}
                </span>
              </NavLink>
            );
          })}

        </div>
      </div>
    </div>
  );
}

export default ServiceTabs;