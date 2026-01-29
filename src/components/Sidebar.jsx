import { NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "../assets/logo.jpg"

import {
  LayoutGrid,
  Users,
  Briefcase,
  Target,
  Wallet,
  CalendarCheck,
  BarChart2,
  Calendar,
  ShieldCheck,
  Settings,
  Headphones,
  LogOut,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutGrid, path: "/" },
  { name: "Employees", icon: Users, path: "/employees" },
  { name: "Job Post", icon: Briefcase, path: "/job-post" },
  { name: "ATS", icon: Target, path: "/ats" },
  { name: "Payroll", icon: Wallet, path: "/payroll" },
  { name: "Attendance Management", icon: CalendarCheck, path: "/attendance" },
  { name: "Performance Management", icon: BarChart2, path: "/performance" },
  { name: "Leave Management", icon: Calendar, path: "/leave" },
  { name: "Company Policy", icon: ShieldCheck, path: "/company-policy" },
  { name: "Setting", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  const location = useLocation();
  const [activeItem, setActiveItem] = useState(location.pathname);

  useEffect(() => {
    setActiveItem(location.pathname);
  }, [location.pathname]);

  return (
    <div className="h-screen w-72 bg-white border-r flex flex-col justify-between px-4 py-1">

      {/* Logo */}
      <div>
        <div className="mb-4 px-2">
          <img src={logo} alt="Technorizen" className="h-24 w-full" />
        </div>

        {/* Menu */}
        <nav className="space-y-2">
          {menuItems.map((item, index) => {
            const isActive = activeItem === item.path;

            return (
              <NavLink
                key={index}
                to={item.path}
                onClick={() => setActiveItem(item.path)}
                className={`flex items-center gap-3 px-4 py-1 rounded-lg text-sm font-normal transition-all
                  ${
                    isActive
                      ? "bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-md"
                      : "text-gray-800 hover:bg-gray-100"
                  }`}
              >
                <item.icon size={18} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions */}
      <div className="space-y-3 px-2">
        <NavLink
          to="/support"
          onClick={() => setActiveItem("/support")}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium
            ${
              activeItem === "/support"
                ? "bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-md"
                : "bg-gray-100 text-gray-700"
            }`}
        >
          <Headphones size={18} />
          Contact Support
        </NavLink>

        <button className="flex items-center gap-3 px-4 py-3 text-red-500">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
}
