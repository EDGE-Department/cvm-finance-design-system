// Products data
const PRODUCTS = [
  {
    id: 'pension', name: 'Pension Loan',
    tagline: 'SSS · GSIS · PVAO',
    blurb: 'Cash loan for pensioners. Your monthly pension is your ticket to cash today.',
    img: '../../assets/products/pension-loan.png',
    pill: 'SSS LOAN  |  GSIS LOAN  |  PVAO LOAN',
    requirements: [
      'SSS, GSIS, or PVAO pensioner, ages 60–85',
      '2 valid government IDs',
      'Latest pension voucher or ATM card',
      'Proof of billing (any month, last 3)',
    ],
    documents: [
      'Pensioner ID / UMID',
      'Latest 3 months pension slip',
      'ATM card + PIN (for auto-debit)',
      'Barangay clearance',
    ],
  },
  {
    id: 'teachers', name: 'Private Teachers Loan',
    tagline: 'Salary-based · payroll deduction',
    blurb: 'For teachers and staff of accredited private schools. Repayment through payroll deduction.',
    img: '../../assets/products/private-teachers-loan.png',
    pill: 'TEACHERS  |  STAFF  |  ADMIN',
    requirements: [
      'Regular employee of accredited school',
      'At least 1 year tenure',
      'Age 21–60',
      'School must be on CVM partner list',
    ],
    documents: [
      'Company ID + another valid ID',
      'Latest payslip (last 3 months)',
      'Certificate of Employment',
      'Accomplished application form',
    ],
  },
  {
    id: 'ofw', name: "OFW & Seaman's Loan",
    tagline: 'Land-based & sea-based',
    blurb: 'Cash loan for overseas Filipino workers, seafarers, and their families here in the Philippines.',
    img: '../../assets/products/ofw-seaman-loan.png',
    pill: 'LAND-BASED  |  SEA-BASED',
    requirements: [
      'Active OFW or seafarer contract',
      'Or immediate family member in the Philippines',
      '2 valid government IDs',
      'Remittance history or contract copy',
    ],
    documents: [
      'Valid passport + OEC / seaman\'s book',
      'Employment contract',
      'Remittance receipts (last 3 months)',
      'Proof of family relationship',
    ],
  },
  {
    id: 'or-cr', name: 'Sangla OR/CR',
    tagline: 'Car, truck, tricycle, tricab, motorcycle',
    blurb: 'Vehicle collateral loan. Borrow cash using your Official Receipt and Certificate of Registration — keep driving your vehicle.',
    img: '../../assets/products/sangla-or-cr.png',
    pill: 'CAR | TRUCK | TRICYCLE | TRICAB | MOTORCYCLE',
    requirements: [
      'Original OR/CR in your name',
      'Vehicle less than 15 years old',
      'Comprehensive insurance (or willing to get one)',
      '2 valid government IDs',
    ],
    documents: [
      'Original OR/CR',
      'Proof of insurance',
      'Stencil of engine & chassis number',
      '2 valid IDs + proof of billing',
    ],
  },
  {
    id: 'titulo', name: 'Sangla Titulo',
    tagline: 'TCT / CCT collateral',
    blurb: 'Borrow against your property\'s Transfer Certificate of Title or Condominium Certificate of Title — without selling.',
    img: '../../assets/products/sangla-titulo.png',
    pill: 'RESIDENTIAL | CONDO | HOUSE & LOT | COMMERCIAL',
    requirements: [
      'Clean title in your name (TCT or CCT)',
      'Updated real-estate tax payments',
      'Property within CVM service areas',
      '2 valid government IDs',
    ],
    documents: [
      'Original TCT or CCT',
      'Updated tax declaration & RPT receipts',
      'Lot plan / vicinity map',
      '2 valid IDs + proof of billing',
    ],
  },
  {
    id: 'motor', name: 'Motorcycle Loan',
    tagline: 'Brand-new from accredited dealers',
    blurb: 'Financing for brand-new motorcycle purchases from our accredited dealer network.',
    img: null, // poster not yet supplied — render placeholder
    pill: 'BRAND-NEW UNITS ONLY',
    requirements: [
      'Age 21–60, employed or self-employed',
      'Minimum monthly income ₱15,000',
      'Co-maker required for first-time borrowers',
      '2 valid government IDs',
    ],
    documents: [
      'Company ID / business permit',
      'Latest payslip / ITR',
      'Proof of billing',
      'Co-maker documents (if required)',
    ],
  },
];

Object.assign(window, { PRODUCTS });
