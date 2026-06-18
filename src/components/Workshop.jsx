import { motion } from 'framer-motion';
import './Workshop.css';

export default function Workshop() {
  return (
    <section id="workshop" className="workshop">
      <div className="wrap">
        <div className="section-head">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="eyebrow">Behind the Seams</span>
            <h2>Our Workshop</h2>
            <p>Every garment is constructed in-house by our master tailors. We don't outsource. We control the quality from the first cut to the final press.</p>
          </motion.div>
        </div>

        <div className="workshop-grid">
          <motion.div 
            className="workshop-photo"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img src="/luxury_fabric_texture.png" alt="Luxury Fabric Texture" />
            <div className="cap">Premium Fabric Selection</div>
          </motion.div>
          
          <motion.div 
            className="workshop-photo"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img src="/storefront.jpg" alt="Kamal Tailors Workshop" />
            <div className="cap">Our Workshop in Julmi</div>
          </motion.div>
        </div>

        <motion.p 
          className="workshop-text"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          We source fabrics from top mills and stock an extensive range of wools, linens, and silks. Our process involves traditional pattern drafting combined with modern finishing techniques to ensure your clothes look pristine and last for years.
        </motion.p>
      </div>
    </section>
  );
}
