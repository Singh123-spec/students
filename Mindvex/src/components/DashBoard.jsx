import React from "react";
import { FaHome } from "react-icons/fa";
import { IoChevronDown } from "react-icons/io5";

const Dashboard = () => {
  const results = [
    { subject: "Mathematics", score: 95, grade: "A+", color: "bg-teal-400" },
    { subject: "Science", score: 84, grade: "B", color: "bg-orange-400" },
    { subject: "English", score: 74, grade: "C", color: "bg-purple-500" },
    { subject: "History", score: 12, grade: "E", color: "bg-red-400" },
  ];
  const schedule = [
    {
      time: "09:00",
      subject: "Science",
      color: "border-purple-600 text-purple-600",
    },
    {
      time: "10:00",
      subject: "English Grammar",
      color: "border-teal-600 text-teal-600",
    },
    {
      time: "11:00",
      subject: "English",
      color: "border-orange-500 text-orange-500",
    },
    {
      time: "12:00",
      subject: "Mathematics",
      color: "border-red-500 text-red-500",
    },
    {
      time: "13:00",
      subject: "Science",
      color: "border-purple-600 text-purple-600",
    },
    // { time: "17:45", subject: "English Grammar", color: "border-teal-600 text-teal-600" },
    // { time: "12:45", subject: "English", color: "border-orange-500 text-orange-500" },
  ];
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Dashboard</h2>
        <div className="flex items-center space-x-1 text-sm text-gray-500">
          <FaHome className="text-xl text-gray-600" />
          <span>/</span>
          <span>Dashboard</span>
          <span>/</span>
          <span className="text-indigo-500 font-medium">Dashboard</span>
        </div>
      </div>
      {/* Today's Schedule & Test Results */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-purple-50 p-6 rounded-xl shadow w-full md:w-200">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Today's Schedule</h2>
            <select
              // onChange={handleChange}
              className="text-sm text-gray-700  rounded px-2 py-1 focus:outline-none"
            >
              <option value="Today">
                <IoChevronDown className="text-gray-500 " /> Today
              </option>
              <option value="Week">Week</option>
            </select>
          </div>

          {/* Schedule list */}
          <div className="space-y-6">
            {schedule.map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                {/* Time */}
                <div className="w-16 text-gray-600 text-sm">{item.time}</div>

                {/* Subject */}
                <div
                  className={`flex px-4 py-2 border-2 rounded-full font-medium text-sm text-center ${item.color}`}
                >
                  {item.subject}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-purple-50 p-6 rounded-xl shadow w-full md:w-200">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Recent Test Results</h2>
            <select
              // onChange={handleChange}
              className="text-sm text-gray-700  rounded px-2 py-1 focus:outline-none"
            >
              <option value="Today">
                <IoChevronDown className="text-gray-500 " /> Test Result
              </option>
              <option value="Week">Assignment Result</option>
            </select>
          </div>
          <hr className="mb-4" />

          {/* Progress Bars */}
          <div className="space-y-5">
            {results.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">
                    {item.subject}
                  </span>
                  <span className="text-sm font-semibold text-gray-600">
                    {item.score}% ({item.grade})
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className={`${item.color} h-2 rounded-full`}
                    style={{ width: `${item.score}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Button */}
          <div className="mt-6 text-right">
            <button className="bg-purple-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-purple-700">
              See More
            </button>
          </div>
        </div>
      </div>

      {/* Upcoming Assignments */}
      <div className="bg-white p-4 rounded shadow">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold">Upcoming Assignments</h3>
          <button className="bg-purple-600 font-medium text-white text-sm px-4 py-2">
            View All Assignments
          </button>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              title: "Math Homework",
              due: "Due Tomorrow",
              color: "text-red-600",
            },
            {
              title: "Science Project",
              due: "Due in 3 days",
              color: "text-blue-500",
            },
            {
              title: "English Reading",
              due: "Due in 7 days",
              color: "text-yellow-500",
            },
            {
              title: "History Essay",
              due: "Due Oct 19",
              color: "text-green-500",
            },
          ].map((assignment, i) => (
            <div key={i} className="border p-3 rounded shadow-sm">
              <h4 className="font-semibold">{assignment.title}</h4>
              <p className={`${assignment.color} text-sm font-medium`}>
                {assignment.due}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
