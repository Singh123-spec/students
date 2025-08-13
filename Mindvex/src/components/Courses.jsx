import React from "react";
import {FaHome } from "react-icons/fa";

const courses = [
  {
    subject: "Mathematics",
    files: 5,
    description:
      "Master quadratic equations, functions, and advanced calculus concepts.",
    chapters: [
      {
        title: "Chapter - 1",
        materials: [
          { name: "Quadratic Equations Guide", type: "DOCX", size: "356 KB" },
          { name: "Quadratic Equations Guide", type: "PDF", size: "2.4 MB" },
          { name: "Quadratic Equations Guide", type: "Video", size: "15 MB" },
        ],
      },
      { title: "Chapter - 2" },
      { title: "Chapter - 3" },
      { title: "Chapter - 4" },
      { title: "Chapter - 5" },
    ],
  },
];

const subjectCards = [
  {
    subject: "Science",
    files: 8,
    desc: "Explore cell structures, chemical reactions, and scientific methods.",
    color: "bg-green-100",
    buttonColor: "bg-green-400",
  },
  {
    subject: "English",
    files: 5,
    desc: "Explore cell structures, chemical reactions, and scientific methods.",
    color: "bg-orange-100",
    buttonColor: "bg-orange-400",
  },
  {
    subject: "History",
    files: 8,
    desc: "Survey of world civilizations from ancient to modern times.",
    color: "bg-red-100",
    buttonColor: "bg-red-400",
  },
  {
    subject: "English",
    files: 5,
    desc: "Explore cell structures, chemical reactions, and scientific methods.",
    color: "bg-purple-100",
    buttonColor: "bg-purple-400",
  },
  {
    subject: "English",
    files: 5,
    desc: "Explore cell structures, chemical reactions, and scientific methods.",
    color: "bg-orange-100",
    buttonColor: "bg-orange-400",
  },
  {
    subject: "History",
    files: 8,
    desc: "Survey of world civilizations from ancient to modern times.",
    color: "bg-red-100",
    buttonColor: "bg-red-400",
  },
];

const CoursesPage = () => {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Courses</h2>
        <div className="flex items-center space-x-1 text-sm text-gray-500">
          <FaHome className="text-xl text-gray-600" />
          <span>/</span>
          <span>Courses</span>
          <span>/</span>
          <span className="text-indigo-500 font-medium">Courses</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar for detailed Mathematics view */}
        <div className="col-span-1 bg-white p-4 rounded-xl shadow-md border">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium bg-indigo-100 text-indigo-600 px-2 py-1 rounded">
              Mathematics
            </span>
            <span className="text-sm text-gray-600">5 Files</span>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            Master quadratic equations, functions, and advanced calculus
            concepts.
          </p>
          <button className="bg-indigo-500 text-white px-4 py-1 text-sm rounded mb-4">
            View Chapter
          </button>

          {/* Chapters */}
          {courses[0].chapters.map((chapter, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-center">
                <h2 className="font-medium text-gray-800">{chapter.title}</h2>
                <button className="text-indigo-500 text-sm">
                  View Material
                </button>
              </div>
              {chapter.materials && (
                <ul className="mt-2 space-y-2">
                  {chapter.materials.map((m, i) => (
                    <li
                      key={i}
                      className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded"
                    >
                      <div>
                        <p className="text-sm font-medium">{m.name}</p>
                        <p className="text-xs text-gray-500">
                          {m.type} · {m.size}
                        </p>
                      </div>
                      <button className="text-blue-500 hover:text-blue-700">
                        ⬇️
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Right side cards */}
        <div className="col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {subjectCards.map((card, idx) => (
            <div key={idx} className={`rounded-xl p-4 shadow-md ${card.color}`}>
              <div className="flex justify-between items-center mb-2">
                <span className={`text-sm font-medium text-gray-700`}>
                  {card.subject}
                </span>
                <span className="text-sm text-gray-600">
                  {card.files} files
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-4">{card.desc}</p>
              <button
                className={`${card.buttonColor} text-white px-4 py-1 text-sm rounded`}
              >
                View Materials
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;
