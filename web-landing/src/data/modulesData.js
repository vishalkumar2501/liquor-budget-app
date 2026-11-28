export const MODULES = [
  {
    id: "auth",
    name: "User Registration & KYC",
    desc: "Mobile OTP authentication with legal-age verification and dry-state compliance built into the first step.",
    phase: "Phase 1 · Onboarding",
    icon: "UserIcon"
  },
  {
    id: "budget",
    name: "Budget Management Engine",
    desc: "Monthly and annual spending limits, bottle price boundaries, 80% early warning, and 100% hard-stop rule.",
    phase: "Phase 2 · Core Budget",
    icon: "SlidersIcon"
  },
  {
    id: "directory",
    name: "Liquor Product Catalog",
    desc: "Search, filter and discover liquor products with brand, ABV percentage, bottle sizes and state excise MRPs.",
    phase: "Phase 3 · Directory",
    icon: "BottleIcon"
  },
  {
    id: "compare",
    name: "Price Comparison Engine",
    desc: "Compare verified prices across licensed retailers in your city to find the best deal on every bottle.",
    phase: "Phase 3 · Discovery",
    icon: "SearchIcon"
  },
  {
    id: "calc",
    name: "Cost & Tax Calculator",
    desc: "Itemized purchase computation: unit price × quantity + state excise duty + packaging fees with budget warning.",
    phase: "Phase 3 · Tools",
    icon: "CalculatorIcon"
  },
  {
    id: "shops",
    name: "Licensed Retailer Finder",
    desc: "Proximity-based discovery of authorized Indian excise shops with verified licence numbers and hours.",
    phase: "Phase 3 · Shop Finder",
    icon: "MapIcon"
  },
  {
    id: "wallet",
    name: "Closed-Loop Digital Wallet",
    desc: "Instant wallet top-up via UPI without counting towards expenses. Auto-deduction and reversal support.",
    phase: "Phase 3 · Wallet",
    icon: "WalletIcon"
  },
  {
    id: "bank",
    name: "Bank & UPI Integration",
    desc: "Tokenized payment method linking. Strictly zero storage of raw account numbers, debit cards or PINs.",
    phase: "Phase 3 · Payments",
    icon: "BankIcon"
  },
  {
    id: "scanpay",
    name: "Scan & Pay with Hard-Stop",
    desc: "Scan retailer QR codes and pay via Wallet, UPI or Bank. Hard stop blocks transactions if budget is 100% used.",
    phase: "Phase 3 · Payments",
    icon: "ScanIcon"
  },
  {
    id: "tracking",
    name: "Automatic Expense Tracking",
    desc: "Every confirmed purchase records itself to the personal ledger with an auditable idempotency key.",
    phase: "Phase 4 · Ledger",
    icon: "BoltIcon"
  },
  {
    id: "split",
    name: "Group Cost Sharing",
    desc: "Equal or custom bill splitting with WhatsApp reminders and negative expense delta reimbursement credit.",
    phase: "Phase 4 · Social",
    icon: "SplitIcon"
  },
  {
    id: "history",
    name: "Transaction History & Ledger",
    desc: "Daily, weekly, monthly and annual ledger entries with status indicators and refund references.",
    phase: "Phase 4 · Expense",
    icon: "ClockIcon"
  },
  {
    id: "reports",
    name: "Reports & Visual Analytics",
    desc: "Visual charts, category breakdown and budget health indicators without spreadsheet complexity.",
    phase: "Phase 4 · Analytics",
    icon: "ReportsIcon"
  },
  {
    id: "plans",
    name: "Subscription Plans (Free/Pro)",
    desc: "Free (₹0), Premium (₹99/mo, ₹999/yr) and Pro (₹199/mo, ₹1,999/yr) with annual billing savings.",
    phase: "Phase 5 · Subscriptions",
    icon: "CrownIcon"
  }
];
