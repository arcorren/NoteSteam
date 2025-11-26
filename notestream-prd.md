# Product Requirements Document
## NoteStream — Mortgage Note Investment Platform

**Project:** CU Boulder Leeds MS Real Estate — Real Estate Industry Academy Final Deliverable  
**Team Role:** Technical Prototype (Solo Build)  
**Deadline:** December 3, 2025 (Presentation Day)  
**Build Environment:** Claude Code + Cursor  
**Stack:** React + Tailwind CSS (Frontend Only)

---

## 1. Executive Summary

A prototype fintech platform that democratizes access to performing residential mortgages through fractional ownership. The platform enables retail investors to earn stable 7-9% annual yields backed by quality real estate collateral, with AI-powered underwriting for portfolio risk management.

**Core Value Proposition:** "Mortgage-backed investing as intuitive as a high-yield savings account, but with superior returns."

---

## 2. Platform Name

**NoteStream** — Mortgage "notes" + income "stream"

Professional, descriptive, memorable. Works as both company name and product name. Directly communicates the value proposition.

---

## 3. Design System

### 3.1 Color Palette

**Primary Direction:** Deep navy foundation with warm amber accents. Conveys trust (navy) + premium value (gold/amber). Differentiated from typical "all blue" finance apps.

```
/* CSS Variables */
:root {
  /* Core */
  --navy-950: #0a1628;      /* Darkest - dark mode bg */
  --navy-900: #0f2847;      /* Dark mode cards */
  --navy-800: #1a3a5c;      /* Dark mode elevated */
  --navy-100: #e8eef6;      /* Light mode bg */
  --navy-50: #f4f7fb;       /* Light mode cards */
  
  /* Accent */
  --amber-500: #f59e0b;     /* Primary accent */
  --amber-400: #fbbf24;     /* Hover states */
  --amber-600: #d97706;     /* Pressed states */
  
  /* Semantic */
  --success: #10b981;       /* Green - positive yields, gains */
  --warning: #f59e0b;       /* Amber - caution states */
  --error: #ef4444;         /* Red - errors, losses */
  
  /* Neutral */
  --slate-400: #94a3b8;     /* Secondary text */
  --slate-600: #475569;     /* Primary text light mode */
  --white: #ffffff;
  --black: #000000;
}
```

### 3.2 Typography

```
/* Font Stack */
--font-display: 'Inter', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', 'SF Mono', monospace;  /* For numbers/data */

/* Scale */
--text-xs: 0.75rem;     /* 12px - labels */
--text-sm: 0.875rem;    /* 14px - secondary */
--text-base: 1rem;      /* 16px - body */
--text-lg: 1.125rem;    /* 18px - emphasis */
--text-xl: 1.25rem;     /* 20px - card headers */
--text-2xl: 1.5rem;     /* 24px - section headers */
--text-3xl: 1.875rem;   /* 30px - page headers */
--text-4xl: 2.25rem;    /* 36px - hero stats */
--text-5xl: 3rem;       /* 48px - hero headline */
```

### 3.3 Component Patterns

**Cards:** Rounded corners (12px), subtle border, slight shadow on hover  
**Buttons:** Rounded (8px), amber primary, ghost secondary  
**Inputs:** Rounded (8px), border on focus with amber glow  
**Data displays:** Monospace for numbers, right-aligned currency  
**Charts:** Consistent amber/navy palette, minimal gridlines

### 3.4 Dark/Light Mode

Default to dark mode (more premium fintech feel for demo). Include toggle in header. Store preference in localStorage.

---

## 4. Information Architecture

```
NoteStream/
├── Landing Page (/)
│   ├── Hero Section
│   ├── How It Works
│   ├── Returns Calculator (interactive)
│   ├── Trust/Security Section
│   └── CTA → Dashboard
│
├── Investor Dashboard (/dashboard)
│   ├── Portfolio Summary Card
│   ├── Yield Tier Selector (interactive)
│   ├── Monthly Income Chart
│   ├── Portfolio Health Metrics
│   └── Recent Activity Feed
│
└── AI Analysis Tool (/analyze) [Internal Demo]
    ├── Input Section (paste/upload/URL)
    ├── Market Analysis Output
    ├── Risk Score Visualization
    └── Portfolio Fit Assessment
```

