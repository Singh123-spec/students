import React, { useState } from "react";
import AssignmentTabs from "./AssignmentTabs";
import AssignmentCard from "./AssignmentCards";
import { FaHome } from "react-icons/fa";

const Assignment = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleActionClick = (label) => {
    if (label === "Submit Now") {
      setIsModalOpen(true);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "Pending":
        return (
          <AssignmentCard
            title="CS401 - Advanced Programming"
            subtitle="Final Project Submission"
            description="Build a complete web application using React and Node.js."
            due="Due in 2 days (Jul 20, 2023)"
            statusColor="border-orange-500"
            statusLabel="Pending"
            statusBg="bg-orange-100 text-orange-600"
            actionColor="bg-orange-500"
            actionLabel="Submit Now"
            onActionClick={() => handleActionClick("Submit Now")}
          />
        );
      case "Submitted":
        return (
          <AssignmentCard
            title="MATH301 - Linear Algebra"
            subtitle="Chapter 5 Exercises"
            description="Submit all solutions from chapter 5."
            statusColor="border-indigo-500"
            statusLabel="Submitted"
            statusBg="bg-indigo-100 text-indigo-600"
            actionColor="bg-indigo-500"
            actionLabel="Edit Submission"
          />
        );
      case "Graded":
        return (
          <AssignmentCard
            title="PHY101 - Physics"
            subtitle="Lab Report"
            description="Your lab report has been graded."
            statusColor="border-green-500"
            statusLabel="Graded"
            statusBg="bg-green-100 text-green-600"
            actionColor="bg-green-500"
            actionLabel="View Grade"
          />
        );
      default:
        return (
          <>
            <AssignmentCard
              title="CS401 - Advanced Programming"
              subtitle="Final Project Submission"
              description="Build a complete web application using React and Node.js."
              due="Due in 2 days (Jul 20, 2023)"
              statusColor="border-orange-500"
              statusLabel="Pending"
              statusBg="bg-orange-100 text-orange-600"
              actionColor="bg-orange-500"
              actionLabel="Submit Now"
              onActionClick={() => handleActionClick("Submit Now")}
            />
            <AssignmentCard
              title="MATH301 - Linear Algebra"
              subtitle="Chapter 5 Exercises"
              description="Submit all solutions from chapter 5."
              statusColor="border-indigo-500"
              statusLabel="Submitted"
              statusBg="bg-indigo-100 text-indigo-600"
              actionColor="bg-indigo-500"
              actionLabel="Edit Submission"
            />
            <AssignmentCard
              title="ENG201 - Technical Writing"
              subtitle="Research Paper Draft"
              description="Submit a draft of your research paper (min 5 pages) with proper citation."
              due="A (95/100)"
              statusColor="border-green-500"
              statusLabel="Graded"
              statusBg="bg-green-100 text-green-600"
              actionColor="bg-green-500"
              actionLabel="View Submission"
            />
          </>
        );
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Assignment</h2>
        <div className="flex items-center space-x-1 text-sm text-gray-500">
          <FaHome className="text-xl text-gray-600" />
          <span>/</span>
          <span>Assignment</span>
          <span>/</span>
          <span className="text-indigo-500 font-medium">Assignment</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-gray-100">
        <AssignmentTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Content */}
        <div className="bg-gray-100 min-h-screen flex flex-col ml-20 mr-20">
          {renderContent()}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50 px-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-3xl relative overflow-hidden">
            {/* Header */}
            <div className="flex justify-between items-center border-b px-6 py-4">
              <h2 className="text-lg font-semibold text-gray-800">Edit Submission</h2>
              <button
                className="text-gray-500 hover:text-gray-700 text-2xl font-light"
                onClick={() => setIsModalOpen(false)}
              >
                ×
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-6 space-y-6">
              {/* Title + Subtitle */}
              <div>
                <h3 className="text-lg font-medium text-gray-900">Research Paper Draft</h3>
                <p className="text-sm text-gray-600">ENG201 - Technical Writing</p>
              </div>

              {/* Current Submission */}
              <div className="bg-blue-100 text-blue-800 px-4 py-3 rounded-md flex items-center gap-2">
                <span className="text-lg">ℹ</span>
                <span className="font-medium">
                  Current Submission:{" "}
                  <span className="font-normal">
                    "The Midnight Journey" (short_story.docx)
                  </span>
                </span>
              </div>

              {/* File Upload */}
              <div className="border-2 border-dashed border-purple-300 rounded-lg p-6 text-center">
                <div className="text-purple-500 text-3xl mb-2">☁️</div>
                <p className="text-lg font-medium text-gray-800">Upload Revised Files</p>
                <p className="text-sm text-gray-500 mb-4">
                  Replace Your Current Submission With New Files
                </p>
                <button className="border border-purple-500 text-purple-500 px-4 py-1 rounded hover:bg-purple-50">
                  Select File
                </button>
              </div>

              {/* Submission Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-800 mb-1">
                  Submission Notes
                </label>
                <input
                  type="text"
                  placeholder="Explain what changes you made and why..."
                  className="w-full border rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring focus:ring-purple-300"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 flex gap-3 border-t">
              <button className="bg-purple-600 text-white px-4 py-2 rounded-md text-sm hover:bg-purple-700">
                Update Submission
              </button>
              <button
                className="border border-red-500 text-red-500 px-4 py-2 rounded-md text-sm hover:bg-red-50"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assignment;
