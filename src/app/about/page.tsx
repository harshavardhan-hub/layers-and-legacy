import Image from 'next/image';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'About | Layers & Legacy',
};

export default function AboutPage() {
  return (
    <main style={{ backgroundColor: 'var(--bg-ivory)', paddingTop: 'calc(var(--nav-height) + var(--spacing-xl))' }}>
      <div className="container" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', paddingBottom: 'var(--spacing-xl)' }}>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-xl)', alignItems: 'center' }}>
          
          <div style={{ flex: '1 1 500px' }}>
            <h1 className="serif" style={{ fontSize: 'clamp(3rem, 5vw, 5rem)', lineHeight: 1.1, marginBottom: 'var(--spacing-lg)' }}>
              The Artist Behind the <span className="italic">Layers</span>
            </h1>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }} className="sans">
              <p style={{ fontSize: '1.1rem', color: 'rgba(46, 34, 30, 0.8)' }}>
                Layers & Legacy was born from a singular passion: elevating the humble cake into an unforgettable centerpiece. Founded by a certified cake stylist in Anantapur, our studio blends modern design principles with time-honored patisserie techniques.
              </p>
              <p style={{ fontSize: '1.1rem', color: 'rgba(46, 34, 30, 0.8)' }}>
                We believe that every celebration deserves a masterpiece. That’s why we operate exclusively on preorder, dedicating hours—sometimes days—to perfecting the flavors, textures, and visual poetry of a single cake.
              </p>
              <p style={{ fontSize: '1.1rem', color: 'rgba(46, 34, 30, 0.8)' }}>
                From delicate hand-painted florals to structural marvels, our goal is to translate your most cherished moments into an edible legacy.
              </p>
            </div>
            
            <div style={{ marginTop: 'var(--spacing-lg)' }}>
              <p className="small-caps" style={{ color: 'var(--accent-rose)', fontWeight: 600 }}>Certified Cake Stylist · Anantapur, AP</p>
            </div>
          </div>

          <div style={{ flex: '1 1 400px', position: 'relative', aspectRatio: '4/5', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(46,34,30,0.1)' }}>
            <Image 
              src="/cake-stylist.jpg"
              alt="Cake Stylist at Work"
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              priority
              style={{ objectFit: 'cover' }}
            />
          </div>

        </div>

      </div>
      <Footer />
    </main>
  );
}