---

## 5. Page Specifications

---

### 5.1 Landing Page (`/`)

**Purpose:** Marketing page that explains the value proposition and converts visitors to sign up / view demo dashboard.

#### 5.1.1 Header/Navigation

```
[Logo: NoteStream]                    [How It Works] [Returns] [Security] [Login] [Get Started →]
```

- Sticky on scroll
- Dark/light mode toggle (sun/moon icon)
- "Get Started" is primary CTA (amber button)
- Mobile: Hamburger menu

#### 5.1.2 Hero Section

**Layout:** Split — left text, right visual

**Left Content:**
```
Headline: "Earn 7-9% Annual Yield Backed by American Homes"

Subhead: "Access the $12 trillion mortgage market previously reserved for 
institutions. Fractional ownership of performing residential mortgages 
with monthly distributions."

CTAs: [Start Investing →] [View Demo Dashboard]

Trust badges: "SEC Regulated • Bank-Level Security • $50M+ Notes Acquired"
```

**Right Visual:** 
- Abstract visualization of mortgage notes flowing into a portfolio
- Or: Simple animation of yield accumulating over time
- Keep it clean, not cheesy stock imagery

#### 5.1.3 Social Proof Bar

```
"Trusted by 2,400+ investors across 48 states"

[Average Rating: 4.8/5] [Bloomberg Logo] [TechCrunch Logo] [HousingWire Logo]
```

*Note: These are mock/placeholder for the demo*

#### 5.1.4 How It Works Section

**Three-step visual flow:**

```
Step 1: Fund Your Account
"Connect your bank and deposit funds. Start with as little as $500."
[Icon: Bank/wallet]

Step 2: Select Your Yield Tier  
"Choose your investment timeline. Longer commitments earn higher yields."
[Icon: Ascending bars/tiers]

Step 3: Earn Monthly Income
"Our AI-powered system acquires quality notes. You receive monthly distributions."
[Icon: Calendar with dollar sign]
```

#### 5.1.5 Returns Calculator (Interactive)

**Purpose:** Let visitors see potential returns based on investment amount and tier.

```
┌─────────────────────────────────────────────────────────────────┐
│  See Your Potential Returns                                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Investment Amount                                               │
│  [$______10,000_______] ← Input field or slider                 │
│                                                                  │
│  Select Your Tier                                                │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐                        │
│  │ Flexible │ │ Standard │ │ Premium  │                        │
│  │  7.0%    │ │  8.0%    │ │  9.0%    │                        │
│  │ 1 Year   │ │ 3 Years  │ │ 5 Years  │                        │
│  └──────────┘ └──────────┘ └──────────┘                        │
│       ○            ●            ○         ← Radio selection     │
│                                                                  │
│  ─────────────────────────────────────────────────────          │
│                                                                  │
│  Your Projected Returns                                          │
│                                                                  │
│  Monthly Income        Year 1 Total        Total at Maturity    │
│  $66.67               $800.00             $2,400.00             │
│                                                                  │
│  [Open Demo Account →]                                          │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

**Calculation Logic:**
```javascript
monthlyIncome = (principal * annualRate) / 12
yearOneTotal = principal * annualRate
totalAtMaturity = principal * annualRate * years
```

#### 5.1.6 Why NoteStream Section

**Four value prop cards:**

```
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│ 🏠 Real Assets  │  │ 🤖 AI-Powered   │  │ 📊 Full         │  │ 🔒 Regulated &  │
│                 │  │                 │  │    Transparency │  │    Secure       │
│ Backed by       │  │ ML models       │  │                 │  │                 │
│ American homes, │  │ analyze 50+     │  │ See exactly     │  │ SEC-registered, │
│ not promises.   │  │ market factors  │  │ what's in your  │  │ audited         │
│ Conservative    │  │ to select       │  │ portfolio. Real │  │ quarterly,      │
│ LTV thresholds. │  │ optimal notes.  │  │ time metrics.   │  │ insured funds.  │
└─────────────────┘  └─────────────────┘  └─────────────────┘  └─────────────────┘
```

#### 5.1.7 Comparison Table

```
                        NoteStream    High-Yield     S&P 500    CDs
                                      Savings
