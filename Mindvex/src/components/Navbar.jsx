import React from "react";
import { FaSearch, FaBell } from "react-icons/fa";
import { IoChevronDown } from "react-icons/io5";
import CurrentDateTime from "./CurrentDateTime";

const Navbar = ({ setIsSidebarOpen }) => {
  return (
    <div className="sticky top-0 z-50 flex justify-between items-center bg-white px-6 py-4 shadow">
      {/* LEFT: Greeting & Time */}
      <div>
        <h2 className="text-lg font-semibold text-indigo-600">
          Hello Moni Roy
        </h2>
        <CurrentDateTime />
      </div>

      {/* CENTER: Search */}
      <div className="relative w-[300px] sm:w-[350px] hidden sm:block">
        <input
          type="text"
          placeholder="Search Anything"
          className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-100 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <FaSearch className="absolute left-3 top-2.5 text-gray-500 text-sm" />
      </div>

      {/* RIGHT: Notification + Profile */}
      <div className="flex items-center gap-6">
        {/* Notification with red dot */}
        <div className="relative">
          <FaBell className="text-xl text-gray-600" />
          <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full border-2 border-white" />
        </div>

        {/* User info */}
        <div className="flex items-center gap-2">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="User"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-gray-800">Moni Roy</p>
            <p className="text-xs text-gray-500">Student</p>
          </div>
          <select
            // onChange={handleChange}
            className="text-sm text-gray-700  rounded px-2 py-1 focus:outline-none"
          >
            <option value="profile"><IoChevronDown className="text-gray-500" /></option>
            <option value="profile">My Profile</option>
            <option value="logout">Logout</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
