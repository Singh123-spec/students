import React from "react";
import {
  FaBook,
  FaClipboardList,
  FaGraduationCap,
  FaCalendarAlt,
  FaBell,
  FaTimes,
} from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { Link } from "react-router-dom";
import logo from "../assets/mindvex.png";

const Sidebar = ({ isOpen, setIsOpen }) => {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <div
        className={`fixed md:static top-0 left-0 h-full bg-white border-r w-64 p-6 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 md:translate-x-0 z-40`}
      >
        <div className="flex items-center justify-between mb-6">
          <img
            src={logo}
            alt="Mindvex LMS"
            className="w-40 h-12 object-contain"
          />
          <button
            className="md:hidden text-2xl text-gray-600 hover:text-red-600"
            onClick={() => setIsOpen(false)}
          >
            <FaTimes />
          </button>
        </div>

        <ul className="space-y-4 text-gray-600">
          <li className="flex items-center gap-3 hover:text-purple-700">
            <MdDashboard />
            <Link to="/" onClick={() => setIsOpen(false)}>
              Dashboard
            </Link>
          </li>
          <li className="flex items-center gap-3 hover:text-purple-700">
            <FaBook />
            <Link to="/courses" onClick={() => setIsOpen(false)}>
              Courses
            </Link>
          </li>
          <li className="flex items-center gap-3 hover:text-purple-700">
            <FaBook />
            <Link to="/Test" onClick={() => setIsOpen(false)}>
              Test
            </Link>
          </li>
          <li className="flex items-center gap-3 hover:text-purple-700">
            <FaBook />
            <Link to="/Assignment" onClick={() => setIsOpen(false)}>
              Assignments
            </Link>
          </li>
          <li className="flex items-center gap-3 hover:text-purple-700">
            <FaBook />
            <Link to="/Examinations" onClick={() => setIsOpen(false)}>
              Examination & Results
            </Link>
          </li>
          <li className="flex items-center gap-3 hover:text-purple-700">
            <FaBell /> Notice
          </li>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
