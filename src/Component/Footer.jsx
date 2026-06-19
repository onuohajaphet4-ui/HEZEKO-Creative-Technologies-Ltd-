import "./Footer.css";

import {
  FaWhatsapp,
  FaLinkedinIn,
  FaFacebookF,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <h2>HEZEKO</h2>

          <p>
            Empowering businesses through digital systems,
            workflow automation, AI integration, and
            technology-driven innovation.
          </p>

          <div className="social-icons">

            <a
              href="https://wa.me/2347035623701"
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp />
            </a>

            <a
              href="https://www.linkedin.com/company/hezeko-creative-technologies-ltd/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://www.facebook.com/hezekocreativetech"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebookF />
            </a>

          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Info</h3>

          <p>
            <FaEnvelope />
            hezekocreativetech@gmail.com
          </p>

          <p>
            <FaPhoneAlt />
            +2347035623701
          </p>

          <p>
            <FaMapMarkerAlt />
            Port Harcourt, Rivers State, Nigeria
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 HEZEKO Creative Technologies Ltd.
          All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;