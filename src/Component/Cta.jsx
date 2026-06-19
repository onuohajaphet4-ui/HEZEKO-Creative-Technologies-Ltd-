import React from 'react'
import { motion } from "framer-motion";
import './Cta.css'
const Cta = () => {
  return (
   <motion.div
      
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
   
    <div>
      <section className="cta">
  <div className="cta-content">
    <h2>Ready to Transform Your Business?</h2>

    <p>
      Let's build smarter systems, automate workflows,
      and unlock new opportunities through technology.
    </p>

    <a href="https://wa.me/2347035623701?text=Hello%20HEZEKO,%20I'm%20interested%20in%20your%20services."
  target="_blank"
  rel="noreferrer" className="cta-btn">
      Let's Work Together
    </a>
  </div>
</section>
    </div>
    </motion.div>
  )
}

export default Cta
