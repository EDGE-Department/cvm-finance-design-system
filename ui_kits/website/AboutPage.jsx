// AboutPage.jsx
function AboutPage() {
  return (
    <>
      <section style={{ background: 'var(--bg-hero)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
            <div>
              <span className="eyebrow">About Us</span>
              <h1 style={{ fontSize: 'clamp(40px, 5vw, 64px)', margin: '10px 0', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.05 }}>
                Serving Filipinos since <span style={{ color: 'var(--cvm-blue)' }}>1994</span>.
              </h1>
              <p style={{ fontSize: 19, lineHeight: 1.55, color: 'var(--fg-1)' }}>
                CVM Finance and Credit Corporation is a 100% Filipino-owned lending company
                founded in 1994 (formerly CVM Lending Corporation). From a single branch in
                Taytay, Rizal, we've grown to 56 branches across Luzon — and we're still
                guided by the same two values: <b>Tiwala at Malasakit.</b>
              </p>
              <p style={{ fontFamily: 'var(--font-script)', fontStyle: 'italic', fontSize: 34, color: 'var(--cvm-blue)', margin: '14px 0 0' }}>
                Sulit ka dito!
              </p>
            </div>
            <div style={{ borderRadius: 24, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img src="../../assets/photos/team-angono-branch.jpg" alt="CVM Finance Angono branch team" />
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {[
              ['1994', 'Founded', '32+ years'],
              ['56', 'Branches', 'Across Luzon'],
              ['200+', 'Employees', 'Filipino team'],
              ['ISO', '9001:2015', 'Quality certified'],
            ].map(([n, l, s]) => (
              <div key={l} style={{ border: '1px solid var(--border-subtle)', borderRadius: 18, padding: 24 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 52, color: 'var(--cvm-blue)', letterSpacing: '-0.02em', lineHeight: 1 }}>{n}</div>
                <div style={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: 13, marginTop: 10, color: 'var(--fg-1)' }}>{l}</div>
                <div style={{ color: 'var(--fg-2)', fontSize: 13, marginTop: 4 }}>{s}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
            <div>
              <h2 style={{ fontSize: 36, fontWeight: 900, margin: '0 0 12px', color: 'var(--cvm-blue)' }}>Our Mission</h2>
              <p style={{ fontSize: 18, lineHeight: 1.6 }}>
                To provide accessible, honest financial solutions to every Filipino —
                pensioner, teacher, OFW, or entrepreneur — with <b>Tiwala at Malasakit</b>
                (Trust and Care).
              </p>
            </div>
            <div>
              <h2 style={{ fontSize: 36, fontWeight: 900, margin: '0 0 12px', color: 'var(--cvm-blue)' }}>Our Vision</h2>
              <p style={{ fontSize: 18, lineHeight: 1.6 }}>
                To be the most trusted community-based lending company in the Philippines,
                built on the dignity of every Filipino family we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="center" style={{ marginBottom: 24 }}>
            <span className="eyebrow">The Saint Joseph Group, Inc.</span>
            <h2 className="section-title">Sister companies</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {['CVM Pawnshop', 'CVM Land Inc.', 'Info Alchemy Corporation'].map(n => (
              <div key={n} style={{ border: '1px solid var(--border-subtle)', borderRadius: 18, padding: 28, textAlign: 'center' }}>
                <div style={{ width: 64, height: 64, borderRadius: 999, background: 'var(--cvm-blue)', color: 'var(--cvm-yellow)', fontWeight: 900, fontSize: 22, display: 'grid', placeItems: 'center', margin: '0 auto 14px', fontFamily: 'var(--font-display)' }}>
                  {n.split(' ').map(w => w[0]).join('').slice(0,3)}
                </div>
                <h3 style={{ margin: 0, fontWeight: 800 }}>{n}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

Object.assign(window, { AboutPage });
