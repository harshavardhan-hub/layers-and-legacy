'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const allCakes = [
  { id: 1, src: '/hero-cake.jpg', title: 'The Masterpiece', desc: 'Hand-painted florals & blush' },
  { id: 2, src: '/signature-cake.jpg', title: 'The Signature', desc: 'Minimalist pure flavor' },
  { id: 3, src: '/gallery-cake-1.jpg', title: 'Floral Elegance', desc: 'Fondant & sugar blooms' },
  { id: 4, src: '/gallery-cake-2.jpg', title: 'Modern Drip', desc: 'Sleek edges & chocolate' },
  { id: 5, src: '/gallery-cake-3.jpg', title: 'The Wedding Tier', desc: 'Classic three-tier' },
  { id: 6, src: '/gallery-cake-4.jpg', title: 'Rustic Berry', desc: '100% Gluten-free' },
  { id: 7, src: '/gallery-cake-5.jpg', title: 'Geometric Mirror', desc: 'Luxury patisserie glaze' },
  { id: 8, src: '/gallery-cake-6.jpg', title: 'Vintage Rosette', desc: 'Pastel buttercream' },
  { id: 9, src: '/gluten-free-cake.jpg', title: 'The Alternative', desc: 'Decadent & wheat-free' },
];

export default function CakesGrid() {
  return (
    <section className="container" style={{ paddingBottom: 'var(--spacing-2xl)' }}>
      <div 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
          gap: 'var(--spacing-xl)',
          rowGap: 'var(--spacing-2xl)'
        }}
      >
        {allCakes.map((cake, idx) => (
          <motion.div 
            key={cake.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: (idx % 3) * 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}
          >
            <div 
              style={{ 
                position: 'relative', 
                width: '100%', 
                aspectRatio: idx % 4 === 0 ? '4/5' : '1/1', // Mix of aspect ratios for editorial feel
                borderRadius: '8px', 
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(46,34,30,0.05)'
              }}
            >
              <Image 
                src={cake.src}
                alt={cake.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                style={{ 
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease'
                }}
                className="cake-image-hover"
              />
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <h3 className="serif" style={{ fontSize: '1.8rem', color: 'var(--text-espresso)', marginBottom: '0.25rem' }}>{cake.title}</h3>
              <p className="sans small-caps" style={{ color: 'var(--accent-rose)' }}>{cake.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <style jsx global>{`
        .cake-image-hover:hover {
          transform: scale(1.05);
        }
      `}</style>
    </section>
  );
}
