import React from "react";

const ExamTabs = ({ activeTab, setActiveTab }) => {
  const tabs = ["Exam Schedule", "Results", "Certificates"];

  return (
    <div className="flex gap-3 bg-gray-100 p-2 rounded-md mb-4">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            activeTab === tab
              ? "bg-purple-600 text-white"
              : "bg-white text-black"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default ExamTabs;
