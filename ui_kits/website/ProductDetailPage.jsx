// ProductDetailPage.jsx
function ProductDetailPage({ productId, onBack, onNavigate }) {
  const p = PRODUCTS.find(x => x.id === productId) || PRODUCTS[0];
  return (
    <section>
      <div className="container">
        <a href="#" onClick={e => { e.preventDefault(); onBack(); }} style={{ display: 'inline-flex', gap: 6, color: 'var(--cvm-blue)', fontWeight: 700, marginBottom: 24 }}>← Back to all loans</a>
        <div className="product-detail-grid">
          <div>
            <div className="detail-poster" style={p.img ? { backgroundImage: `url(${p.img})` } : { background: 'linear-gradient(180deg, #fffdf3, #fff8dc)', display: 'grid', placeItems: 'center' }}>
              {!p.img && <span style={{ fontFamily: 'var(--font-display)', color: 'var(--cvm-blue)', fontSize: 44, textAlign: 'center', padding: 30, textTransform: 'uppercase' }}>{p.name}</span>}
            </div>
          </div>
          <div>
            <span className="eyebrow">{p.tagline}</span>
            <h1 style={{ fontSize: 'clamp(36px, 4vw, 52px)', margin: '8px 0 12px', fontWeight: 900, letterSpacing: '-0.02em' }}>{p.name}</h1>
            <p style={{ fontSize: 19, color: 'var(--fg-1)', lineHeight: 1.55, marginBottom: 20 }}>{p.blurb}</p>
            <div style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap' }}>
              <a className="btn btn-accent btn-lg" href="#" onClick={e => { e.preventDefault(); onNavigate('apply'); }}>Apply Now →</a>
              <a className="btn btn-outline btn-lg" href="#" onClick={e => { e.preventDefault(); onNavigate('calculator'); }}>Compute My Loan</a>
            </div>

            <h3 style={{ margin: '28px 0 12px' }}>Who can apply</h3>
            <ul className="check-list">
              {p.requirements.map((r, i) => <li key={i}>{r}</li>)}
            </ul>

            <h3 style={{ margin: '28px 0 12px' }}>Required documents</h3>
            <ul className="check-list">
              {p.documents.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { ProductDetailPage });
