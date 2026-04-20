// Footer.jsx
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="grid">
          <div>
            <img src="../../assets/logo/cvm-finance-logo-white.svg" alt="CVM Finance" style={{ height: 56, marginBottom: 14 }} />
            <p style={{ margin: '0 0 8px', lineHeight: 1.6, fontSize: 14 }}>
              100% Filipino-owned lending company.<br/>
              Trusted since 1994. ISO 9001:2015 certified.
            </p>
            <p style={{ fontFamily: 'var(--font-script)', color: 'var(--cvm-yellow)', fontSize: 22, fontStyle: 'italic', margin: 0 }}>
              Sulit ka dito!
            </p>
          </div>
          <div>
            <h4>Loans</h4>
            <a href="#">Pension Loan</a>
            <a href="#">Private Teachers Loan</a>
            <a href="#">OFW &amp; Seaman's Loan</a>
            <a href="#">Sangla OR/CR</a>
            <a href="#">Sangla Titulo</a>
            <a href="#">Motorcycle Loan</a>
          </div>
          <div>
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">56 Branches</a>
            <a href="#">Careers</a>
            <a href="#">Loan Calculator</a>
            <a href="#">Contact</a>
          </div>
          <div>
            <h4>Head Office</h4>
            <p style={{ margin: '0 0 10px', fontSize: 14, lineHeight: 1.6 }}>
              #163 2nd Floor FEMS Bldg,<br/>
              L. Wood Street, Pantayin,<br/>
              Brgy. Dolores, Taytay, Rizal
            </p>
            <p style={{ margin: '0 0 4px', fontSize: 14 }}>(02) 8285-4069</p>
            <p style={{ margin: '0 0 10px', fontSize: 14 }}>(02) 8288-1605</p>
            <p style={{ margin: 0, fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>Mon–Sat · 7:30 AM – 6:00 PM</p>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} CVM Finance and Credit Corporation. Part of The Saint Joseph Group, Inc.</span>
          <span style={{ display: 'flex', gap: 14 }}>
            <a href="https://facebook.com/cvmfinanceandcredit">Facebook</a>
            <a href="https://linkedin.com/company/cvm-finance-credit-corp">LinkedIn</a>
            <a href="https://cvmfinance.com">cvmfinance.com</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Footer });
