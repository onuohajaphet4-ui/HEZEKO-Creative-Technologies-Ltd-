import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import emailjs from "@emailjs/browser";
import "./Contact.css";
import { useState } from "react";


const fadeLeft = {
    hidden: {
        opacity: 0,
        x: -50,
    },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.8,
        },
    },
};

const fadeRight = {
    hidden: {
        opacity: 0,
        x: 50,
    },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.8,
        },
    },
};

const stagger = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

function Contact() {


    const [formData, setFormData] = useState({
        name: "",
        email: "",
       subject: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setSuccess("");

        try {
            await emailjs.send(
                "service_unx957k",
                "template_gtm3tok",
                {
                    name: formData.name,
                    email: formData.email,
                    subject: formData.subject,
                    message: formData.message,
                },
                "mD8gZ4BWYiD011loZ"
            );

            setSuccess(
                "Message request sent successfully. We will contact you shortly."
            );

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: "",
            });

        } catch (error) {
            console.log(error);

            setSuccess(
                "Failed to send request. Please try again."
            );
        }

        setLoading(false);
    };
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-info"
          variants={fadeLeft}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
        >
          <span className="contact-tag">
            CONTACT US
          </span>

          <h2>
            Let's Build Something Amazing Together
          </h2>

          <p>
            Whether you need workflow automation,
            AI integration, digital support, or
            technology consulting, we're ready to help.
          </p>

          <div className="contact-item">
            <FaEnvelope />
            <div>
              <h4>Email</h4>
              <p>hezekocreativetech@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <FaPhoneAlt />
            <div>
              <h4>Phone</h4>
              <p>+2347035623701</p>
            </div>
          </div>

          <div className="contact-item">
            <FaMapMarkerAlt />
            <div>
              <h4>Location</h4>
              <p>
                Port Harcourt, Rivers State, Nigeria
              </p>
            </div>
          </div>
        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
           variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
        >
          <motion.input
            variants={fadeRight}
            type="text"
            placeholder="Your Name"
            required
            name="name"
            value={formData.name}
            onChange={handleChange}
          />

          <motion.input
                        variants={fadeRight}
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

          <motion.input
            variants={fadeRight}
            type="text"
            placeholder="Subject"
            required
            name="subject"
            value={formData.subject}
                        onChange={handleChange}
          />

          <motion.textarea
            variants={fadeRight}
            rows="6"
            placeholder="Tell us about your project..."
            required
            name="message"
            value={formData.message}
                        onChange={handleChange}
          ></motion.textarea>

           <motion.button
                        type="submit"
                        disabled={loading}
                        variants={fadeRight}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {loading
                            ? "Sending..."
                            : "Book Consultation"}
                    </motion.button>

                    {success && (
                        <motion.p
                            variants={fadeRight}
                            style={{
                                textAlign: "center",
                                marginTop: "15px",
                                color: success.includes("successfully")
                                    ? "green"
                                    : "red",
                            }}
                        >
                            {success}
                        </motion.p>
                    )}

        </motion.form>

      </div>
    </section>
  );
}

export default Contact;