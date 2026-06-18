import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.8,
        ease: [0.21, 0.47, 0.32, 0.98]
      }
    })
  };

  return (
    <section className="hero" id="hero">
      <div className="hero-grid">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          className="hero-content"
        >
          <motion.span custom={1} variants={textVariants} className="eyebrow">
            Men's Tailors · Julmi, Rajasthan
          </motion.span>
          <motion.h1 custom={2} variants={textVariants}>
            Tailored to <em>the inch.</em>
          </motion.h1>
          <motion.p custom={3} variants={textVariants} className="lead">
            Kamal Tailor's fits the men of Julmi in sherwanis, kurta-pajama and everyday shirts — every piece cut and stitched to your own measurements, not the rack's.
          </motion.p>
          <motion.div custom={4} variants={textVariants} className="hero-ctas">
            <a 
              href="tel:+919982199861" 
              className="btn btn-brass"
            >
              <Phone size={16} />
              Call 099821 99861
            </a>
            <a 
              href="https://wa.me/919982199861?text=Hi%2C%20I%27d%20like%20to%20enquire%20about%20stitching%20at%20Kamal%20Tailors." 
              target="_blank" 
              rel="noreferrer"
              className="btn btn-outline"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
          </motion.div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="hero-photo"
        >
          <div className="frame-corner tl"></div>
          <div className="frame-corner tr"></div>
          <div className="frame-corner bl"></div>
          <div className="frame-corner br"></div>
          <motion.img 
            src="/tailor_workshop_premium.png" 
            alt="Tailor Workshop" 
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>
      </div>

      <div className="tape-strip">
        <div className="wrap">
          <div className="item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
            <span><b>100%</b> Custom Fit</span>
          </div>
          <div className="item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
            <span><b>Premium</b> Fabrics</span>
          </div>
          <div className="item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
            <span><b>Expert</b> Craftsmanship</span>
          </div>
        </div>
      </div>
    </section>
  );
}
