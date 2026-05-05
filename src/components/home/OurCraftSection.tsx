'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function OurCraftSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  const ingredients = [
    { word: "flour", delay: 0.2, top: "20%", left: "60%" },
    { word: "butter", delay: 0.4, top: "40%", left: "30%" },
    { word: "love", delay: 0.6, top: "60%", left: "70%" },
    { word: "precision", delay: 0.8, top: "80%", left: "40%" },
  ];

  return (
    <section 
      ref={containerRef}
      style={{
        padding: 'var(--spacing-2xl) 0',
        backgroundColor: '#F8F6F0', // Slightly warmer ivory surface offset
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', minHeight: '80vh' }}>
        
        {/* Left Side: Editorial Text */}
        <div style={{ flex: '1 1 500px', paddingRight: '5%', position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="serif" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', marginBottom: 'var(--spacing-md)' }}>
              Our Craft
            </h2>
            <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--accent-rose)', marginBottom: 'var(--spacing-lg)' }} />
            <p className="sans" style={{ fontSize: '1.1rem', marginBottom: 'var(--spacing-md)', color: 'rgba(46, 34, 30, 0.8)' }}>
              Every creation that leaves our studio is a labor of love, designed specifically for your celebration. We believe that a cake should be as breathtaking as it is delicious.
            </p>
            <p className="sans" style={{ fontSize: '1.1rem', color: 'rgba(46, 34, 30, 0.8)' }}>
              Using only the finest ingredients—pure butter, artisanal flour, and an obsessive attention to detail—each layer is baked to perfection and hand-decorated by a certified cake stylist. This is where art meets patisserie.
            </p>
          </motion.div>
        </div>

        {/* Right Side: Animated SVG Flourish */}
        <div style={{ flex: '1 1 400px', position: 'relative', height: '600px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          
          <svg width="100%" height="100%" viewBox="0 0 400 600" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', top: 0, left: 0 }}>
            <motion.path 
              d="M 200 50 C 300 150, 100 250, 200 350 C 300 450, 100 550, 200 600" 
              stroke="var(--accent-gold)" 
              strokeWidth="2" 
              strokeLinecap="round" 
              fill="transparent"
              style={isMobile ? { pathLength: 1 } : { pathLength }}
              initial={isMobile ? { pathLength: 0, opacity: 0 } : {}}
              whileInView={isMobile ? { pathLength: 1, opacity: 1 } : {}}
              transition={isMobile ? { duration: 2, ease: "easeInOut" } : {}}
            />
          </svg>

          {ingredients.map((item, idx) => (
            <IngredientWord 
              key={idx} 
              item={item} 
              isMobile={isMobile} 
              scrollYProgress={scrollYProgress} 
            />
          ))}
        </div>

      </div>
    </section>
  );
}

function IngredientWord({ item, isMobile, scrollYProgress }: { item: any, isMobile: boolean, scrollYProgress: any }) {
  const opacity = isMobile ? 1 : useTransform(scrollYProgress, [item.delay - 0.1, item.delay + 0.1], [0, 1]);
  const y = isMobile ? 0 : useTransform(scrollYProgress, [item.delay - 0.1, item.delay + 0.1], [20, 0]);
  
  return (
    <motion.div
      className="serif italic"
      style={{
        position: 'absolute',
        top: item.top,
        left: item.left,
        fontSize: '2rem',
        color: 'var(--accent-rose)',
        opacity: isMobile ? 0 : opacity,
        y: isMobile ? 20 : y,
        pointerEvents: 'none'
      }}
      initial={isMobile ? { opacity: 0, y: 20 } : {}}
      whileInView={isMobile ? { opacity: 1, y: 0 } : {}}
      transition={isMobile ? { delay: item.delay, duration: 0.8 } : {}}
      viewport={{ once: true }}
    >
      {item.word}
    </motion.div>
  );
}
