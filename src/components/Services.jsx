import { motion } from 'framer-motion';
import { Scissors, Shirt, Users, Search, Ruler, Briefcase } from 'lucide-react';
import './Services.css';

const services = [
  {
    icon: <Users />,
    title: 'Sherwanis & Ethnic',
    desc: 'Traditional elegance crafted perfectly for grooms and festive occasions.'
  },
  {
    icon: <Shirt />,
    title: 'Shirts & Trousers',
    desc: 'Everyday wear with a perfect fit. Wide selection of premium cotton and blends.'
  },
  {
    icon: <Scissors />,
    title: 'Alterations',
    desc: 'Bring in your old favorites. We resize and repair to make them fit like new.'
  },
  {
    icon: <Ruler />,
    title: 'Precision Measuring',
    desc: 'Over 20 distinct measurements taken to ensure a flawless drape and contour.'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <div className="section-head center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="eyebrow center justify-center">What We Do</span>
          <h2>Our Services</h2>
          <p>From casual shirts to exquisite wedding sherwanis, we handle all men's tailoring needs with decades of experience.</p>
        </motion.div>
      </div>

      <motion.div 
        className="services-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {services.map((service, i) => (
          <motion.div 
            key={i} 
            className="service-card"
            variants={itemVariants}
            whileHover={{ y: -5, backgroundColor: 'var(--cream-soft)' }}
          >
            <div className="text-maroon mb-[20px] [&>svg]:w-[34px] [&>svg]:h-[34px]">
              {service.icon}
            </div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </motion.div>
        ))}
        </motion.div>
      </div>
    </section>
  );
}
