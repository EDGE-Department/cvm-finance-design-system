// ProductsPage.jsx — grid of all 6 products
function ProductsPage({ onOpenProduct }) {
  return (
    <section style={{ background: 'var(--bg-hero)' }}>
      <div className="container">
        <div className="center" style={{ marginBottom: 36 }}>
          <span className="eyebrow">Our Loans</span>
          <h2 className="section-title">Pick the loan that fits your life</h2>
          <p className="section-lead">Tap a card to see requirements, documents, and how to apply.</p>
        </div>
        <div className="products-grid">
          {PRODUCTS.map(p => (
            <div key={p.id} className="product-card" onClick={() => onOpenProduct(p.id)}>
              <div className="img" style={p.img ? { backgroundImage: `url(${p.img})` } : { background: 'linear-gradient(180deg, #fffdf3, #fff8dc)', display: 'grid', placeItems: 'center' }}>
                {!p.img && <span style={{ fontFamily: 'var(--font-display)', color: 'var(--cvm-blue)', fontSize: 28, textAlign: 'center', padding: 20, textTransform: 'uppercase' }}>{p.name}</span>}
              </div>
              <div className="body">
                <h3>{p.name}</h3>
                <p>{p.blurb}</p>
                <span className="link">View details →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { ProductsPage });
