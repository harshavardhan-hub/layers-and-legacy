'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Background color morphing
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 1],
    ['#FDFBF7', '#FAF7F2']
  );

  // Split text animation setup
  const titleLine1 = "Every layer";
  const titleLine2 = "tells a story.";

  const textY = useTransform(scrollYProgress, [0, 0.5], [0, -50]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <motion.section 
      ref={containerRef}
      style={{
        height: '200vh',
        position: 'relative',
        backgroundColor
      }}
    >
      <div 
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 5%',
          maxWidth: 'var(--max-width)',
          margin: '0 auto'
        }}
      >
        <div className="hero-content-wrapper" style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column' }}>
          <motion.div 
            style={{ y: textY, opacity: textOpacity }}
            className="hero-text-container"
          >
            <h1 className="serif" style={{ fontSize: 'clamp(4rem, 10vw, 8rem)', lineHeight: 1, letterSpacing: '-0.02em', color: 'var(--text-espresso)' }}>
              <span style={{ display: 'block', fontWeight: 400 }}>{titleLine1}</span>
              <span style={{ display: 'block', fontStyle: 'italic', marginLeft: '5vw' }}>{titleLine2}</span>
            </h1>
          </motion.div>
          
          <motion.div 
            className="hero-subtext-container"
            style={{ 
              y: textY, 
              opacity: textOpacity,
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}
          >
            <div style={{ width: '45%', maxWidth: '400px', height: '1px', backgroundColor: 'var(--border-subtle)' }} />
            <div style={{ display: 'flex', gap: '2rem' }}>
              <span className="small-caps">Anantapur, India</span>
              <span className="small-caps">Exclusively on Preorder</span>
            </div>
          </motion.div>
        </div>

        <motion.div 
          style={{
            position: 'absolute',
            right: '5%',
            top: '12%',
            width: '45vw',
            maxWidth: '600px',
            aspectRatio: '4/5',
            y: imageY,
            scale: imageScale,
            zIndex: 1
          }}
          className="hero-image-wrapper"
        >
          <Image 
            src="/hero-cake.jpg"
            alt="Stunning white and blush floral cake"
            fill
            sizes="(max-width: 768px) 100vw, 45vw"
            priority
            style={{ objectFit: 'cover', borderRadius: '4px' }}
          />
        </motion.div>
      </div>

      <style jsx>{`
        .hero-content-wrapper {
          margin-top: 10vh;
        }
        .hero-subtext-container {
          margin-top: 8vh;
        }

        @media (max-width: 768px) {
          .hero-content-wrapper {
            margin-top: 28vh;
          }
          .hero-subtext-container {
            margin-top: 6vh;
          }
          .hero-image-wrapper {
            position: relative !important;
            width: 100% !important;
            max-width: 100% !important;
            right: auto !important;
            top: auto !important;
            margin-top: 2rem;
            aspectRatio: 1/1 !important;
          }
          .hero-text-container h1 {
            font-size: 3.5rem !important;
          }
          .hero-text-container h1 span:last-child {
            margin-left: 2rem !important;
          }
        }
      `}</style>
    </motion.section>
  );
}
