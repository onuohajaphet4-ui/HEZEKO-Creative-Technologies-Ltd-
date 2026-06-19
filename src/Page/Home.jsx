import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import "./Home.css";
import logo from "../assets/Logo.jpg";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hero-badge">
            Digital Systems • AI Integration • Innovation
          </span>

          <h1>
            Simplifying Technology For
            <span> Businesses, Freelancers </span>
            & Startups
          </h1>

          <p>
            HEZEKO Creative Technologies Ltd helps organizations
            optimize workflows, implement AI-powered solutions,
            and build efficient digital systems with clarity
            and confidence.
          </p>

          <div className="hero-buttons">
            <a href="https://wa.me/2347035623701?text=Hello%20HEZEKO,%20I'm%20interested%20in%20your%20services."
  target="_blank"
  rel="noreferrer" className="primary-btn">
              Get Started <FaArrowRight />
            </a>

            <a href="#services" className="secondary-btn">
              Explore Services
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>4+</h3>
              <span>Core Services</span>
            </div>

            <div>
              <h3>100%</h3>
              <span>Remote Delivery</span>
            </div>

            <div>
              <h3>AI</h3>
              <span>Powered Solutions</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <img src={logo} alt="HEZEKO Logo" />
        </motion.div>

      </div>

      <hr  />
    </section>
  );
}

export default Hero;