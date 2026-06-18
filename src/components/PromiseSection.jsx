import { motion } from 'framer-motion';
import './PromiseSection.css';

export default function PromiseSection() {
  const cards = [
    { num: '01', text: "If the fit isn't right, we fix it at no extra cost until you are satisfied." },
    { num: '02', text: "We deliver on the promised date, or your stitching fees are waived." },
    { num: '03', text: "We stand by our seams. Any stitching failure within a year will be repaired free." }
  ];

  return (
    <section className="promise">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow">The Kamal Guarantee</span>
          <h2>Our Promise to You</h2>
          <p>We've been tailoring in Julmi for over two decades. Our reputation is built on trust, transparency, and a commitment to ensuring every customer walks out looking their absolute best.</p>
        </motion.div>

        <div className="promise-cards">
          {cards.map((card, i) => (
            <motion.div 
              key={i} 
              className="promise-card"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(243,234,216,0.1)' }}
            >
              <span className="num">{card.num}.</span>
              {card.text}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
