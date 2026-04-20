// HomePage.jsx — hero, products, why, testimonial
function HomePage({ onNavigate, onOpenProduct }) {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="grid">
            <div>
              <div className="hero-script">Sulit ka dito!</div>
              <h1 className="hero-display">Loans built<br/>for <em>Filipinos</em></h1>
              <p className="hero-lead">
                Fast, honest lending for pensioners, OFWs, teachers, and small business owners.
                Walk in to any of our 56 branches across Luzon.
              </p>
              <div className="hero-ctas">
                <a className="btn btn-primary btn-lg" href="#" onClick={e => { e.preventDefault(); onNavigate('products'); }}>
                  See Our Loans →
                </a>
                <a className="btn btn-outline btn-lg" href="#" onClick={e => { e.preventDefault(); onNavigate('calculator'); }}>
                  Compute My Loan
                </a>
              </div>
              <div className="hero-badges">
                <span className="trust-pill yellow">✓ ISO 9001:2015</span>
                <span className="trust-pill">SINCE 1994</span>
                <span className="trust-pill">100% FILIPINO-OWNED</span>
                <span className="trust-pill">56 BRANCHES</span>
              </div>
            </div>
            <div className="hero-photo" style={{ backgroundImage: 'url(../../assets/photos/about-who-we-are.png)' }} />
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section>
        <div className="container">
          <div className="center" style={{ marginBottom: 36 }}>
            <span className="eyebrow">Our Loans</span>
            <h2 className="section-title">Six ways to get the cash you need</h2>
            <p className="section-lead">Each loan is built around a real Filipino situation — a pension, a payroll, an OR/CR, a land title.</p>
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
                  <span className="link">Learn more →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY / STATS */}
      <section className="stats-band">
        <div className="container">
          <div className="center">
            <span className="eyebrow" style={{ color: 'var(--cvm-yellow)' }}>Tiwala at Malasakit</span>
            <h2 className="section-title">Why CVM Finance?</h2>
          </div>
          <div className="stats-grid">
            <div className="stat-card"><div className="num">1994</div><div className="label">Founded</div><div className="sub">32+ years serving Filipinos</div></div>
            <div className="stat-card"><div className="num">56</div><div className="label">Branches</div><div className="sub">NCR, Rizal, Cavite, Laguna, Bulacan +</div></div>
            <div className="stat-card"><div className="num">200+</div><div className="label">Employees</div><div className="sub">100% Filipino team</div></div>
            <div className="stat-card"><div className="num">ISO</div><div className="label">9001:2015</div><div className="sub">Quality certified</div></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section>
        <div className="container-narrow">
          <div className="testimonial">
            <blockquote>
              "Napakabait ng mga staff sa Angono branch. One day lang, approved na yung pension loan ko. Salamat CVM — sulit talaga!"
            </blockquote>
            <div className="cite">
              <div className="avatar">LR</div>
              <div className="who">
                <b>Lola Rosa, 68</b>
                <span>SSS Pensioner · Angono, Rizal</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ background: 'var(--cvm-yellow)', padding: '56px 0' }}>
        <div className="container center">
          <h2 className="section-title" style={{ color: 'var(--cvm-blue)' }}>Ready to apply?</h2>
          <p style={{ fontSize: 18, color: 'var(--cvm-blue)', maxWidth: 560, margin: '0 auto 24px' }}>
            Walk into any branch or start your application online. Approval as fast as one day.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a className="btn btn-primary btn-lg" href="#" onClick={e => { e.preventDefault(); onNavigate('apply'); }}>Apply Now →</a>
            <a className="btn btn-outline btn-lg" href="#" onClick={e => { e.preventDefault(); onNavigate('branches'); }}>Find a Branch</a>
          </div>
        </div>
      </section>
    </>
  );
}

Object.assign(window, { HomePage });
