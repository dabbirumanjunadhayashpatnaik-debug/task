import Link from 'next/link';

export default function Home() {
  return (
    <main className="app-container" style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Decorative gradient overlay at the top */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '400px',
        background: 'linear-gradient(to bottom, rgba(255,177,141,0.2) 0%, rgba(15,15,17,0) 100%)',
        zIndex: 0,
        pointerEvents: 'none',
      }} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1, padding: '24px' }}>
        
        {/* Geometric Logo Graphic (Simulated with CSS shapes) */}
        <div style={{ marginBottom: '60px', position: 'relative', width: '200px', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', width: '100%', height: '100%', border: '2px solid rgba(255,255,255,0.1)', transform: 'rotate(45deg)', borderRadius: '24px' }}></div>
          <div style={{ position: 'absolute', width: '70%', height: '70%', border: '2px solid rgba(255,255,255,0.3)', transform: 'rotate(45deg)', borderRadius: '16px' }}></div>
          <div style={{ position: 'absolute', width: '40%', height: '40%', border: '2px solid rgba(255,255,255,0.5)', transform: 'rotate(45deg)', borderRadius: '8px' }}></div>
          <div style={{ width: '20%', height: '20%', background: 'linear-gradient(135deg, var(--brand-peach), var(--brand-orange))', transform: 'rotate(45deg)', borderRadius: '4px' }}></div>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 className="heading-1" style={{ marginBottom: '16px' }}>Create Tasks And<br />Keep Being Updated</h1>
          <p className="text-regular" style={{ maxWidth: '280px', margin: '0 auto' }}>
            Task manager allows you to make tasks and keep them in check and manage.
          </p>
        </div>

        {/* Carousel indicators */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '40px' }}>
          <div style={{ width: '24px', height: '4px', background: 'var(--brand-peach)', borderRadius: '2px' }}></div>
          <div style={{ width: '8px', height: '4px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px' }}></div>
          <div style={{ width: '8px', height: '4px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px' }}></div>
        </div>

        <Link href="/dashboard" className="btn-primary" style={{ width: '200px' }}>
          Start Now
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </Link>

      </div>
    </main>
  );
}
