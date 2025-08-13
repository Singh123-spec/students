import React, { useState } from "react";
import ExamTabs from "./ExamTabs";
import ExamCard from "./ExamCards";
import { FaHome } from "react-icons/fa";
import { FaDownload } from "react-icons/fa6";

// Data for Exam Schedule
const finalExamData = [
  { subject: "Mathematics", date: "24 July 2025", time: "09:00 AM - 12:00 PM", duration: "3 hours" },
  { subject: "Science", date: "25 July 2025", time: "09:00 AM - 12:00 PM", duration: "3 hours" },
  { subject: "History", date: "26 July 2025", time: "09:00 AM - 12:00 PM", duration: "3 hours" },
  { subject: "Mathematics", date: "24 July 2025", time: "09:00 AM - 12:00 PM", duration: "3 hours" },
  { subject: "Science", date: "25 July 2025", time: "09:00 AM - 12:00 PM", duration: "3 hours" },
  { subject: "History", date: "26 July 2025", time: "09:00 AM - 12:00 PM", duration: "3 hours" },
];

const midtermExamData = [
  { subject: "Mathematics", date: "24 July 2025", time: "09:00 AM - 12:00 PM", duration: "3 hours" },
  { subject: "Science", date: "25 July 2025", time: "09:00 AM - 12:00 PM", duration: "3 hours" },
  { subject: "History", date: "26 July 2025", time: "09:00 AM - 12:00 PM", duration: "3 hours" },
];

// Data for Results tab
const resultsData = [
  {
    title: "Final Exam",
    status: "Passed",
    date: "24 July 2025",
    percentage: "85%",
    grade: "A",
    marksObtained: "85%",
    maxMarks: "100%",
    classRank: "3",
    remarks: "Excellent",
  },
  {
    title: "Midterm Exam",
    status: "Passed",
    date: "24 July 2025",
    percentage: "85%",
    grade: "A",
    marksObtained: "85%",
    maxMarks: "100%",
    classRank: "3",
    remarks: "Excellent",
  },
];

const Examinations = () => {
  const [activeTab, setActiveTab] = useState("Exam Schedule");

  const renderResults = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4">
      {resultsData.map((result, index) => (
        <div key={index} className="bg-white shadow rounded-xl p-4">
          {/* Header */}
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-green-500 font-semibold bg-green-50 px-2 py-1 rounded">
              {result.status}
            </span>
            <span className="text-xs text-gray-500">{result.date}</span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold mb-2">{result.title}</h3>

          {/* Percentage & Progress */}
          <div className="text-center mb-3">
            <p className="text-sm font-medium">
              {result.percentage} ({result.grade})
            </p>
            <div className="w-full bg-gray-200 h-2 rounded-full mt-1">
              <div
                className="h-2 rounded-full"
                style={{ width: result.percentage, backgroundColor: "#4ade80" }}
              ></div>
            </div>
          </div>

          {/* Details */}
          <div className="text-sm text-gray-600 space-y-1">
            <div className="flex justify-between">
              <span>Marks Obtained</span>
              <span>{result.marksObtained}</span>
            </div>
            <div className="flex justify-between">
              <span>Max Marks</span>
              <span>{result.maxMarks}</span>
            </div>
            <div className="flex justify-between">
              <span>Class Rank</span>
              <span>{result.classRank}</span>
            </div>
            <div className="flex justify-between">
              <span>Remarks</span>
              <span>{result.remarks}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-between mt-4">
            <button className="bg-indigo-500 text-white px-4 py-1 rounded-full text-sm hover:bg-indigo-600">
              View
            </button>
            <button className="bg-teal-500 text-white px-4 py-1 rounded-full text-sm hover:bg-teal-600 flex items-center gap-1">
              <FaDownload size={14} /> Download
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "Results":
        return renderResults();
      case "Certificates":
        return <div className="p-6 text-center text-gray-600">No certificates found.</div>;
      default:
        return (
          <div className="space-y-8 p-4">
            {/* Final Exam Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Final Exam</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {finalExamData.map((exam, index) => (
                  <ExamCard key={index} {...exam} />
                ))}
              </div>
            </div>

            {/* Midterm Exam Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Midterm Exam</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {midtermExamData.map((exam, index) => (
                  <ExamCard key={index} {...exam} />
                ))}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Examinations and Results</h2>
        <div className="flex items-center space-x-1 text-sm text-gray-500">
          <FaHome className="text-xl text-gray-600" />
          <span>/</span>
          <span>Examinations and Results</span>
          <span>/</span>
          <span className="text-indigo-500 font-medium">Examinations and Results</span>
        </div>
      </div>

      {/* Tabs */}
      <ExamTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Tab Content */}
      {renderContent()}
    </div>
  );
};

export default Examinations;
