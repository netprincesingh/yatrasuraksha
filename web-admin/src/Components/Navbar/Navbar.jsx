
import React, { useState } from "react";
import "./Navbar.css";
import logo1 from "../../assets/logo.jpg";           // small logo icon
import logo_light from "../../assets/unnamed.png";  // Yatra Suraksha text logo
import { FaTachometerAlt, FaPlusCircle, FaExclamationTriangle, FaUser } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {


  const location = useLocation();
  const [hovered, setHovered] = useState("");

  return (
    <div className="navbar">


      <div className="logo-container">
        <img src={logo1} alt="Logo Icon" className="logo-icon" />
        <img src={logo_light} alt="Yatra Suraksha" className="logo" />
      </div>



      <ul>
        <li
          onMouseEnter={() => setHovered("dashboard")}
          onMouseLeave={() => setHovered("")}
        >
          <Link
            to="/dashboard"
            className={location.pathname === "/dashboard" ? "active-link" : ""}
          >
            <FaTachometerAlt
              className={`nav-icon ${hovered === "dashboard" ? "hovered-icon" : ""}`}
            />
            Dashboard
          </Link>
        </li>

        <li
          onMouseEnter={() => setHovered("create-id")}
          onMouseLeave={() => setHovered("")}
        >
          <Link
            to="/create-id"
            className={location.pathname === "/create-id" ? "active-link" : ""}
          >
            <FaPlusCircle
              className={`nav-icon ${hovered === "create-id" ? "hovered-icon" : ""}`}
            />
            Create ID
          </Link>
        </li>

        <li
          onMouseEnter={() => setHovered("incident")}
          onMouseLeave={() => setHovered("")}
        >
          <Link
            to="/incident"
            className={location.pathname === "/incident" ? "active-link" : ""}
          >
            <FaExclamationTriangle
              className={`nav-icon ${hovered === "incident" ? "hovered-icon" : ""}`}
            />
            Incident
          </Link>
        </li>

        <li
          onMouseEnter={() => setHovered("profile")}
          onMouseLeave={() => setHovered("")}
        >
          <Link
            to="/profile"
            className={location.pathname === "/profile" ? "active-link" : ""}
          >
            <FaUser
              className={`nav-icon ${hovered === "profile" ? "hovered-icon" : ""}`}
            />
            Profile
          </Link>
        </li>
      </ul>

      

      
      <div className="search-box">
        <input type="text" placeholder="Search..." />
      </div>
    </div>
  );
};

export default Navbar;



