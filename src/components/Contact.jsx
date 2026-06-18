import { motion } from 'framer-motion';
import { MapPin, Phone, MessageCircle } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  return (
    <section id="visit-us" className="contact">
      <div className="wrap contact-wrap">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="section-head mb-40">
            <span className="eyebrow">Visit Us</span>
            <h2>Come in for a Fitting</h2>
          </div>

          <div className="contact-block">
            <div className="label">Location</div>
            <div className="value">
              Kamal Tailor's<br/>
              Mataji ki gali, Julmi<br/>
              Rajasthan 326519
            </div>
          </div>

          <div className="contact-block">
            <div className="label">Hours</div>
            <div className="value value-muted">
              Open All Day: 9:00 AM - 8:00 PM<br/>
            </div>
          </div>

          <div className="contact-block">
            <div className="label">Get in Touch</div>
            <div className="value">
              <a href="tel:+919982199861" className="contact-link">+91 99821 99861</a>
            </div>
          </div>

          <div className="contact-ctas">
            <a href="https://maps.google.com/?q=Kamal+Tailors+Julmi" target="_blank" rel="noreferrer" className="btn btn-outline-ink">
              <MapPin size={16} />
              Directions
            </a>
            <a href="https://wa.me/919982199861" target="_blank" rel="noreferrer" className="btn btn-brass">
              <MessageCircle size={16} />
              WhatsApp
            </a>
          </div>
        </motion.div>

        <motion.div 
          className="map-wrap"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14436.435759711585!2d75.981881!3d24.582882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39656700684f8dbd%3A0x7d0a9b6c0b3b9b0!2sJulmi%2C%20Rajasthan%20326519!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Kamal Tailor's Location"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}
