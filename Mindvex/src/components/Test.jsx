import React, { useState } from "react";
import { FaAngleDoubleLeft, FaAngleDoubleRight, FaHome, FaBook, FaCalendarAlt, FaClock } from "react-icons/fa";

const testData = [
  {
    date: 16,
    subject: "Math",
    color: "bg-red-100 hover:bg-red-200",
    text: "text-red-500 hover:text-red-700 cursor-pointer",
    topic: "Linear Equations & Quadratic Functions",
    testDate: "July 15, 2025 (Wednesday)",
    time: "10:00 AM – 11:30 AM",
    score: 42,
    total: 50,
    grade: "Excellent (A)",
    percentage: 84,
  },
  {
    date: 21,
    subject: "Science",
    color: "bg-red-100",
    text: "text-red-500 cursor-pointer",
    topic: "Physics & Chemistry Basics",
    testDate: "July 21, 2025 (Monday)",
    time: "8:00 AM – 9:00 AM",
    score: 38,
    total: 50,
    grade: "Very Good (B+)",
    percentage: 76,
  },
  {
    date: 22,
    subject: "English",
    color: "bg-green-100",
    text: "text-green-600 cursor-pointer",
    topic: "Grammar & Essay Writing",
    testDate: "July 22, 2025 (Tuesday)",
    time: "9:00 AM – 10:30 AM",
    score: 45,
    total: 50,
    grade: "Excellent (A+)",
    percentage: 90,
  },
  {
    date: 23,
    subject: "History",
    color: "bg-yellow-100",
    text: "text-yellow-600 cursor-pointer",
    topic: "World War II & Modern History",
    testDate: "July 23, 2025 (Wednesday)",
    time: "11:00 AM – 12:00 PM",
    score: 40,
    total: 50,
    grade: "Good (B)",
    percentage: 80,
  },
];

const Test = () => {
  const [selectedTest, setSelectedTest] = useState(null);

  const renderDays = () => {
    const days = [];
    for (let i = 1; i <= 31; i++) {
      const test = testData.find((t) => t.date === i);
      if (test) {
        days.push(
          <div
            key={i}
            onClick={() => setSelectedTest(test)}
            className={`p-2 border ${test.color} text-center rounded-md text-sm`}
          >
            <p className={`font-semibold ${test.text}`}>
              {i} {test.subject}
            </p>
            <p className="text-xs text-gray-500">{test.time}</p>
          </div>
        );
      } else {
        days.push(
          <div
            key={i}
            className="p-2 border rounded-md text-center text-sm text-gray-700 bg-gray-100"
          >
            {i}
          </div>
        );
      }
    }
    return days;
  };

  return (
    <div className="p-6 bg-white min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Test</h2>
        <div className="flex items-center space-x-1 text-sm text-gray-500">
          <FaHome className="text-xl text-gray-600" />
          <span>/</span>
          <span>Test</span>
          <span>/</span>
          <span className="text-indigo-500 font-medium">Test</span>
        </div>
      </div>

      {/* Calendar Navigation */}
      <div className="flex items-center justify-between bg-indigo-600 text-white px-4 py-2 rounded-t-md">
        <button className="flex items-center gap-1">
          <FaAngleDoubleLeft /> Previous Year
        </button>
        <h3 className="text-lg font-semibold">2025</h3>
        <button className="flex items-center gap-1">
          Next Year <FaAngleDoubleRight />
        </button>
      </div>

      <div className="flex border rounded-b-md overflow-hidden">
        {/* Sidebar */}
        <div className="w-1/5 p-4 border-r bg-white">
          <select className="w-full border rounded px-2 py-1 mb-4">
            <option>January</option>
            {/* Add other months here */}
          </select>

          <div>
            <h4 className="text-md font-medium mb-3">Quick Stats</h4>
            <ul className="text-sm space-y-4">
              <li className="flex justify-between items-center border-b pb-1 text-red-500">
                Completed Tests
                <span className="bg-red-200 text-red-800 px-2 rounded-full">
                  19
                </span>
              </li>
              <li className="flex justify-between items-center border-b pb-1 text-green-600">
                Current Tests
                <span className="bg-green-200 text-green-800 px-2 rounded-full">
                  2
                </span>
              </li>
              <li className="flex justify-between items-center border-b pb-1 text-yellow-600">
                Upcoming Tests
                <span className="bg-yellow-200 text-yellow-800 px-2 rounded-full">
                  2
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="w-4/5 p-4 bg-white">
          <div className="grid grid-cols-7 gap-2 text-center mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div
                key={d}
                className="font-medium text-indigo-600 bg-blue-100 p-2 rounded"
              >
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">{renderDays()}</div>
        </div>
      </div>

      {/* Modal */}
      {selectedTest && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-xl w-80 shadow-lg overflow-hidden animate-[fadeIn_0.3s_ease]">
            {/* Header */}
            <div className="bg-purple-700 text-white p-4">
              <h2 className="text-lg font-bold">{selectedTest.subject} Test</h2>
              <p className="text-sm">Mathematics</p>
            </div>

            {/* Body */}
            <div className="p-4">
              {/* Topic */}
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-purple-100 p-2 rounded">
                  <FaBook className="text-purple-600" />
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Topic</p>
                  <p className="text-sm font-medium">{selectedTest.topic}</p>
                </div>
              </div>

              {/* Date */}
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-purple-100 p-2 rounded">
                  <FaCalendarAlt className="text-purple-600" />
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Date</p>
                  <p className="text-sm font-medium">{selectedTest.testDate}</p>
                </div>
              </div>

              {/* Time */}
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-purple-100 p-2 rounded">
                  <FaClock className="text-purple-600" />
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Time</p>
                  <p className="text-sm font-medium">{selectedTest.time}</p>
                </div>
              </div>

              {/* Score */}
              <div className="bg-green-50 text-center py-4 rounded-lg mb-3">
                <p className="text-green-600 text-2xl font-bold">{selectedTest.score}</p>
                <p className="text-gray-500 text-sm">
                  out of {selectedTest.total} points
                </p>
                <span className="bg-green-500 text-white px-2 py-1 rounded text-xs">
                  {selectedTest.grade}
                </span>
              </div>

              {/* Progress Bar */}
              <p className="text-sm text-gray-500 mb-1">Your Score</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${selectedTest.percentage}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-700">{selectedTest.percentage}%</p>
            </div>

            {/* Footer */}
            <div className="p-3 border-t">
              <button
                onClick={() => setSelectedTest(null)}
                className="w-full bg-gray-200 py-2 rounded hover:bg-gray-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Test;
