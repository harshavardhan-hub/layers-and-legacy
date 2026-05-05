'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const cakes = [
  { id: 1, src: '/gallery-cake-1.jpg', title: 'Floral' },
  { id: 2, src: '/gallery-cake-2.jpg', title: 'Minimalist' },
  { id: 3, src: '/gallery-cake-3.jpg', title: 'Tiered' },
  { id: 4, src: '/gallery-cake-4.jpg', title: 'Fruit' },
  { id: 5, src: '/gallery-cake-5.jpg', title: 'Geometric' },
  { id: 6, src: '/gallery-cake-6.jpg', title: 'Vintage' },
];

export default function CakeGallerySection() {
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
    offset: ["start start", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section 
      ref={containerRef}
      style={{
        height: isMobile ? 'auto' : '300vh',
        backgroundColor: 'var(--bg-ivory)',
        position: 'relative'
      }}
    >
      <div 
        style={{
          position: isMobile ? 'relative' : 'sticky',
          top: 0,
          height: isMobile ? 'auto' : '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          overflow: 'hidden',
          paddingTop: isMobile ? 'var(--spacing-2xl)' : 0,
          paddingBottom: isMobile ? 'var(--spacing-xl)' : 0,
        }}
      >
        <div className="container" style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h2 className="serif" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>Every cake is a canvas.</h2>
        </div>

        {isMobile ? (
          // Mobile: Infinite horizontal marquee
          <div 
            style={{ 
              display: 'flex', 
              overflowX: 'hidden', 
              paddingBottom: '20px',
              width: '100%'
            }}
          >
            <motion.div 
              style={{ display: 'flex', gap: '20px', width: 'max-content', paddingLeft: '5%' }}
              animate={{ x: ["0%", "calc(-50% - 10px)"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
            >
              {[...cakes, ...cakes].map((cake, idx) => (
                <div 
                  key={`${cake.id}-${idx}`} 
                  style={{ 
                    flex: '0 0 60vw', 
                    position: 'relative',
                    aspectRatio: '3/4'
                  }}
                >
                  <Image 
                    src={cake.src} 
                    alt={cake.title} 
                    fill 
                    sizes="(max-width: 768px) 60vw"
                    loading="lazy"
                    decoding="async"
                    style={{ objectFit: 'cover', borderRadius: '4px' }} 
                  />
                  <div className="small-caps" style={{ marginTop: '10px', textAlign: 'center' }}>{cake.title}</div>
                </div>
              ))}
            </motion.div>
          </div>
        ) : (
          // Desktop: Pinned horizontal scroll track
          <motion.div 
            style={{ 
              display: 'flex', 
              gap: '4vw', 
              x,
              paddingLeft: '5%',
              width: 'max-content'
            }}
          >
            {cakes.map((cake, idx) => (
              <CakeCard 
                key={cake.id} 
                cake={cake} 
                idx={idx} 
                scrollYProgress={scrollYProgress} 
              />
            ))}
          </motion.div>
        )}

        <div className="container" style={{ marginTop: 'var(--spacing-xl)', textAlign: 'center' }}>
          <Link href="/cakes" style={{ borderBottom: '1px solid var(--accent-rose)', paddingBottom: '4px', display: 'inline-block' }} className="sans">
            View All Cakes →
          </Link>
        </div>
      </div>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}

function CakeCard({ cake, idx, scrollYProgress }: { cake: any, idx: number, scrollYProgress: any }) {
  const cardProgress = useTransform(
    scrollYProgress,
    [Math.max(0, (idx - 1) * 0.15), idx * 0.15, Math.min(1, (idx + 1) * 0.15)],
    [0.9, 1.08, 0.9]
  );
  
  const textOpacity = useTransform(
    scrollYProgress,
    [Math.max(0, (idx - 1.5) * 0.15), idx * 0.15, Math.min(1, (idx + 1.5) * 0.15)],
    [0, 1, 0]
  );

  return (
    <motion.div 
      style={{ 
        width: '30vw', 
        maxWidth: '400px', 
        aspectRatio: '3/4', 
        position: 'relative',
        scale: cardProgress,
        transformOrigin: 'center center'
      }}
    >
      <Image 
        src={cake.src} 
        alt={cake.title} 
        fill
        sizes="(max-width: 768px) 80vw, 30vw"
        loading="lazy"
        decoding="async"
        style={{ objectFit: 'cover', borderRadius: '4px', boxShadow: '0 20px 40px rgba(46,34,30,0.1)' }} 
      />
      <motion.div 
        className="small-caps" 
        style={{ 
          position: 'absolute', 
          bottom: '-30px', 
          left: '0', 
          width: '100%', 
          textAlign: 'center',
          opacity: textOpacity
        }}
      >
        {cake.title}
      </motion.div>
    </motion.div>
  );
}
