export default function GlutenFreeSection() {
  return (
    <section style={{ padding: 'var(--spacing-2xl) 0', backgroundColor: 'var(--bg-ivory)' }}>
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-xl)', alignItems: 'center' }}>
        
        <div style={{ flex: '1 1 400px' }}>
          <h2 className="serif" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', lineHeight: 1.1, marginBottom: 'var(--spacing-md)' }}>
            Delicious<br/>without limits.
          </h2>
        </div>

        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          <p className="sans" style={{ fontSize: '1.1rem', color: 'rgba(46, 34, 30, 0.8)' }}>
            We believe that dietary restrictions shouldn't mean a compromise on taste or beauty. Our gluten-free options are crafted with specialized artisanal blends, ensuring a tender crumb and exceptional flavor that rivals any traditional bake.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ 
              display: 'inline-block', 
              width: '12px', 
              height: '12px', 
              borderRadius: '50%', 
              backgroundColor: 'var(--accent-gold)' 
            }} />
            <span className="small-caps" style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>100% Gluten-Free Options Available</span>
          </div>
        </div>

      </div>
    </section>
  );
}
