import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--bg-ivory)', padding: 'var(--spacing-xl) 0 var(--spacing-md) 0', borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container">
        
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--spacing-md)', paddingBottom: 'var(--spacing-lg)', borderBottom: '1px solid var(--border-subtle)' }}>
          
          <div style={{ flex: '1 1 200px' }}>
            <Link href="/" style={{ display: 'inline-block' }}>
              <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <text x="50" y="65" fontFamily="var(--font-serif)" fontSize="48" fontWeight="600" fill="var(--text-espresso)" textAnchor="middle" fontStyle="italic">
                  L&L
                </text>
              </svg>
            </Link>
          </div>

          <div style={{ flex: '1 1 300px', textAlign: 'center' }}>
            <p className="serif italic" style={{ fontSize: '1.2rem', color: 'rgba(46, 34, 30, 0.8)' }}>
              "Every layer tells a story."
            </p>
          </div>

          <div style={{ flex: '1 1 200px', display: 'flex', justifyContent: 'flex-end', gap: 'var(--spacing-md)' }} className="small-caps">
            <a href="https://wa.me/919392927686" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>

        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 'var(--spacing-md)' }} className="sans">
          <p style={{ fontSize: '0.85rem', color: 'rgba(46, 34, 30, 0.6)' }}>Anantapur, Andhra Pradesh</p>
          <p style={{ fontSize: '0.85rem', color: 'rgba(46, 34, 30, 0.6)' }}>© {new Date().getFullYear()} Layers & Legacy. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}
