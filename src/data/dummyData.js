// User and Portfolio Data
export const userData = {
  user: {
    id: "usr_demo123",
    name: "Christophe",
    email: "christophe@example.com",
    memberSince: "2024-03-15",
    accreditedStatus: "verified"
  },
  portfolio: {
    totalValue: 25847.32,
    totalPrincipal: 25000.00,
    totalEarned: 2147.89,
    currentMonthlyIncome: 178.43,
    lastMonthIncome: 165.93,
    effectiveYield: 8.2,
    nextDistribution: "2025-12-15"
  },
  tiers: [
    {
      name: "Flexible",
      rate: 7.0,
      lockYears: 1,
      amount: 5000.00,
      depositDate: "2024-03-15",
      unlockDate: "2025-03-15",
      status: "unlocked"
    },
    {
      name: "Standard", 
      rate: 8.0,
      lockYears: 3,
      amount: 12500.00,
      depositDate: "2024-03-15",
      unlockDate: "2027-03-15",
      status: "locked"
    },
    {
      name: "Premium",
      rate: 9.0,
      lockYears: 5,
      amount: 8347.32,
      depositDate: "2024-03-15",
      unlockDate: "2029-03-15",
      status: "locked"
    }
  ],
  incomeHistory: [
    { month: "Mar 24", amount: 52.08 },
    { month: "Apr 24", amount: 89.58 },
    { month: "May 24", amount: 112.50 },
    { month: "Jun 24", amount: 125.00 },
    { month: "Jul 24", amount: 138.54 },
    { month: "Aug 24", amount: 145.83 },
    { month: "Sep 24", amount: 152.08 },
    { month: "Oct 24", amount: 158.33 },
    { month: "Nov 24", amount: 165.93 },
    { month: "Dec 24", amount: 178.43 }
  ],
  recentActivity: [
    {
      date: "2024-11-15",
      type: "distribution",
      description: "Monthly income distribution",
      amount: 178.43
    },
    {
      date: "2024-11-01", 
      type: "deposit",
      description: "Allocated to Premium tier (9%)",
      amount: 2500.00
    },
    {
      date: "2024-10-15",
      type: "distribution", 
      description: "Monthly income distribution",
      amount: 165.93
    },
    {
      date: "2024-10-01",
      type: "transfer",
      description: "$5,000 moved from Flexible → Standard",
      amount: null
    }
  ]
};

// Portfolio Health Metrics
export const portfolioHealth = {
  avgLTV: 62.4,
  targetLTV: 70,
  geoDiversity: {
    stateCount: 23,
    topStates: [
      { state: "TX", percent: 14.2 },
      { state: "FL", percent: 12.8 },
      { state: "AZ", percent: 8.2 },
      { state: "NC", percent: 7.5 },
      { state: "GA", percent: 6.9 }
    ]
  },
  delinquencyRate: 0.8,
  industryDelinquency: 3.2,
  avgCreditScore: 742,
  avgNoteAge: 4.2,
  portfolioYield: 8.2
};

// Scenario A: Strong Note — ACQUIRE (Default Demo)
export const demoAnalysisAcquire = {
  note: {
    address: "123 Oak Street, Phoenix, AZ 85001",
    propertyType: "Single Family Residence",
    originalBalance: 285000,
    currentUPB: 247832,
    interestRate: 6.25,
    loanType: "Conventional 30-Year Fixed",
    originationDate: "2021-03-15",
    remainingTerm: { years: 26, months: 4 },
    paymentHistory: { onTime: 48, total: 48, rating: "Perfect" },
    askingPrice: 231500,
    askingPricePercent: 93.4
  },
  riskFactors: {
    ltv: {
      value: 58,
      threshold: 70,
      homeValue: 427000,
      status: "pass"
    },
    creditScore: {
      value: 756,
      rating: "Excellent",
      minimum: 680,
      status: "pass"
    },
    dti: {
      value: 34,
      threshold: 43,
      status: "pass"
    },
    seasoning: {
      months: 48,
      status: "excellent"
    }
  },
  marketAnalysis: {
    location: "Phoenix, AZ",
    stabilityScore: 78,
    stabilityRating: "Stable Market",
    metrics: {
      populationGrowth: { value: 2.1, rating: "good" },
      unemployment: { value: 4.2, rating: "healthy" },
      homePriceGrowth: { value: 3.8, rating: "moderate" },
      daysOnMarket: { value: 34, average: 45, rating: "active" },
      foreclosureRate: { value: 0.4, national: 0.6, rating: "low" },
      rentOwnRatio: { value: 1.12, rating: "balanced" }
    },
    economicDrivers: [
      "Intel",
      "Banner Health", 
      "Arizona State University"
    ],
    riskFactors: [
      "Water scarcity concerns (long-term)",
      "Above-average heat exposure for property maintenance"
    ]
  },
  portfolioFit: {
    currentStateExposure: 8.2,
    maxStateExposure: 15,
    currentAvgLTV: 62.4,
    impactOnLTV: "positive",
    effectiveYield: 6.68,
    targetYield: 7.0,
    recommendedPrice: 225000
  },
  recommendation: {
    action: "ACQUIRE",
    condition: "with price negotiation",
    summary: "Strong borrower profile and healthy market fundamentals make this an attractive addition. Recommend counter-offer at $225,000 to achieve target yield threshold."
  },
  overallScore: 84
};

