import './Footer.css';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kamal Tailors emblem">
              <g fill="none" stroke="#B8862F" strokeWidth="1.4">
                <circle cx="100" cy="100" r="92"/>
                <circle cx="100" cy="100" r="68"/>
              </g>
              <text x="100" y="125" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontWeight="600" fontSize="54" fill="currentColor">KT</text>
            </svg>
            <span className="en">Kamal Tailor's</span>
          </div>
          
          <div className="footer-cols">
            <div className="footer-col">
              <h4>Contact</h4>
              <a href="tel:+919982199861">+91 99821 99861</a>
              <a href="https://wa.me/919982199861" target="_blank" rel="noreferrer">WhatsApp Us</a>
            </div>
            
            <div className="footer-col">
              <h4>Address</h4>
              <span>Mataji ki gali, Julmi</span>
              <span>Rajasthan 326519</span>
            </div>
            
            <div className="footer-col">
              <h4>Hours</h4>
              <span>Open All Day: 9AM - 8PM</span>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Kamal Tailors. All rights reserved.</span>
          <span>Julmi, Rajasthan</span>
        </div>
      </div>
    </footer>
  );
}
