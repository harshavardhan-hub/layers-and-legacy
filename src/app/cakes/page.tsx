import Footer from '@/components/Footer';
import CakesGrid from '@/components/cakes/CakesGrid';

export const metadata = {
  title: 'Our Cakes | Layers & Legacy',
};

export default function CakesPage() {
  return (
    <main>
      <div style={{ paddingTop: 'calc(var(--nav-height) + var(--spacing-xl))', backgroundColor: 'var(--bg-ivory)', minHeight: '100vh' }}>
        <div className="container" style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
          <h1 className="serif" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}>Our Cakes</h1>
          <p className="sans" style={{ maxWidth: '600px', margin: 'var(--spacing-md) auto', color: 'rgba(46, 34, 30, 0.8)' }}>
            A curated selection of our finest works. Each cake is custom-designed and crafted to order, reflecting the unique story of your celebration.
          </p>
        </div>
        
        <CakesGrid />
      </div>
      <Footer />
    </main>
  );
}