─────────────────────────────────────────────────────────────────────
Annual Yield            7-9%          4-5%           ~10%*      4-5%
Volatility              Low           None           High       None
Real Asset Backing      ✓ Yes         ✗ No           ✗ No       ✗ No
Monthly Income          ✓ Yes         ✓ Yes          ✗ No       ✗ No
Minimum Investment      $500          $0             $0         $500
Liquidity               Tiered        Instant        Instant    Locked
```

*S&P 500 historical average, highly variable year-to-year

#### 5.1.8 Security & Trust Section

```
"Your Investment, Protected"

Bank-Level Encryption    SEC Regulated       Independent Custody
256-bit AES, SOC 2      Reg D 506(c)        Assets held with
Type II certified       compliant            [Custodian Name]
```

#### 5.1.9 Final CTA Section

```
"Start Building Passive Income Today"

Join 2,400+ investors earning stable monthly returns.

[Create Free Account →]

"No fees until you invest. Cancel anytime."
```

#### 5.1.10 Footer

```
NoteStream

Product          Company          Legal              Connect
─────────────────────────────────────────────────────────────
How It Works     About            Terms of Service   Twitter
Pricing          Careers          Privacy Policy     LinkedIn
Security         Press            Disclosures        Contact
FAQ              Blog             

© 2025 NoteStream Inc. All rights reserved.
Securities offered through [Broker-Dealer]. Member FINRA/SIPC.
```

---

### 5.2 Investor Dashboard (`/dashboard`)

**Purpose:** Authenticated view showing user's investment portfolio, yield selection, and performance metrics.

**Demo State:** Pre-populated with realistic dummy data for a ~$25,000 portfolio.

#### 5.2.1 Dashboard Header

```
[Logo]                              [Dashboard] [Transactions] [Settings] [Profile Avatar ▼]

