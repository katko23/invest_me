/* ==========================================================================
   Mock data for the Phase-0 simulation mockups.

   MONEY RULE (NFR-14): every monetary value in this file is an INTEGER number
   of minor units (eurocents / bani) plus an explicit currency code. No float
   ever touches a monetary value — not even in a mockup. The same rule is
   binding on the real implementation; see docs/architecture/06_money_and_accounting.md.

   UNITS RULE (FR-11): investment units are integers. Economic interest is
   derived as unitsHeld / unitsTotal and is never stored as a rounded percent.
   ========================================================================== */

const DEMO = {
  currency: 'EUR',

  /* ---------------------------------------------------------------- projects */
  projects: [
    {
      id: 'PR-00031',
      name: 'Apartament 2 camere — Botanica',
      type: 'APARTMENT',
      city: 'Chișinău',
      district: 'Botanica',
      status: 'FUNDING',
      risk: 'MEDIUM',
      area: 58,
      purchasePrice: 10000000,      // €100,000.00
      valuation: 10400000,          // €104,000.00
      targetAmount: 10000000,
      raisedAmount: 7640000,        // €76,400.00
      unitPrice: 10000,             // €100.00
      unitsTotal: 1000,
      unitsSold: 764,
      minInvestment: 10000,         // €100.00
      investors: 83,
      holdingMonths: [24, 36],
      expectedExitPrice: 13000000,  // €130,000.00
      fundingFeeBps: 150,           // 1.5%
      performanceFeeBps: 1000,      // 10% of gross profit
      closesOn: '2026-09-30',
      developer: 'Verified — Domus Construct SRL',
      cadastral: 'VERIFIED',
      encumbrance: 'NONE',
      summary:
        'Two-room apartment in a completed 2019 building near Parcul Botanica. Purchased below the district median with a signed pre-sale agreement in place.',
      risks: [
        { k: 'Legal status', level: 1, label: 'Low', note: 'Clean title, no mortgage or lien registered.' },
        { k: 'Location', level: 2, label: 'Medium', note: 'Established district; resale depends on local demand.' },
        { k: 'Developer', level: 1, label: 'Low', note: 'Building complete since 2019; no developer exposure.' },
        { k: 'Construction', level: 1, label: 'Low', note: 'No construction works planned.' },
        { k: 'Liquidity', level: 3, label: 'High', note: 'No secondary market in Phase 1. Capital is locked until exit.' },
        { k: 'Market', level: 2, label: 'Medium', note: 'Prices may stagnate or fall over the holding period.' }
      ],
      documents: [
        { name: 'Extras din registrul bunurilor imobile', cat: 'OWNERSHIP', v: 2, status: 'VERIFIED', date: '2026-07-14', size: '1.2 MB' },
        { name: 'Plan cadastral', cat: 'CADASTRAL', v: 1, status: 'VERIFIED', date: '2026-07-14', size: '480 KB' },
        { name: 'Raport de evaluare independentă', cat: 'VALUATION', v: 1, status: 'VERIFIED', date: '2026-07-28', size: '3.4 MB' },
        { name: 'Antecontract de vânzare-cumpărare', cat: 'PURCHASE', v: 3, status: 'VERIFIED', date: '2026-08-02', size: '890 KB' },
        { name: 'Raport due diligence juridic', cat: 'LEGAL', v: 1, status: 'VERIFIED', date: '2026-08-05', size: '2.1 MB' },
        { name: 'Proiecție financiară a proiectului', cat: 'FINANCIAL', v: 2, status: 'PENDING', date: '2026-08-11', size: '620 KB' }
      ],
      valuations: [
        { date: '2026-07-28', kind: 'INITIAL', value: 10400000, provider: 'Evalconsult SRL' }
      ],
      timeline: [
        { t: 'Project created', when: '2026-06-30', state: 'done' },
        { t: 'Legal review & due diligence', when: '2026-07-14 → 2026-08-05', state: 'done' },
        { t: 'Independent valuation', when: '2026-07-28', state: 'done' },
        { t: 'Published', when: '2026-08-08', state: 'done' },
        { t: 'Funding open', when: 'until 2026-09-30', state: 'active' },
        { t: 'Acquisition & SPV transfer', when: 'expected 2026-10', state: 'todo' },
        { t: 'Holding period', when: '24–36 months', state: 'todo' },
        { t: 'Exit vote & sale', when: 'expected 2028–2029', state: 'todo' },
        { t: 'Profit distribution', when: 'after sale', state: 'todo' }
      ]
    },
    {
      id: 'PR-00035',
      name: 'Teren intravilan 8 ari — Ialoveni',
      type: 'LAND',
      city: 'Ialoveni',
      district: 'Centru',
      status: 'FUNDING',
      risk: 'HIGH',
      area: 800,
      purchasePrice: 3800000,
      valuation: 3950000,
      targetAmount: 3800000,
      raisedAmount: 836000,
      unitPrice: 10000,
      unitsTotal: 380,
      unitsSold: 84,
      minInvestment: 10000,
      investors: 19,
      holdingMonths: [36, 48],
      expectedExitPrice: 5300000,
      fundingFeeBps: 150,
      performanceFeeBps: 1000,
      closesOn: '2026-11-15',
      developer: 'Private owner — verified',
      cadastral: 'VERIFIED',
      encumbrance: 'NONE',
      summary:
        'Buildable plot with road and utility access on the Chișinău–Ialoveni corridor. Longer horizon; value depends on zoning and area development.',
      risks: [
        { k: 'Legal status', level: 1, label: 'Low', note: 'Clean title.' },
        { k: 'Location', level: 2, label: 'Medium', note: 'Development of the corridor is not guaranteed.' },
        { k: 'Developer', level: 1, label: 'Low', note: 'No developer involved.' },
        { k: 'Construction', level: 1, label: 'Low', note: 'No works planned.' },
        { k: 'Liquidity', level: 3, label: 'High', note: 'Land can take a long time to sell.' },
        { k: 'Market', level: 3, label: 'High', note: 'Land prices are volatile and may fall.' }
      ],
      documents: [
        { name: 'Extras din registrul bunurilor imobile', cat: 'OWNERSHIP', v: 1, status: 'VERIFIED', date: '2026-08-01', size: '1.0 MB' },
        { name: 'Plan cadastral', cat: 'CADASTRAL', v: 1, status: 'VERIFIED', date: '2026-08-01', size: '510 KB' },
        { name: 'Certificat de urbanism', cat: 'PERMIT', v: 1, status: 'PENDING', date: '2026-08-09', size: '340 KB' }
      ],
      valuations: [{ date: '2026-08-04', kind: 'INITIAL', value: 3950000, provider: 'Evalconsult SRL' }],
      timeline: [
        { t: 'Project created', when: '2026-07-20', state: 'done' },
        { t: 'Due diligence', when: '2026-08-01', state: 'done' },
        { t: 'Published', when: '2026-08-12', state: 'done' },
        { t: 'Funding open', when: 'until 2026-11-15', state: 'active' }
      ]
    },
    {
      id: 'PR-00028',
      name: 'Casă individuală — Durlești',
      type: 'HOUSE',
      city: 'Chișinău',
      district: 'Durlești',
      status: 'FULLY_FUNDED',
      risk: 'MEDIUM',
      area: 120,
      purchasePrice: 14500000,
      valuation: 14900000,
      targetAmount: 14500000,
      raisedAmount: 14500000,
      unitPrice: 25000,
      unitsTotal: 580,
      unitsSold: 580,
      minInvestment: 25000,
      investors: 147,
      holdingMonths: [24, 30],
      expectedExitPrice: 18000000,
      fundingFeeBps: 150,
      performanceFeeBps: 1000,
      closesOn: '2026-08-04',
      developer: 'Private owner — verified',
      cadastral: 'VERIFIED',
      encumbrance: 'NONE',
      summary: 'Detached house on 6 ari, fully funded in 11 days. Acquisition and SPV transfer in progress.',
      risks: [
        { k: 'Legal status', level: 1, label: 'Low', note: 'Clean title.' },
        { k: 'Location', level: 1, label: 'Low', note: 'Strong resale demand in Durlești.' },
        { k: 'Developer', level: 1, label: 'Low', note: 'No developer exposure.' },
        { k: 'Construction', level: 2, label: 'Medium', note: 'Roof renovation budgeted at €4,000.' },
        { k: 'Liquidity', level: 3, label: 'High', note: 'Capital locked until exit.' },
        { k: 'Market', level: 2, label: 'Medium', note: 'Prices may stagnate.' }
      ],
      documents: [
        { name: 'Extras din registrul bunurilor imobile', cat: 'OWNERSHIP', v: 1, status: 'VERIFIED', date: '2026-06-20', size: '1.1 MB' },
        { name: 'Raport de evaluare independentă', cat: 'VALUATION', v: 1, status: 'VERIFIED', date: '2026-06-28', size: '3.0 MB' }
      ],
      valuations: [{ date: '2026-06-28', kind: 'INITIAL', value: 14900000, provider: 'Imobil Expert SRL' }],
      timeline: [
        { t: 'Published', when: '2026-07-24', state: 'done' },
        { t: 'Funding open', when: '2026-07-24 → 2026-08-04', state: 'done' },
        { t: 'Fully funded', when: '2026-08-04', state: 'done' },
        { t: 'Acquisition & SPV transfer', when: 'in progress', state: 'active' }
      ]
    },
    {
      id: 'PR-00019',
      name: 'Spațiu comercial — Centru',
      type: 'COMMERCIAL',
      city: 'Chișinău',
      district: 'Centru',
      status: 'ACTIVE',
      risk: 'MEDIUM',
      area: 96,
      purchasePrice: 21000000,
      valuation: 22800000,
      targetAmount: 21000000,
      raisedAmount: 21000000,
      unitPrice: 50000,
      unitsTotal: 420,
      unitsSold: 420,
      minInvestment: 50000,
      investors: 210,
      holdingMonths: [36, 48],
      expectedExitPrice: 26000000,
      fundingFeeBps: 150,
      performanceFeeBps: 1000,
      closesOn: '2025-03-12',
      developer: 'Private owner — verified',
      cadastral: 'VERIFIED',
      encumbrance: 'NONE',
      summary: 'Ground-floor retail unit, leased to a pharmacy chain. Held since March 2025; revalued upward in August 2026.',
      risks: [
        { k: 'Legal status', level: 1, label: 'Low', note: 'Clean title.' },
        { k: 'Location', level: 1, label: 'Low', note: 'Prime commercial street.' },
        { k: 'Developer', level: 1, label: 'Low', note: 'No developer exposure.' },
        { k: 'Construction', level: 1, label: 'Low', note: 'No works planned.' },
        { k: 'Liquidity', level: 2, label: 'Medium', note: 'Commercial buyers are fewer but active.' },
        { k: 'Market', level: 2, label: 'Medium', note: 'Tenant may not renew.' }
      ],
      documents: [
        { name: 'Contract de vânzare-cumpărare', cat: 'PURCHASE', v: 1, status: 'VERIFIED', date: '2025-03-18', size: '1.6 MB' },
        { name: 'Reevaluare 2026', cat: 'VALUATION', v: 1, status: 'VERIFIED', date: '2026-08-12', size: '2.8 MB' }
      ],
      valuations: [
        { date: '2025-03-01', kind: 'INITIAL', value: 21400000, provider: 'Evalconsult SRL' },
        { date: '2026-08-12', kind: 'PERIODIC', value: 22800000, provider: 'Evalconsult SRL' }
      ],
      timeline: [
        { t: 'Acquired', when: '2025-03-18', state: 'done' },
        { t: 'Holding period', when: 'since 2025-03', state: 'active' },
        { t: 'Revaluation', when: '2026-08-12', state: 'done' },
        { t: 'Exit vote', when: 'expected 2028', state: 'todo' }
      ]
    },
    {
      id: 'PR-00012',
      name: 'Apartament 1 cameră — Stăuceni',
      type: 'APARTMENT',
      city: 'Chișinău',
      district: 'Stăuceni',
      status: 'DISTRIBUTION',
      risk: 'LOW',
      area: 41,
      purchasePrice: 9600000,
      valuation: 12200000,
      targetAmount: 9600000,
      raisedAmount: 9600000,
      unitPrice: 10000,
      unitsTotal: 960,
      unitsSold: 960,
      minInvestment: 10000,
      investors: 312,
      holdingMonths: [24, 24],
      expectedExitPrice: 12200000,
      salePrice: 12200000,          // €122,000.00 — REALIZED, not estimated
      fundingFeeBps: 150,
      performanceFeeBps: 1000,
      closesOn: '2024-05-02',
      developer: 'Domus Construct SRL',
      cadastral: 'VERIFIED',
      encumbrance: 'NONE',
      summary: 'Sold on 2026-08-06 for €122,000 after a 63% investor vote in favour of exit. Distribution to 312 investors is in progress.',
      risks: [
        { k: 'Legal status', level: 1, label: 'Low', note: 'Sale completed.' },
        { k: 'Liquidity', level: 1, label: 'Low', note: 'Distribution in progress.' }
      ],
      documents: [
        { name: 'Contract de vânzare (exit)', cat: 'EXIT', v: 1, status: 'VERIFIED', date: '2026-08-06', size: '1.4 MB' },
        { name: 'Decont de distribuire', cat: 'DISTRIBUTION', v: 1, status: 'VERIFIED', date: '2026-08-13', size: '310 KB' }
      ],
      valuations: [
        { date: '2024-04-20', kind: 'INITIAL', value: 9800000, provider: 'Imobil Expert SRL' },
        { date: '2026-07-30', kind: 'PERIODIC', value: 12000000, provider: 'Imobil Expert SRL' },
        { date: '2026-08-06', kind: 'REALIZED', value: 12200000, provider: 'Actual sale price' }
      ],
      timeline: [
        { t: 'Acquired', when: '2024-05-14', state: 'done' },
        { t: 'Holding period', when: '2024-05 → 2026-08', state: 'done' },
        { t: 'Exit vote passed (63.4%)', when: '2026-07-22', state: 'done' },
        { t: 'Property sold — €122,000', when: '2026-08-06', state: 'done' },
        { t: 'Profit distribution', when: 'in progress', state: 'active' }
      ]
    },
    {
      id: 'PR-00041',
      name: 'Apartament 3 camere — Rîșcani',
      type: 'APARTMENT',
      city: 'Chișinău',
      district: 'Rîșcani',
      status: 'PUBLISHED',
      risk: 'MEDIUM',
      area: 72,
      purchasePrice: 12800000,
      valuation: 13100000,
      targetAmount: 12800000,
      raisedAmount: 0,
      unitPrice: 10000,
      unitsTotal: 1280,
      unitsSold: 0,
      minInvestment: 10000,
      investors: 0,
      holdingMonths: [24, 36],
      expectedExitPrice: 16000000,
      fundingFeeBps: 150,
      performanceFeeBps: 1000,
      closesOn: '2026-10-20',
      developer: 'Private owner — verified',
      cadastral: 'VERIFIED',
      encumbrance: 'NONE',
      summary: 'Funding opens 25 August 2026. Watchlist this project to be notified when it opens.',
      risks: [
        { k: 'Legal status', level: 1, label: 'Low', note: 'Clean title.' },
        { k: 'Location', level: 2, label: 'Medium', note: 'Stable district.' },
        { k: 'Liquidity', level: 3, label: 'High', note: 'Capital locked until exit.' },
        { k: 'Market', level: 2, label: 'Medium', note: 'Prices may stagnate.' }
      ],
      documents: [
        { name: 'Extras din registrul bunurilor imobile', cat: 'OWNERSHIP', v: 1, status: 'VERIFIED', date: '2026-08-10', size: '1.1 MB' }
      ],
      valuations: [{ date: '2026-08-10', kind: 'INITIAL', value: 13100000, provider: 'Evalconsult SRL' }],
      timeline: [
        { t: 'Published', when: '2026-08-15', state: 'done' },
        { t: 'Funding opens', when: '2026-08-25', state: 'todo' }
      ]
    }
  ],

  /* ---------------------------------------------------------------- investor */
  investor: {
    id: 'USR-18392',
    name: 'Andrei Munteanu',
    initials: 'AM',
    email: 'a.munteanu@example.md',
    kycStatus: 'VERIFIED',
    classification: 'NON_SOPHISTICATED',
    lossCapacityDone: true,
    mfaEnabled: true,
    currency: 'EUR',
    totalInvested: 450000,        // €4,500.00
    currentEstimated: 514000,     // €5,140.00
    realisedProfit: 21400,        // €214.00
    availableBalance: 30000,      // €300.00
    positions: [
      { projectId: 'PR-00031', units: 10, invested: 100000, valueEst: 104000, since: '2026-08-11', status: 'FUNDING' },
      { projectId: 'PR-00019', units: 4, invested: 200000, valueEst: 217100, since: '2025-03-12', status: 'ACTIVE' },
      { projectId: 'PR-00028', units: 4, invested: 100000, valueEst: 102700, since: '2026-07-29', status: 'FULLY_FUNDED' },
      { projectId: 'PR-00012', units: 5, invested: 50000, valueEst: 63500, since: '2024-05-02', status: 'DISTRIBUTION' }
    ],
    transactions: [
      { id: 'TX-928381', date: '2026-08-17 10:31', type: 'INVESTMENT', project: 'PR-00031', amount: -100000, status: 'SETTLED', method: 'Card ••4417' },
      { id: 'TX-928380', date: '2026-08-17 10:31', type: 'FEE', project: 'PR-00031', amount: -1500, status: 'SETTLED', method: 'Funding fee 1.5%' },
      { id: 'TX-921004', date: '2026-08-13 09:02', type: 'PAYOUT', project: 'PR-00012', amount: 21400, status: 'PENDING', method: 'Bank transfer' },
      { id: 'TX-902117', date: '2026-07-29 14:48', type: 'INVESTMENT', project: 'PR-00028', amount: -100000, status: 'SETTLED', method: 'Bank transfer' },
      { id: 'TX-902116', date: '2026-07-29 14:48', type: 'FEE', project: 'PR-00028', amount: -1500, status: 'SETTLED', method: 'Funding fee 1.5%' },
      { id: 'TX-771230', date: '2025-03-12 11:15', type: 'INVESTMENT', project: 'PR-00019', amount: -200000, status: 'SETTLED', method: 'Bank transfer' },
      { id: 'TX-559012', date: '2024-05-02 16:20', type: 'INVESTMENT', project: 'PR-00012', amount: -50000, status: 'SETTLED', method: 'Card ••4417' }
    ]
  },

  /* ------------------------------------------------------------------ voting */
  vote: {
    id: 'VT-00042',
    projectId: 'PR-00019',
    title: 'Approve sale of Spațiu comercial — Centru at €248,000',
    opensOn: '2026-08-10',
    closesOn: '2026-08-24',
    thresholdBps: 7000,           // 70% of economic interest
    quorumBps: 5000,
    unitsTotal: 420,
    unitsYes: 249,
    unitsNo: 63,
    unitsAbstain: 12,
    myUnits: 4,
    myVote: null,
    detail:
      'A binding offer of €248,000 has been received for the property, against a current independent valuation of €228,000. Sale would close within 60 days of an approving vote, followed by distribution.'
  },

  /* -------------------------------------------------------- secondary market */
  secondary: {
    projectId: 'PR-00019',
    lastPrice: 54300,
    sells: [
      { price: 57500, units: 20 },
      { price: 56000, units: 10 },
      { price: 55000, units: 25 },
      { price: 54500, units: 8 }
    ],
    buys: [
      { price: 54000, units: 30 },
      { price: 53000, units: 40 },
      { price: 51000, units: 80 },
      { price: 50000, units: 120 }
    ],
    feeBps: 50,                   // 0.5%
    myOrders: [
      { id: 'SO-2213', side: 'SELL', projectId: 'PR-00019', units: 2, price: 56000, filled: 0, status: 'OPEN', created: '2026-08-15' }
    ]
  },

  /* ----------------------------------------------------------- notifications */
  notifications: [
    { t: 'Payout initiated — €214.00 for PR-00012', when: '4 h ago', kind: 'ok', ch: 'email + push' },
    { t: 'Exit vote open — PR-00019 closes 24 Aug', when: '1 d ago', kind: 'info', ch: 'email + push' },
    { t: 'Valuation updated — PR-00019 now €228,000', when: '5 d ago', kind: 'info', ch: 'email' },
    { t: 'Investment confirmed — 10 units in PR-00031', when: '6 d ago', kind: 'ok', ch: 'email + SMS' },
    { t: 'Identity verification approved', when: '3 w ago', kind: 'ok', ch: 'email + SMS' }
  ],

  /* ------------------------------------------------------------------- admin */
  admin: {
    kpis: {
      usersTotal: 4218,
      usersKycPending: 37,
      raisedThisMonth: 21430000,
      liveProjects: 3,
      feeRevenueYtd: 4820000,
      payoutsPending: 312
    },
    kycQueue: [
      { id: 'USR-19402', name: 'Elena Rusu', submitted: '2026-08-17 08:12', doc: 'Buletin de identitate', risk: 'LOW', flags: [] },
      { id: 'USR-19398', name: 'Victor Ciobanu', submitted: '2026-08-17 07:40', doc: 'Pașaport', risk: 'MEDIUM', flags: ['PEP match — review'] },
      { id: 'USR-19391', name: 'Maria Popescu', submitted: '2026-08-16 19:22', doc: 'Buletin de identitate', risk: 'LOW', flags: [] },
      { id: 'USR-19377', name: 'Dumitru Sandu', submitted: '2026-08-16 15:03', doc: 'Permis de ședere', risk: 'HIGH', flags: ['Sanctions fuzzy match', 'Source of funds missing'] }
    ],
    pipeline: [
      { id: 'PR-00044', name: 'Apartament — Ciocana', status: 'DRAFT', owner: 'I. Cazacu', updated: '2026-08-17' },
      { id: 'PR-00043', name: 'Teren — Bacioi', status: 'UNDER_REVIEW', owner: 'I. Cazacu', updated: '2026-08-16' },
      { id: 'PR-00042', name: 'Casă — Cricova', status: 'APPROVED', owner: 'L. Turcanu', updated: '2026-08-15' },
      { id: 'PR-00041', name: 'Apartament — Rîșcani', status: 'PUBLISHED', owner: 'L. Turcanu', updated: '2026-08-15' }
    ],
    audit: [
      { ts: '2026-08-17 10:31:02', actor: 'USR-18392', role: 'INVESTOR', action: 'INVESTMENT_CONFIRMED', obj: 'PR-00031', before: '0 units', after: '10 units', ref: 'TX-928381' },
      { ts: '2026-08-17 10:30:47', actor: 'system:payment', role: 'SYSTEM', action: 'PAYMENT_SUCCEEDED', obj: 'PAY-55021', before: 'PENDING', after: 'SUCCEEDED', ref: 'TX-928381' },
      { ts: '2026-08-17 09:58:10', actor: 'ADM-004', role: 'COMPLIANCE_OFFICER', action: 'KYC_APPROVED', obj: 'USR-19388', before: 'PENDING', after: 'VERIFIED', ref: 'KYC-8821' },
      { ts: '2026-08-17 09:14:33', actor: 'ADM-002', role: 'PROPERTY_MANAGER', action: 'PROJECT_STATUS_CHANGED', obj: 'PR-00042', before: 'UNDER_REVIEW', after: 'APPROVED', ref: '—' },
      { ts: '2026-08-16 17:02:55', actor: 'ADM-007', role: 'FINANCE_MANAGER', action: 'PAYOUT_BATCH_CREATED', obj: 'PR-00012', before: '—', after: '312 payouts / €122,000.00', ref: 'PB-0031' }
    ]
  }
};

