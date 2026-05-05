'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Image from 'next/image';

export default function SignatureCakeSection() {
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
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Desktop: Rotate Y 5deg to -5deg. Mobile: Subtle scale pulse instead of 3D rotation.
  const rotateY = useTransform(smoothProgress, [0, 1], [5, -5]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.95, 1.02, 0.95]);
  
  // Dynamic shadow
  const shadowX = useTransform(smoothProgress, [0, 1], [-20, 20]);
  const shadowString = useTransform(
    shadowX,
    (x) => `${x}px 30px 60px rgba(46, 34, 30, 0.15)`
  );

  return (
    <section 
      ref={containerRef}
      style={{
        padding: 'var(--spacing-2xl) 0',
        backgroundColor: 'var(--bg-warm)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}
    >
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h2 className="serif" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: 'var(--spacing-xl)', textAlign: 'center' }}>
          The cake that started it all
        </h2>

        <motion.div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '600px',
            aspectRatio: '3/4',
            perspective: '1000px',
            willChange: 'transform'
          }}
        >
          <motion.div
            style={{
              width: '100%',
              height: '100%',
              position: 'relative',
              rotateY: isMobile ? 0 : rotateY,
              scale: isMobile ? scale : 1,
              boxShadow: shadowString,
              borderRadius: '8px',
              overflow: 'hidden',
              transformStyle: 'preserve-3d'
            }}
          >
            <Image 
              src="/signature-cake.jpg"
              alt="Signature single-tier cake on a marble stand"
              fill
              sizes="(max-width: 768px) 100vw, 600px"
              loading="lazy"
              decoding="async"
              style={{ objectFit: 'cover' }}
            />
          </motion.div>
        </motion.div>

        <motion.p 
          className="serif italic"
          style={{
            marginTop: 'var(--spacing-lg)',
            fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
            color: 'var(--text-espresso)',
            opacity: 0.8,
            textAlign: 'center',
            maxWidth: '500px'
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 0.8, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          A minimalist expression of pure flavor, grounded on a cool marble stand. Perfected over years.
        </motion.p>
      </div>
    </section>
  );
}