Welcome back, Alex                                              [+ Add Funds]
```

#### 5.2.2 Portfolio Summary Card (Hero Position)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                              │
│  Total Portfolio Value                          Total Earned (All Time)     │
│  $25,847.32                                     $2,147.89                   │
│  ↑ $847.32 (+3.4%) from principal               Since Mar 2024              │
│                                                                              │
│  ────────────────────────────────────────────────────────────────────────   │
│                                                                              │
│  Current Monthly Income          Effective Yield          Next Distribution │
│  $178.43                         8.2% APY                 Dec 15, 2025      │
│  ↑ $12.50 from last month        Blended rate             In 20 days        │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 5.2.3 Yield Tier Allocation (Interactive)

**Purpose:** Shows current allocation across tiers; allows user to adjust for new deposits.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Your Yield Tiers                                        [Adjust Allocation]│
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ ████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│   │
│  │ Flexible 7%     Standard 8%              Premium 9%                 │   │
│  │ $5,000 (19%)    $12,500 (48%)            $8,347 (32%)              │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌───────────────┐    ┌───────────────┐    ┌───────────────┐              │
│  │   Flexible    │    │   Standard    │    │   Premium     │              │
│  │               │    │               │    │               │              │
│  │    7.0%       │    │    8.0%       │    │    9.0%       │              │
│  │   1 Year      │    │   3 Years     │    │   5 Years     │              │
│  │               │    │               │    │               │              │
│  │  $5,000.00    │    │ $12,500.00    │    │  $8,347.32    │              │
│  │  Unlocks:     │    │  Unlocks:     │    │  Unlocks:     │              │
│  │  Mar 2025     │    │  Mar 2027     │    │  Mar 2029     │              │
│  │               │    │               │    │               │              │
│  │ [Withdraw ↗]  │    │   Locked 🔒   │    │   Locked 🔒   │              │
│  └───────────────┘    └───────────────┘    └───────────────┘              │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Interaction:** 
- Clicking "Adjust Allocation" opens modal for new deposits
- "Withdraw" button on Flexible tier (only if unlocked)
- Locked tiers show countdown or lock icon

#### 5.2.4 Income History Chart

**Purpose:** Visualize monthly income over time.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Monthly Income History                              [6M] [1Y] [All] ← Tabs │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  $200 ┤                                                           ╭────     │
│       │                                                      ╭────╯         │
│  $150 ┤                                             ╭────────╯              │
│       │                                    ╭────────╯                        │
│  $100 ┤                          ╭─────────╯                                 │
│       │              ╭───────────╯                                           │
│   $50 ┤    ╭─────────╯                                                       │
│       │────╯                                                                 │
│    $0 ┼────┬────┬────┬────┬────┬────┬────┬────┬────┬────┬────┬────         │
│       Mar  Apr  May  Jun  Jul  Aug  Sep  Oct  Nov  Dec  Jan  Feb            │
│                                                                              │
│  Total Income (12 mo): $1,847.32          Avg Monthly: $153.94              │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Chart Library:** Use Recharts (already available in most React setups)

#### 5.2.5 Portfolio Health Metrics

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Portfolio Health                                                [View All] │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐             │
│  │ Avg. LTV Ratio  │  │ Geographic      │  │ Delinquency     │             │
│  │                 │  │ Diversity       │  │ Rate            │             │
│  │     62.4%       │  │                 │  │                 │             │
│  │   ████████░░    │  │   23 States     │  │    0.8%         │             │
│  │   Target: <70%  │  │   Well          │  │   Industry: 3.2%│             │
│  │   ✓ Healthy     │  │   Diversified   │  │   ✓ Excellent   │             │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘             │
│                                                                              │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐             │
│  │ Avg. Credit     │  │ Avg. Note Age   │  │ Portfolio       │             │
│  │ Score           │  │                 │  │ Yield           │             │
│  │                 │  │                 │  │                 │             │
│  │     742         │  │   4.2 Years     │  │    8.2%         │             │
│  │   Excellent     │  │   Seasoned      │  │   Blended APY   │             │
│  │                 │  │                 │  │                 │             │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘             │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 5.2.6 Recent Activity Feed

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Recent Activity                                                            │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ● Nov 15   Distribution Received              + $178.43                    │
│             Monthly income distribution                                      │
│                                                                              │
│  ● Nov 1    Deposit Confirmed                  + $2,500.00                  │
│             Allocated to Premium tier (9%)                                   │
│                                                                              │
│  ● Oct 15   Distribution Received              + $165.93                    │
│             Monthly income distribution                                      │
│                                                                              │
│  ● Oct 1    Tier Upgrade                                                    │
│             $5,000 moved from Flexible → Standard                           │
│                                                                              │
│                                          [View All Transactions →]          │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 5.3 AI Analysis Tool (`/analyze`)

**Purpose:** Internal-facing demo showing how the platform's AI evaluates mortgage notes for acquisition. This is a key differentiator demo — shows the "secret sauce."

**Framing for Presentation:** "This is what our acquisition team sees. The AI analyzes every note before it enters the portfolio."

#### 5.3.1 Page Header

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  [← Back to Dashboard]                                                       │
│                                                                              │
│  AI Note Analyzer                                                 [INTERNAL] │
│  Evaluate mortgage notes for portfolio acquisition                           │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 5.3.2 Input Section

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Analyze a Note                                                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                         │
│  │ 📋 Paste    │  │ 📄 Upload   │  │ 🔗 URL      │  ← Tab selection        │
│  │    Data     │  │    File     │  │             │                         │
│  └─────────────┘  └─────────────┘  └─────────────┘                         │
│                                                                              │
│  [IF PASTE TAB SELECTED]                                                    │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                                                                      │   │
│  │  Paste note listing data, property details, or loan information...  │   │
│  │                                                                      │   │
│  │                                                                      │   │
│  │                                                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  [IF URL TAB SELECTED]                                                      │
│  Enter listing URL (Paperstac, NotesDirect, etc.)                           │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ https://paperstac.com/for-sale/...                                   │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│                                                    [Analyze Note →]         │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 5.3.3 Analysis Output (After Submission)

**For the demo, clicking "Analyze Note" shows a pre-built analysis result.**

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Analysis Complete                                               2.3s       │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────┐    │
│  │                                                                     │    │
│  │        PORTFOLIO FIT SCORE                                         │    │
│  │                                                                     │    │
│  │              ┌─────────┐                                           │    │
│  │              │   84    │                                           │    │
│  │              │  /100   │  ← Large circular gauge, green           │    │
│  │              └─────────┘                                           │    │
│  │                                                                     │    │
│  │          RECOMMENDED FOR ACQUISITION                               │    │
│  │                                                                     │    │
│  └────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 5.3.4 Note Details Panel

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Note Overview                                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Property             123 Oak Street, Phoenix, AZ 85001                     │
│  Property Type        Single Family Residence                                │
│  Original Balance     $285,000                                               │
│  Current UPB          $247,832                                               │
│  Interest Rate        6.25%                                                  │
│  Loan Type            Conventional 30-Year Fixed                             │
│  Origination Date     March 2021                                             │
│  Remaining Term       26 years, 4 months                                     │
│  Payment History      48 of 48 on-time (100%)                               │
│  Asking Price         $231,500 (93.4% of UPB)                               │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 5.3.5 Risk Factor Analysis

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Risk Analysis                                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Loan-to-Value (LTV)                                                        │
│  ████████████████████████░░░░░░░░░░░░░░░░  58%                              │
│  Current home value: $427,000 | Threshold: <70% ✓                           │
│                                                                              │
│  Borrower Credit Score                                                       │
│  ████████████████████████████████████░░░░  756 (Excellent)                  │
│  Above portfolio minimum of 680 ✓                                           │
│                                                                              │
│  Debt-to-Income Ratio                                                        │
│  ████████████████████████████░░░░░░░░░░░░  34%                              │
│  Within acceptable range (<43%) ✓                                           │
│                                                                              │
│  Payment Seasoning                                                           │
│  ████████████████████████████████████████  48 months                        │
│  Excellent track record ✓                                                   │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 5.3.6 Market Analysis Panel (The AI "Secret Sauce")

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Market Analysis: Phoenix, AZ                            AI-Powered         │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Market Stability Score                                                      │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │     78/100 — STABLE MARKET                                          │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌─────────────────────┐  ┌─────────────────────┐  ┌─────────────────────┐ │
│  │ Population Growth   │  │ Employment          │  │ Home Price          │ │
│  │      +2.1%          │  │     4.2%            │  │    +3.8%            │ │
│  │   YoY (Above avg)   │  │  Unemployment       │  │  YoY Appreciation   │ │
│  │       ✓ Good        │  │    ✓ Healthy        │  │    ✓ Moderate       │ │
│  └─────────────────────┘  └─────────────────────┘  └─────────────────────┘ │
│                                                                              │
│  ┌─────────────────────┐  ┌─────────────────────┐  ┌─────────────────────┐ │
│  │ Days on Market      │  │ Foreclosure Rate    │  │ Rent/Own Ratio      │ │
│  │      34 days        │  │     0.4%            │  │     1.12            │ │
│  │   Market avg: 45    │  │  National: 0.6%     │  │  Favors ownership   │ │
│  │       ✓ Active      │  │    ✓ Low Risk       │  │    ✓ Balanced       │ │
│  └─────────────────────┘  └─────────────────────┘  └─────────────────────┘ │
│                                                                              │
│  Key Economic Drivers                                                        │
│  • Major employers: Intel, Banner Health, Arizona State University          │
│  • Diversified economy reduces single-industry risk                          │
│  • Strong in-migration from California continues                             │
│                                                                              │
│  Risk Factors Identified                                                     │
│  ⚠ Water scarcity concerns (long-term)                                      │
│  ⚠ Above-average heat exposure for property maintenance                     │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 5.3.7 Portfolio Fit Assessment

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Portfolio Fit                                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Current AZ Exposure: 8.2%                                                   │
│  ████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  Target: <15%                    │
│  ✓ Adding this note keeps geographic diversification within targets         │
│                                                                              │
│  Current Avg. LTV: 62.4%                                                     │
│  This note (58% LTV) would improve portfolio average                         │
│  ✓ Positive impact on portfolio risk profile                                │
│                                                                              │
│  Yield Impact                                                                │
│  At asking price ($231,500), effective yield: 6.68%                         │
│  ⚠ Below portfolio target of 7.0% — consider negotiating to $225,000       │
│                                                                              │
│  ─────────────────────────────────────────────────────────────────────────  │
│                                                                              │
│  AI Recommendation                                                           │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ ACQUIRE — with price negotiation                                     │   │
│  │                                                                       │   │
│  │ Strong borrower profile and healthy market fundamentals make this    │   │
│  │ an attractive addition. Recommend counter-offer at $225,000 to       │   │
│  │ achieve target yield threshold.                                       │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  [Add to Watchlist]  [Generate Report]  [Pass on Note]                      │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 6. Dummy Data Structures

### 6.1 User/Portfolio Data

```javascript
const userData = {
  user: {
    id: "usr_demo123",
    name: "Alex",
    email: "alex@example.com",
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
    { month: "2024-03", amount: 52.08 },
    { month: "2024-04", amount: 89.58 },
    { month: "2024-05", amount: 112.50 },
    { month: "2024-06", amount: 125.00 },
    { month: "2024-07", amount: 138.54 },
    { month: "2024-08", amount: 145.83 },
    { month: "2024-09", amount: 152.08 },
    { month: "2024-10", amount: 158.33 },
    { month: "2024-11", amount: 165.93 },
    { month: "2024-12", amount: 178.43 }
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
```

### 6.2 Portfolio Health Metrics

```javascript
const portfolioHealth = {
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
  avgNoteAge: 4.2, // years
  portfolioYield: 8.2
};
```

### 6.3 AI Analysis Demo Data

**Two demo scenarios are provided:** One "ACQUIRE" recommendation (Phoenix) and one "PASS" recommendation (LaMesa, TX) based on real Paperstac listing data. This shows the AI making different decisions based on risk factors.

#### Scenario A: Strong Note — ACQUIRE (Default Demo)

```javascript
const demoAnalysisAcquire = {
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
```

#### Scenario B: Risky Note — PASS (Based on Real Paperstac Listing)

This uses actual data from a live Paperstac listing to show the AI declining a note.

```javascript
const demoAnalysisPass = {
  note: {
    // Real data from Paperstac listing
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
    askingPricePercent: 75.6,  // Deep discount signals risk
    // Payment history analysis (from Excel)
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
      status: "warning"  // At threshold
    },
    creditScore: {
      value: null,  // Not provided in listing
      rating: "Unknown",
      minimum: 680,
      status: "unknown"
    },
    paymentHistory: {
      onTimeRate: 73.7,  // 14/19
      partialPayments: true,
      lateCharges: true,
      status: "warning"
    },
    seasoning: {
      months: 31,
      status: "moderate"  // 2.5 years
    },
    interestRate: {
      value: 9.30,
      marketAverage: 7.0,
      status: "warning"  // Above market suggests subprime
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
    currentStateExposure: 14.2,  // TX is already high
    maxStateExposure: 15,
    currentAvgLTV: 62.4,
    impactOnLTV: "negative",  // Would increase portfolio avg LTV
    effectiveYield: 12.3,  // High yield due to discount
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
```

#### Paperstac Data Field Reference

When parsing Paperstac listings, these are the available fields:

```javascript
const paperstacFields = {
  noteTerms: {
    lienPosition: "1st | 2nd",
    performance: "Performing | Non-Performing",
    noteType: "Mortgage | Deed of Trust | Land Contract",
    legalStatus: "None | Foreclosure | Bankruptcy",
    unpaidPrincipalBalance: "number",
    loanToValue: "percent",
    originationDate: "date",
    originalBalance: "number",
    totalPayoff: "number",
    paymentsRemaining: "number",
    interestRate: "percent",
    interestOnlyLoan: "boolean",
    principalAndInterestPayment: "number",
    escrowImpounds: "number",
    totalMonthlyPayment: "number",
    lastPaymentReceivedDate: "date",
    nextPaymentDate: "date",
    maturityDate: "date",
    accruedLateCharges: "number",
    hardestHitFundState: "boolean",
    judicialState: "boolean",
    nonJudicialState: "boolean"
  },
  propertyDetails: {
    propertyType: "Single Family | Multi-Family | Condo | etc",
    streetAddress: "string (login required)",
    city: "string",
    state: "string",
    zip: "string",
    county: "string",
    yearBuilt: "number",
    floorSizeSqFt: "number",
    lotSizeSqFt: "number",
    bedrooms: "number",
    bathrooms: "number",
    occupancyStatus: "Occupied | Vacant | Unknown"
  },
  dueDiligence: {
    propertyValuations: [
      {
        value: "number",
        range: { low: "number", high: "number" },
        ltv: "percent",
        date: "date",
        type: "Zestimate | BPO | Appraisal",
        providedBy: "string"
      }
    ]
  },
  listing: {
    listPrice: "number",
    dateList: "date",
    noteUpdated: "date"
  }
};

// Payment history fields (from Excel export)
const paymentHistoryFields = {
  account: "string",
  depositDate: "date",
  effectiveDate: "date",
  dueDate: "date",
  transactionAmount: "number",
  principal: "number",
  interest: "number",
  reserves: "number",  // Escrow
  suspense: "number",  // Partial payment holding
  advanceFees: "number",
  ascFees: "number",
  lateCharge: "number",
  principalBalance: "number",
  checkOrTranId: "string",
  note: "string"  // Pmt | Partial Pmt | TAXDISB | INSDISB | etc
};
```
```

---

## 7. Technical Implementation Notes

### 7.1 Project Setup

```bash
# Recommended: Vite + React + Tailwind
npm create vite@latest notestream -- --template react
cd notestream
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Additional dependencies
npm install recharts lucide-react framer-motion
```

### 7.2 File Structure

```
src/
├── components/
│   ├── ui/                    # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Input.jsx
│   │   ├── Badge.jsx
│   │   ├── ProgressBar.jsx
│   │   └── ThemeToggle.jsx
│   ├── landing/               # Landing page sections
│   │   ├── Hero.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── Calculator.jsx
│   │   ├── Comparison.jsx
│   │   └── Footer.jsx
│   ├── dashboard/             # Dashboard components
│   │   ├── PortfolioSummary.jsx
│   │   ├── YieldTiers.jsx
│   │   ├── IncomeChart.jsx
│   │   ├── HealthMetrics.jsx
│   │   └── ActivityFeed.jsx
│   └── analyze/               # AI tool components
│       ├── InputSection.jsx
│       ├── ScoreGauge.jsx
│       ├── NoteDetails.jsx
│       ├── RiskAnalysis.jsx
│       ├── MarketAnalysis.jsx
│       └── PortfolioFit.jsx
├── data/
│   └── dummyData.js           # All mock data
├── pages/
│   ├── Landing.jsx
│   ├── Dashboard.jsx
│   └── Analyze.jsx
├── context/
│   └── ThemeContext.jsx       # Dark/light mode
├── App.jsx
├── index.css                  # Tailwind + custom CSS vars
└── main.jsx
```

### 7.3 Key Implementation Tips

**Dark Mode Toggle:**
```jsx
// Simple implementation using Tailwind's dark mode
// Add 'dark' class to <html> element

const [isDark, setIsDark] = useState(true);

useEffect(() => {
  document.documentElement.classList.toggle('dark', isDark);
}, [isDark]);
```

**Number Formatting:**
```jsx
// Utility for currency display
const formatCurrency = (num) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(num);
};

// Utility for percentages
const formatPercent = (num) => `${num.toFixed(1)}%`;
```

**Recharts Basic Setup:**
```jsx
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

<ResponsiveContainer width="100%" height={200}>
  <AreaChart data={incomeHistory}>
    <XAxis dataKey="month" />
    <YAxis />
    <Tooltip />
    <Area 
      type="monotone" 
      dataKey="amount" 
      stroke="#f59e0b" 
      fill="#f59e0b" 
      fillOpacity={0.2} 
    />
  </AreaChart>
</ResponsiveContainer>
```

**Animated Score Gauge (simple version):**
```jsx
// Use framer-motion for the score reveal
import { motion } from 'framer-motion';

<motion.div
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{ type: "spring", duration: 0.8 }}
>
  <div className="text-6xl font-bold text-amber-500">84</div>
  <div className="text-slate-400">/100</div>
</motion.div>
```

### 7.4 Routing

```jsx
// Simple routing with React Router
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

<BrowserRouter>
  <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/analyze" element={<Analyze />} />
  </Routes>
</BrowserRouter>
```

---

## 8. Demo Script Suggestions

For the presentation, consider this flow:

### Main Demo Flow

1. **Start on Landing Page** — Walk through the value prop, show the calculator
2. **"Login" to Dashboard** — Show the investor experience, explain yield tiers
3. **Navigate to AI Analyzer** — "Let me show you how our acquisition team evaluates notes"
4. **Demo the PASS scenario first** — Shows the AI being selective, builds credibility
5. **Then demo the ACQUIRE scenario** — Shows what a good note looks like
6. **Highlight the contrast** — "Not every note makes it through. That's the point."

### AI Analyzer Demo Mechanics

**Option 1: Pre-loaded Examples (Simpler)**
```
┌─────────────────────────────────────────────────────────────────┐
│  Try an Example                                                  │
│                                                                  │
│  [Phoenix, AZ - Strong Note]  [LaMesa, TX - Risky Note]        │
│                                                                  │
│  Or paste your own listing data below...                        │
└─────────────────────────────────────────────────────────────────┘
```
Clicking either button loads the pre-built analysis for that scenario.

**Option 2: Simulated Processing (More Impressive)**
1. User pastes text or URL
2. Show a 2-3 second loading animation ("Analyzing note terms... Evaluating market data... Calculating portfolio fit...")
3. Always show the same pre-built result (randomly pick ACQUIRE or PASS, or base on keyword detection in the input)

**Option 3: Keyword Detection (Most Interactive)**
Parse the input for signals and show appropriate result:
- If input contains "TX" or "rural" → show PASS result
- If input contains "AZ" or "Phoenix" or "Denver" → show ACQUIRE result
- Default to ACQUIRE for unknown inputs

### Demo Talking Points by Screen

**Landing Page:**
- "Traditional mortgage investing requires $250K+ minimums and accredited status"
- "We're bringing institutional-grade yields to everyday investors"
- *Show calculator* — "Put in $10K at our Standard tier... that's $800/year in passive income"

**Dashboard:**
- "This is what your account looks like once you're invested"
- "Notice the yield tiers — longer commitment, higher returns. We can plan liquidity better, you earn more."
- *Point to health metrics* — "Complete transparency. You see exactly what's in the portfolio."

**AI Analyzer:**
- "This is where the magic happens. Our proprietary AI evaluates every note before acquisition."
- *Show the PASS example first* — "Look at this LaMesa, Texas note. 9.3% interest rate, rural market, payment history issues. Score: 38. We pass."
- *Show the ACQUIRE example* — "Compare to this Phoenix note. 58% LTV, perfect payment history, growing metro. Score: 84. This is what we buy."
- "This selectivity is how we maintain 7-9% yields while keeping defaults near zero."

---

## 9. Presentation Talking Points

When demoing, emphasize:

- **The market gap**: "No one is doing fractional performing mortgages for retail investors"
- **The AI angle**: "We're not just buying any notes — ML models score 50+ market factors"
- **The UX**: "Mortgage investing shouldn't feel like reading a term sheet"
- **The tier system**: "Aligns investor and company incentives around liquidity"
- **Risk management**: "Conservative LTV, geographic diversification, seasoned notes only"

---

## 10. Out of Scope (For This Prototype)

- Actual authentication/accounts
- Backend/database
- Real data or API integrations
- Transaction processing
- Document upload processing
- Mobile responsiveness (nice to have, not critical for demo)

---

## 11. Success Criteria

The prototype should:

✅ Look and feel like a real, professional fintech platform  
✅ Clearly communicate the value proposition  
✅ Demonstrate the AI-powered differentiation  
✅ Show realistic data and workflows  
✅ Be stable enough for a live demo  
✅ Impress evaluators on functionality and execution (20% of grade)

---

*PRD Version 1.0 — Ready for implementation*
