// BranchesPage.jsx
const BRANCHES = {
  'NCR / Metro Manila': [
    'Caloocan', 'Guadalupe (Makati)', 'Lagro', 'Libertad (Pasay)', 'Litex',
    'Malabon', 'Mandaluyong', 'Marikina', 'Muntinlupa', 'Murphy (Cubao)',
    'Navotas', 'Novaliches', 'Paco', 'Parañaque – BF Sucat', 'Parañaque – Don Galo',
    'Pasig', 'Sauyo', 'Tandang Sora', 'Tayuman', 'Valenzuela', 'Villongco', 'Zabarte',
  ],
  'Rizal': ['Angono', 'Antipolo 1', 'Antipolo 2', 'Binangonan', 'Cainta (Junction)', 'Montalban / Rodriguez', 'Morong', 'Tanay', 'Taytay (Head Office)'],
  'Laguna': ['Cabuyao', 'Calamba', 'San Pedro', 'Sta. Cruz'],
  'Cavite': ['Bacoor', 'GMA', 'Tanza', 'Trece Martires'],
  'Batangas': ['Lemery', 'Lipa'],
  'Bulacan': ['Balagtas', 'Malolos', 'Meycauayan', 'Plaridel', 'Sta. Maria'],
  'Pampanga': ['Arayat', 'Mabalacat', 'Magalang', 'San Fernando'],
  'Tarlac': ['Camiling', 'Concepcion', 'Paniqui', 'Tarlac City'],
  'Nueva Ecija': ['Muñoz'],
};

function BranchesPage() {
  const [q, setQ] = React.useState('');
  const needle = q.trim().toLowerCase();

  return (
    <section>
      <div className="container">
        <div className="center" style={{ marginBottom: 28 }}>
          <span className="eyebrow">56 Branches · Luzon-wide</span>
          <h2 className="section-title">Find the branch nearest you</h2>
          <p className="section-lead">Walk in Monday to Saturday, 7:30 AM – 6:00 PM.</p>
        </div>

        <div style={{ maxWidth: 520, margin: '0 auto 32px' }}>
          <input
            type="search" value={q} onChange={e => setQ(e.target.value)}
            placeholder="Search city, municipality, or region…"
            style={{ width: '100%', height: 56, padding: '0 22px', fontSize: 16, border: '1.5px solid var(--border-strong)', borderRadius: 999, outline: 'none', fontFamily: 'var(--font-sans)', boxSizing: 'border-box' }}
          />
        </div>

        {Object.entries(BRANCHES).map(([region, branches]) => {
          const filtered = branches.filter(b =>
            !needle || b.toLowerCase().includes(needle) || region.toLowerCase().includes(needle)
          );
          if (filtered.length === 0) return null;
          return (
            <div key={region} className="region-section">
              <div className="region-title">
                <h3>{region}</h3>
                <span className="count">{filtered.length} branch{filtered.length > 1 ? 'es' : ''}</span>
              </div>
              <div className="branch-grid">
                {filtered.map(b => (
                  <div key={b} className="branch-card">
                    <h4>{b}</h4>
                    <div className="addr">Main road, {b}, {region.split(' / ')[0]}</div>
                    <div className="meta">📞 (02) 8285-4069 &nbsp;·&nbsp; 📱 +63 917 000 0000</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

Object.assign(window, { BranchesPage });
