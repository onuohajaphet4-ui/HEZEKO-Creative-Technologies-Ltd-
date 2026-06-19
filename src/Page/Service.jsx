import { motion } from "framer-motion";
import {
  FaRobot,
  FaCogs,
  FaLaptopCode,
  FaGraduationCap,
} from "react-icons/fa";
import "./Service.css";
import Cta from '../Component/Cta'

function Services() {
  const services = [
    {
      icon: <FaCogs />,
      title: "Digital Systems & Workflow Optimization",
      desc: "Streamline operations, improve efficiency and eliminate repetitive bottlenecks through modern digital systems."
    },
    {
      icon: <FaRobot />,
      title: "Automation & AI Integration",
      desc: "Implement AI-powered solutions and workflow automation that increase productivity and reduce manual effort."
    },
    {
      icon: <FaLaptopCode />,
      title: "Digital Support Services",
      desc: "Reliable technical assistance and digital support tailored to businesses operating in a modern environment."
    },
    {
      icon: <FaGraduationCap />,
      title: "Technology Education & Capacity Building",
      desc: "Empowering individuals and organizations through practical technology training and digital literacy programs."
    }
  ];

  return (
    
    <section className="services" id="services">
      <div className="services-container">

        <motion.div
          className="services-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>OUR SERVICES</span>

          <h2>
            Smart Solutions For Modern
            Businesses
          </h2>

          <p>
            We help organizations simplify technology,
            automate workflows and unlock growth through
            practical digital innovation.
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              className="service-card"
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.desc}</p>

              <span className="service-number">
                0{index + 1}
              </span>
            </motion.div>
          ))}
        </div>

      </div>

      <Cta/>
    </section>
  );
}

export default Services;