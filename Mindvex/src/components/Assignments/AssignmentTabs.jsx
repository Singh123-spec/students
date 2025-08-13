import React from "react";

const AssignmentTabs = ({ activeTab, setActiveTab }) => {
  const tabs = ["All Assignments", "Pending", "Submitted", "Graded"];

  return (
    <div className="flex gap-3 bg-gray-100 p-2 rounded-md mb-4">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            activeTab === tab
              ? "bg-indigo-600 text-white"
              : "bg-white text-gray-800"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};
        
export default AssignmentTabs;
