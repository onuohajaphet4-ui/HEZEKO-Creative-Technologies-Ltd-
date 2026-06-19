import { useState } from "react";
import { FaBars, FaTimes, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import "./Navbar.css";
import logo from "../assets/Logo.jpg";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <div className="navbar-container">
        <a href="#home" className="logo-container">
          <img src={logo} alt="HEZEKO Logo" className="logo" />
          <div className="logo-text">
            <h3>HEZEKO</h3>
            <span>Creative Technologies</span>
          </div>
        </a>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>


        <a
  href="https://wa.me/2347035623701?text=Hello%20HEZEKO,%20I'm%20interested%20in%20your%20services."
  className="nav-btn"
  target="_blank"
  rel="noreferrer"
>
  Get Started <FaArrowRight />
</a>

        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      <div className={`mobile-menu ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

        <a
         href="https://wa.me/2347035623701?text=Hello%20HEZEKO,%20I'm%20interested%20in%20your%20services."
  target="_blank"
  rel="noreferrer"
          className="mobile-btn"
          onClick={() => setMenuOpen(false)}
        >
          Get Started
        </a>
      </div>
    </motion.nav>
  );
}

export default Navbar;