import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/DashBoard";
import Courses from "./components/Courses"; 
import Test from "./components/Test"; 
import Assignment from "./components/Assignments/Assignment"; 
import Examinations from "./components/Examinations/Examinations"; 

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="flex">
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        <div className="flex-1">
          <Navbar setIsSidebarOpen={setIsSidebarOpen} />
          <div className="p-4">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/Test" element={<Test />} />
              <Route path="/Assignment" element={<Assignment/>} />
              <Route path="/Examinations" element={<Examinations/>} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
