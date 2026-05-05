'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "The most beautiful cake I have ever seen. It felt like a crime to cut it, but the taste was even better than the design.",
    name: "Aarti R."
  },
  {
    quote: "Layers & Legacy created our wedding cake. It was a masterpiece that perfectly captured our story. Absolutely flawless.",
    name: "Meera & Siddharth"
  }
];

export default function TestimonialSection() {
  return (
    <section style={{ padding: 'var(--spacing-2xl) 0', backgroundColor: '#FFFFFF' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)', alignItems: 'center' }}>
        
        {testimonials.map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: idx * 0.2 }}
            style={{ textAlign: 'center', maxWidth: '800px' }}
          >
            <p className="serif italic" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--text-espresso)', marginBottom: 'var(--spacing-md)' }}>
              "{item.quote}"
            </p>
            <p className="small-caps" style={{ color: 'var(--accent-rose)', fontWeight: 600 }}>
              — {item.name}
            </p>
          </motion.div>
        ))}

      </div>
    </section>
  );
}
