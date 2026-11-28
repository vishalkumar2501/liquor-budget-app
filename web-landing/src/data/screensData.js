export const SCREENS = [
  {
    id: "login",
    n: "01",
    name: "Registration & Login",
    group: "Onboarding",
    phase: "Phase 1 · Registration",
    desc: "Mobile OTP sign-in with a legal-age gate woven into the flow — date of birth is checked against the user's state rules before the first dashboard ever renders.",
    points: [
      "Mobile number + 4-digit OTP with auto-advance fields",
      "Age verification against state legal age (25 in Delhi)",
      "Location permission to apply accurate state excise laws",
      "Dry states (Gujarat, Bihar, Nagaland, Mizoram) strictly blocked"
    ]
  },
  {
    id: "dashboard",
    n: "02",
    name: "Home Dashboard",
    group: "Core",
    phase: "Phase 2 · Dashboard",
    desc: "The nerve centre: available wallet funds, bank link status, real-time monthly & annual budget rings and instant access to payment, split and history tools.",
    points: [
      "Wallet balance: ₹3,500 with linked bank status",
      "Monthly ring: 60% spent (₹3,000 / ₹5,000) · ₹2,000 left",
      "Annual progress: ₹24,000 spent of ₹60,000 limit",
      "Quick actions: Wallet, Scan & Pay, Split Cost, Reports"
    ]
  },
  {
    id: "budget",
    n: "03",
    name: "Budget Settings",
    group: "Core",
    phase: "Phase 2 · Budget engine",
    desc: "Controls where the user decides their guardrails: monthly slider linked 12x to the annual limit, bottle price boundaries, and early 80% / 100% hard stop toggles.",
    points: [
      "Monthly slider from ₹2,000 to ₹20,000 (default ₹5,000)",
      "Annual budget locked as Monthly × 12 (₹60,000)",
      "Bottle price range: Min ₹500 to Max ₹5,000",
      "Alert at 80% and optional Hard Stop at 100%"
    ]
  },
  {
    id: "directory",
    n: "04",
    name: "Liquor Search & Directory",
    group: "Discovery",
    phase: "Phase 3 · Directory",
    desc: "Verified catalog with search, category chips, bottle sizes, ABV percentage and licensed retailer stock status.",
    points: [
      "Search by brand, category or shop across 7 Indian categories",
      "Bottle sizes, ABV% and verified MRP clearly stated",
      "State-wise excise prices automatically adjusted",
      "In-stock indicators for verified local retailers"
    ]
  },
  {
    id: "compare",
    n: "05",
    name: "Price Comparison",
    group: "Discovery",
    phase: "Phase 3 · Comparison",
    desc: "Multi-retailer price comparison for identical bottles across licensed stores in Delhi, Gurugram, Bengaluru and Mumbai.",
    points: [
      "Side-by-side shop pricing for the selected bottle",
      "Savings highlighted (e.g. Save ₹200 at Royal Cellar)",
      "Distance to shop and excise licence verification badge",
      "One-tap navigation or reserve for pickup"
    ]
  },
  {
    id: "shops",
    n: "06",
    name: "Nearby Shop Finder",
    group: "Discovery",
    phase: "Phase 3 · Shop finder",
    desc: "GPS-powered retailer finder listing only government-licensed excise stores with distance in kilometers, operating hours and wallet-pay authorization.",
    points: [
      "Proximity-sorted store list (0.8 km, 1.2 km, 2.8 km)",
      "Government excise licence numbers displayed (L-6 / DL-EX)",
      "Opening hours, phone contacts and map directions",
      "Wallet-Pay authorized retailer verification tick"
    ]
  },
  {
    id: "calculator",
    n: "07",
    name: "Cost Calculator",
    group: "Tools",
    phase: "Phase 3 · Calculator",
    desc: "Calculates unit price × quantity + state excise tax + packaging fee, warning the user if the total exceeds their remaining monthly allowance.",
    points: [
      "Quantity selector with immediate subtotal refresh",
      "State-specific tax percentage and packaging charges",
      "Budget impact meter (% of remaining monthly budget)",
      "Warning banner triggers if purchase exceeds budget"
    ]
  },
  {
    id: "wallet",
    n: "08",
    name: "Digital Wallet",
    group: "Money",
    phase: "Phase 3 · Wallet",
    desc: "Closed-loop digital wallet. Top-ups add to balance without counting as an expense, keeping the liquor budget strictly accurate.",
    points: [
      "Top-up in ₹500, ₹1,000, ₹2,000 quick chips via UPI",
      "Top-ups marked 'Not an Expense' in the ledger",
      "Auto-deduct status visible on the gold card",
      "Refunds returned directly to the wallet balance"
    ]
  },
  {
    id: "bank",
    n: "09",
    name: "Bank Account & UPI",
    group: "Money",
    phase: "Phase 3 · Bank integration",
    desc: "Linked bank accounts and UPI IDs presented as tokenized cards. Strictly zero storage of raw account numbers, debit cards or banking PINs.",
    points: [
      "Masked identifiers only (e.g. HDFC •••• 4521, aarav@okhdfc)",
      "PCI-DSS and tokenized bank provider integration",
      "Provider-hosted linking for new accounts",
      "Direct UPI payment without pre-loading wallet"
    ]
  },
  {
    id: "scanpay",
    n: "10",
    name: "Scan & Pay",
    group: "Money",
    phase: "Phase 3 · Payments",
    desc: "The critical payment moment. Locks onto a licensed shop QR, supports Wallet, UPI or Bank, and confirms the auto-deduction with budget protection.",
    points: [
      "Animated scan sweep with excise licence verification",
      "Source switcher: Wallet, UPI or Linked Bank",
      "Budget hard-stop blocks transaction if limit is reached (403)",
      "Successful payment creates ledger entry and budget alert"
    ]
  },
  {
    id: "split",
    n: "11",
    name: "Group Cost Sharing",
    group: "Social",
    phase: "Phase 4 · Cost sharing",
    desc: "Splits bills equally or custom-wise. When a friend reimburses their share, a negative expense delta adjusts your personal spend with zero double-counting.",
    points: [
      "₹3,600 bill split 4 ways = ₹900 per person",
      "Paid / pending statuses with one-tap WhatsApp reminders",
      "Reimbursements credit personal budget as negative delta",
      "Auditable split record linked to the shop receipt"
    ]
  },
  {
    id: "history",
    n: "12",
    name: "Transaction History",
    group: "Records",
    phase: "Phase 4 · Expense management",
    desc: "Filterable transaction ledger. Failed payments remain recorded but inert; refunds reverse the exact purchase amount with idempotency guarantees.",
    points: [
      "Filters: All, Expenses, Top-ups, Refunds",
      "Unique idempotency key (transactionId) on every row",
      "Failed payments logged with 'No deduction'",
      "Reversed refunds adjust monthly and annual totals"
    ]
  },
  {
    id: "reports",
    n: "13",
    name: "Monthly & Annual Reports",
    group: "Records",
    phase: "Phase 4 · Reports & analytics",
    desc: "Clear visual breakdown of spending patterns: monthly bars, category percentages (Whisky 46%, Wine 22%, Beer 18%) and overall budget health status.",
    points: [
      "Monthly expenditure bar chart against budget caps",
      "Category distribution breakdown across spirits & brews",
      "Health verdict: 'On Track at 40% of Annual Cap'",
      "Premium tier unlocks PDF/Excel tax and audit exports"
    ]
  },
  {
    id: "plans",
    n: "14",
    name: "Subscription Plans",
    group: "Growth",
    phase: "Phase 5 · Subscriptions",
    desc: "Free (₹0), Premium (₹99/mo, ₹999/yr) and Pro (₹199/mo, ₹1,999/yr) with annual billing savings (~16%) and automated renewal alerts.",
    points: [
      "Free: Core budget, 1 active split, licensed directory",
      "Premium: Unlimited splits, 100% hard stop, PDF/Excel export",
      "Pro: Multi-user budgeting, state trend alerts, priority support",
      "Zero hidden fees; reminders sent 3 days before renewal"
    ]
  },
  {
    id: "profile",
    n: "15",
    name: "Profile & Settings",
    group: "Account",
    phase: "Phase 1 · Profile",
    desc: "User identity, verification credentials, linked accounts, budget shortcuts and full privacy controls compliant with the Digital Personal Data Protection (DPDP) Act 2023.",
    points: [
      "Excise legal-age verified badge (25+ in Delhi)",
      "Budget and subscription status summary cards",
      "Support ticket submission and notification inbox",
      "DPDP Act compliant data export and profile erasure"
    ]
  }
];