// Scenario B: Risky Note — PASS
export const demoAnalysisPass = {
  note: {
    address: "[Address Hidden], LaMesa, TX 79331",
    propertyType: "Single Family",
    lienPosition: "1st",
    performance: "Performing",
    noteType: "Mortgage",
    originalBalance: 76700,
    currentUPB: 72747.20,
    interestRate: 9.30,
    loanType: "Mortgage - 20 Year",
    originationDate: "2023-03-30",
    maturityDate: "2043-04-01",
    remainingPayments: 208,
    monthlyPayment: 704.96,
    escrow: 0,
    lastPaymentReceived: "2025-10-01",
    nextPaymentDue: "2025-11-01",
    accruedLateCharges: 0,
    occupancyStatus: "Occupied",
    askingPrice: 55000,
    askingPricePercent: 75.6,
    paymentHistory: {
      onTime: 14,
      total: 19,
      partialPayments: 5,
      lateChargesAssessed: 3,
      rating: "Fair"
    }
  },
  propertyValuation: {
    zestimate: 102600,
    zestimateRange: { low: 92340, high: 112860 },
    rentZestimate: 1226,
    source: "Zillow",
    updatedAt: "4 hours ago"
  },
  riskFactors: {
    ltv: {
      value: 71,
      threshold: 70,
      homeValue: 102600,
      status: "warning"
    },
    creditScore: {
      value: null,
      rating: "Unknown",
      minimum: 680,
      status: "unknown"
    },
    paymentHistory: {
      onTimeRate: 73.7,
      partialPayments: true,
      lateCharges: true,
      status: "warning"
    },
    seasoning: {
      months: 31,
      status: "moderate"
    },
    interestRate: {
      value: 9.30,
      marketAverage: 7.0,
      status: "warning"
    }
  },
  marketAnalysis: {
    location: "LaMesa, TX (Dawson County)",
    stabilityScore: 42,
    stabilityRating: "High Risk Market",
    metrics: {
      population: { value: 2817, rating: "very small" },
      populationGrowth: { value: -0.8, rating: "declining" },
      unemployment: { value: 5.8, rating: "elevated" },
      homePriceGrowth: { value: 1.2, rating: "stagnant" },
      daysOnMarket: { value: 95, average: 45, rating: "slow" },
      foreclosureRate: { value: 1.2, national: 0.6, rating: "elevated" },
      economicDiversity: { value: "Low", rating: "concentrated" }
    },
    economicDrivers: [
      "Agriculture (cotton, cattle)",
      "Oil & gas services"
    ],
    riskFactors: [
      "Small, isolated rural market with limited buyer pool",
      "Economy dependent on volatile commodity prices",
      "Population decline trend (-0.8% YoY)",
      "Limited employment diversification",
      "94 miles from nearest metro area (Lubbock)",
      "Property resale risk in foreclosure scenario"
    ]
  },
  portfolioFit: {
    currentStateExposure: 14.2,
    maxStateExposure: 15,
    currentAvgLTV: 62.4,
    impactOnLTV: "negative",
    effectiveYield: 12.3,
    targetYield: 7.0,
    flags: [
      "TX exposure near maximum",
      "Would increase portfolio LTV average",
      "Rural market concentration risk"
    ]
  },
  recommendation: {
    action: "PASS",
    condition: null,
    reasons: [
      "LTV at threshold (71%) with unreliable Zestimate in thin market",
      "Payment history shows pattern of partial payments and late charges",
      "9.3% rate suggests subprime borrower profile",
      "Rural market with population decline and limited economic diversity",
      "Property resale risk unacceptably high if foreclosure required",
      "Texas exposure already at 14.2% of portfolio"
    ],
    summary: "Despite attractive yield (12.3% effective), this note presents unacceptable concentration and market risks. The combination of borderline LTV, payment history irregularities, and isolated rural market location creates too much downside exposure. Pass."
  },
  overallScore: 38
};

// Yield tier options for calculator
export const yieldTiers = [
  { name: "Flexible", rate: 7.0, years: 1 },
  { name: "Standard", rate: 8.0, years: 3 },
  { name: "Premium", rate: 9.0, years: 5 }
];

// Comparison data for landing page
export const comparisonData = [
  { metric: "Annual Yield", notestream: "7-9%", hysa: "4-5%", sp500: "~10%*", cds: "4-5%" },
  { metric: "Volatility", notestream: "Low", hysa: "None", sp500: "High", cds: "None" },
  { metric: "Real Asset Backing", notestream: true, hysa: false, sp500: false, cds: false },
  { metric: "Monthly Income", notestream: true, hysa: true, sp500: false, cds: false },
  { metric: "Minimum Investment", notestream: "$500", hysa: "$0", sp500: "$0", cds: "$500" },
  { metric: "Liquidity", notestream: "Tiered", hysa: "Instant", sp500: "Instant", cds: "Locked" }
];

// Utility functions
export const formatCurrency = (num) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(num);
};

export const formatPercent = (num) => `${num.toFixed(1)}%`;

export const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  });
};

export const calculateReturns = (principal, rate, years) => {
  const monthlyIncome = (principal * (rate / 100)) / 12;
  const yearOneTotal = principal * (rate / 100);
  const totalAtMaturity = principal * (rate / 100) * years;
  
  return {
    monthlyIncome,
    yearOneTotal,
    totalAtMaturity
  };
};

