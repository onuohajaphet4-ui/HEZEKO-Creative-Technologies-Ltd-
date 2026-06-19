import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <motion.div
          className="about-card"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="card-content">
            <h3>Who We Are</h3>
            <p>
              HEZEKO Creative Technologies Ltd is a digital systems and
              innovation company helping businesses leverage technology,
              automation and AI to improve efficiency and accelerate growth.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">
            About HEZEKO
          </span>

          <h2>
            Driving Innovation Through
            Smart Digital Solutions
          </h2>

          <p>
            HEZEKO Creative Technologies Ltd is dedicated to helping
            startups, freelancers, and businesses embrace technology
            with confidence. We provide practical digital solutions,
            workflow optimization, automation, AI integration, and
            technology education that support sustainable growth.
          </p>

          <div className="about-features">

            <div>
              <FaCheckCircle />
              <span>Workflow Optimization</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>AI & Automation Integration</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>Digital Support Services</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>Technology Education</span>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default About;