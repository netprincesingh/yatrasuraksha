import React from "react";
import Navbar from "./components/navbar/Navbar";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";


import Dashboard from "./screens/dashboard/Dashboard";
import CreateID from "./screens/create/CreateId";
import Incident from "./screens/incident/Incident";
import Profile from "./screens/profile/Profile";



const App = () => {
  return (
    <Router>
      <div className="container">

        <Navbar />

        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-id" element={<CreateID />} />
          <Route path="/incident" element={<Incident />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>


      </div>
    </Router>
  );
}

export default App;

