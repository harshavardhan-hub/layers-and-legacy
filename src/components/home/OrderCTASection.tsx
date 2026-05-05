'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function OrderCTASection() {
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
    offset: ["start center", "end end"]
  });

  // Desktop Animations
  const headingScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.6]);
  const headingX = useTransform(scrollYProgress, [0, 0.4], ["0%", "-10%"]);
  const headingY = useTransform(scrollYProgress, [0, 0.4], ["50%", "0%"]);
  const contentOpacity = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0.3, 0.6], [50, 0]);

  return (
    <section 
      ref={containerRef}
      style={{
        height: isMobile ? 'auto' : '150vh',
        backgroundColor: 'var(--bg-warm)',
        position: 'relative'
      }}
    >
      <div 
        style={{
          position: isMobile ? 'relative' : 'sticky',
          top: 0,
          height: isMobile ? 'auto' : '100vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          padding: isMobile ? 'var(--spacing-2xl) 0' : 0
        }}
      >
        <div className="container" style={{ width: '100%', display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'flex-start' : 'center', gap: 'var(--spacing-xl)' }}>
          
          <motion.div 
            style={isMobile ? { marginBottom: 'var(--spacing-lg)', opacity: 1, scale: 1, x: 0, y: 0, width: '100%' } : {
              flex: 1,
              scale: headingScale,
              x: headingX,
              y: headingY,
              transformOrigin: 'left center'
            }}
          >
            <h2 className="serif" style={{ fontSize: 'clamp(3.5rem, 6vw, 6rem)', lineHeight: 1, color: 'var(--text-espresso)' }}>
              Ready to order<br/><span className="italic">your dream cake?</span>
            </h2>
          </motion.div>

          <motion.div 
            style={isMobile ? { width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' } : {
              flex: 1,
              opacity: contentOpacity,
              y: contentY,
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--spacing-lg)'
            }}
            initial={isMobile ? { opacity: 0, y: 30 } : {}}
            whileInView={isMobile ? { opacity: 1, y: 0 } : {}}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div style={{ backgroundColor: '#fff', padding: 'var(--spacing-lg)', borderRadius: '8px', boxShadow: '0 20px 40px rgba(46,34,30,0.05)' }}>
              <h3 className="small-caps" style={{ marginBottom: 'var(--spacing-md)' }}>How to Preorder</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }} className="sans">
                <li style={{ display: 'flex', gap: '10px' }}>
                  <span style={{ color: 'var(--accent-rose)' }}>01.</span> Message us on WhatsApp
                </li>
                <li style={{ display: 'flex', gap: '10px' }}>
                  <span style={{ color: 'var(--accent-rose)' }}>02.</span> Discuss flavor & design
                </li>
                <li style={{ display: 'flex', gap: '10px' }}>
                  <span style={{ color: 'var(--accent-rose)' }}>03.</span> Confirm your booking date
                </li>
              </ul>
              
              <div style={{ marginTop: 'var(--spacing-lg)', borderTop: '1px solid var(--border-subtle)', paddingTop: 'var(--spacing-md)' }}>
                <p className="sans" style={{ fontSize: '0.9rem', color: 'rgba(46, 34, 30, 0.6)', marginBottom: 'var(--spacing-sm)' }}>Exclusively via WhatsApp</p>
                <p className="serif" style={{ fontSize: '2rem', marginBottom: 'var(--spacing-md)' }}>+91 93929 27686</p>
                <a href="https://wa.me/919392927686" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ width: '100%', textAlign: 'center' }}>
                  WhatsApp to Order
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
