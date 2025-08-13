import React from "react";
import { FaRegClock, FaRegCalendarAlt } from "react-icons/fa";
import { BsClockHistory } from "react-icons/bs";

const subjectColors = {
  Mathematics: "border-orange-500 text-orange-500",
  Science: "border-indigo-500 text-indigo-500",
  History: "border-teal-500 text-teal-500",
};

const iconColors = {
  Mathematics: "text-orange-500",
  Science: "text-indigo-500",
  History: "text-teal-500",
};

const ExamCards = ({ subject, date, time, duration }) => {
  const borderColor = subjectColors[subject] || "border-gray-300";
  const iconColor = iconColors[subject] || "text-gray-500";

  return (
    <div className={`border-l-4 ${borderColor} bg-white rounded-md shadow p-4`}>
      <h3 className="font-semibold text-base text-gray-800">{subject}</h3>
      
      <div className="mt-2 flex items-center text-sm text-gray-600">
        <FaRegCalendarAlt className={`mr-2 ${iconColor}`} />
        <span>Date</span>: {date}
      </div>

      <div className="mt-2 flex items-center text-sm text-gray-600">
        <FaRegClock className={`mr-2 ${iconColor}`} />
        <span>Time</span>: {time}
      </div>

      <div className="mt-2 flex items-center text-sm text-gray-600">
        <BsClockHistory className={`mr-2 ${iconColor}`} />
        <span>Duration</span>: {duration}
      </div>
    </div>
  );
};

export default ExamCards;
