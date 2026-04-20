// Header.jsx
function Header({ active = 'home', onNavigate = () => {} }) {
  const links = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'branches', label: 'Branches' },
    { id: 'calculator', label: 'Calculator' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];
  return (
    <header className="site-header">
      <div className="container inner">
        <a className="brand" href="#" onClick={e => { e.preventDefault(); onNavigate('home'); }}>
          <img src="../../assets/logo/cvm-finance-logo.svg" alt="CVM Finance" />
        </a>
        <nav className="nav">
          {links.map(l => (
            <a key={l.id} href="#" className={active === l.id ? 'active' : ''}
               onClick={e => { e.preventDefault(); onNavigate(l.id); }}>{l.label}</a>
          ))}
          <a className="nav-cta" href="#" onClick={e => { e.preventDefault(); onNavigate('apply'); }}>Apply Now</a>
        </nav>
      </div>
    </header>
  );
}

Object.assign(window, { Header });
