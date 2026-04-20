// CalculatorPage.jsx
function CalculatorPage() {
  const [amount, setAmount] = React.useState(50000);
  const [term, setTerm] = React.useState(12);
  const [loanType, setLoanType] = React.useState('pension');

  // Simple illustrative monthly payment calc: add-on interest ~1.5% / month
  const rates = { pension: 0.015, teachers: 0.012, ofw: 0.014, 'or-cr': 0.016, titulo: 0.013, motor: 0.018 };
  const rate = rates[loanType] || 0.015;
  const totalInterest = amount * rate * term;
  const monthly = (amount + totalInterest) / term;

  const format = n => '₱' + Math.round(n).toLocaleString('en-PH');

  return (
    <section>
      <div className="container-narrow">
        <div className="center" style={{ marginBottom: 28 }}>
          <span className="eyebrow">Loan Calculator</span>
          <h2 className="section-title">Compute your monthly payment</h2>
          <p className="section-lead">An estimate to help you plan. Final terms are confirmed at the branch.</p>
        </div>

        <div className="calc-card">
          <div className="calc-grid">
            <div>
              <div className="field">
                <label>Loan type</label>
                <select value={loanType} onChange={e => setLoanType(e.target.value)}>
                  <option value="pension">Pension Loan</option>
                  <option value="teachers">Private Teachers Loan</option>
                  <option value="ofw">OFW &amp; Seaman's Loan</option>
                  <option value="or-cr">Sangla OR/CR</option>
                  <option value="titulo">Sangla Titulo</option>
                  <option value="motor">Motorcycle Loan</option>
                </select>
              </div>
              <div className="field">
                <label>Loan amount</label>
                <input type="range" min="5000" max="500000" step="5000" value={amount} onChange={e => setAmount(+e.target.value)} className="slider" />
                <div className="row"><span>₱5,000</span><strong style={{ color: 'var(--cvm-blue)' }}>{format(amount)}</strong><span>₱500,000</span></div>
              </div>
              <div className="field">
                <label>Term (months)</label>
                <input type="range" min="3" max="36" step="1" value={term} onChange={e => setTerm(+e.target.value)} className="slider" />
                <div className="row"><span>3 mo</span><strong style={{ color: 'var(--cvm-blue)' }}>{term} months</strong><span>36 mo</span></div>
              </div>
            </div>
            <div className="calc-result">
              <div className="label">Estimated monthly payment</div>
              <div className="big">{format(monthly)}</div>
              <div className="sub">Total payable: {format(amount + totalInterest)}</div>
              <div className="sub" style={{ opacity: 0.7, fontSize: 12, marginTop: 14 }}>Indicative only — actual rate depends on loan product and approval.</div>
              <a className="btn btn-accent" style={{ marginTop: 18 }} href="#">Apply for this loan →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { CalculatorPage });
