import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X } from 'lucide-react';
import './Header.css';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <div className="nav">
        <a href="#top" className="brand">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kamal Tailors emblem">
            <g fill="none" stroke="#B8862F" strokeWidth="1.4">
              <circle cx="100" cy="100" r="92"/>
              <circle cx="100" cy="100" r="68"/>
            </g>
            <text x="100" y="125" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontWeight="600" fontSize="54" fill="currentColor">KT</text>
            <text x="100" y="153" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9.5" letterSpacing="2.5" fill="currentColor">TAILOR'S · JULMI</text>
          </svg>
          <span className="brand-text">
            <span className="en">Kamal Tailor's</span>
            <span className="hi">कमल टेलर्स · Julmi</span>
          </span>
        </a>
        
        <nav className="links desktop-only">
          {['Services', 'Workshop', 'Visit Us'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="nav-link transition-transform hover:-translate-y-0.5"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="nav-cta">
          <a 
            href="tel:+919982199861" 
            className="btn btn-brass"
          >
            <Phone size={15} />
            <span className="btn-label">Call Now</span>
          </a>
          <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X color="var(--ink)" /> : <Menu color="var(--ink)" />}
          </button>
        </div>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.nav 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mobile-nav"
          >
            {['Services', 'Workshop', 'Visit Us'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                onClick={(e) => {
                  setTimeout(() => setIsOpen(false), 100);
                }}
                className="py-2 block w-full"
              >
                {item}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