/* ---------------------------------------------------------------- helpers */

/** Format integer minor units as a currency string. No float arithmetic. */
function money(minor, cur = DEMO.currency, opts = {}) {
  const neg = minor < 0;
  const abs = Math.abs(minor);
  const whole = Math.trunc(abs / 100);
  const cents = String(abs % 100).padStart(2, '0');
  const sym = cur === 'EUR' ? '€' : cur === 'MDL' ? 'L' : cur + ' ';
  const grouped = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const body = opts.noCents && cents === '00' ? grouped : grouped + '.' + cents;
  return (neg ? '−' : opts.sign ? '+' : '') + sym + body;
}

/** Basis-point maths on integer minor units, half-up rounding. */
function applyBps(minor, bps) {
  return Math.round((minor * bps) / 10000);
}

/** Economic interest of a holding, rendered to 2dp without float storage. */
function interestPct(units, unitsTotal) {
  return ((units * 10000) / unitsTotal / 100).toFixed(2) + '%';
}

function pct(part, total, dp = 1) {
  if (!total) return '0%';
  return ((part * 100) / total).toFixed(dp) + '%';
}

const STATUS_BADGE = {
  DRAFT: 'badge', UNDER_REVIEW: 'badge badge-warn', APPROVED: 'badge badge-info',
  PUBLISHED: 'badge badge-info', FUNDING: 'badge badge-ok', FULLY_FUNDED: 'badge badge-brand',
  ACQUIRED: 'badge badge-brand', ACTIVE: 'badge badge-brand', EXIT_VOTING: 'badge badge-warn',
  SALE_PROCESS: 'badge badge-warn', SOLD: 'badge badge-info', DISTRIBUTION: 'badge badge-warn',
  COMPLETED: 'badge badge-ok', CANCELLED: 'badge badge-danger'
};

const RISK_BADGE = { LOW: 'badge badge-ok', MEDIUM: 'badge badge-warn', HIGH: 'badge badge-danger' };

function projectById(id) { return DEMO.projects.find(p => p.id === id); }
