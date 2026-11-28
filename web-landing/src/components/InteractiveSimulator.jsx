import React, { useState } from "react";
import { SCREENS } from "../data/screensData";
import { executeWalletTopup, executePayment, verifyOtp } from "../services/api";
import { 
  WalletIcon, 
  ScanIcon, 
  SplitIcon, 
  ReportsIcon, 
  BellIcon, 
  CheckIcon, 
  ShieldIcon, 
  BoltIcon, 
  ClockIcon, 
  BankIcon,
  SearchIcon,
  BottleIcon
} from "./SvgIcons";

export function InteractiveSimulator({ onShowToast }) {
  const [activeScreenId, setActiveScreenId] = useState("dashboard");
  const [walletBalance, setWalletBalance] = useState(3500);
  const [spentMonthly, setSpentMonthly] = useState(3000);
  const monthlyLimit = 5000;

  // Split state
  const [members, setMembers] = useState([
    { id: 1, name: "Aarav (you)", share: 900, status: "Settled", paid: true },
    { id: 2, name: "Rohan Sharma", share: 900, status: "Pending", paid: false },
    { id: 3, name: "Kabir Patel", share: 900, status: "Settled", paid: true },
    { id: 4, name: "Nikhil Iyer", share: 900, status: "Pending", paid: false }
  ]);

  // Payment simulator
  const [payAmount, setPayAmount] = useState(1500);
  const [payMethod, setPayMethod] = useState("wallet");

  // Cost calculator mini simulator
  const [calcQty, setCalcQty] = useState(2);
  const [calcStateDiff, setCalcStateDiff] = useState(0);
  const baseUnitPrice = 4450;

  const activeScreen = SCREENS.find((s) => s.id === activeScreenId) || SCREENS[1];

  // Budget ring calculations
  const remainingMonthly = Math.max(0, monthlyLimit - spentMonthly);
  const utilizationPct = Math.min(100, Math.round((spentMonthly / monthlyLimit) * 100));
  const ringCircumference = 238.7; // 2 * PI * 38
  const ringOffset = ringCircumference - (utilizationPct / 100) * ringCircumference;

  // Handle simulated payment
  const handlePay = () => {
    const amt = Number(payAmount) || 0;
    if (amt <= 0) return;

    if (payMethod === "wallet" && walletBalance < amt) {
      if (onShowToast) onShowToast("Insufficient wallet balance for this purchase");
      return;
    }

    if (payMethod === "wallet") {
      setWalletBalance((prev) => Math.max(0, prev - amt));
    }
    const newSpent = spentMonthly + amt;
    setSpentMonthly(newSpent);

    // Seamless background backend call with offline fallback
    executePayment({
      amount: amt,
      paymentMethod: payMethod.toUpperCase(),
      shopName: "Royal Cellar, GK-2"
    }).catch(() => {});

    if (onShowToast) {
      onShowToast(`Paid ₹${amt.toLocaleString("en-IN")} · Budget auto-deducted`);
    }
    setActiveScreenId("dashboard");
  };

  // Handle wallet top-up
  const handleTopup = (amt) => {
    setWalletBalance((prev) => prev + amt);

    // Seamless background backend call with offline fallback
    executeWalletTopup(amt, "UPI").catch(() => {});

    if (onShowToast) {
      onShowToast(`Added ₹${amt.toLocaleString("en-IN")} via UPI · Not an expense`);
    }
  };

  // Toggle member paid status in split
  const toggleMemberPaid = (id) => {
    setMembers((prev) =>
      prev.map((m) => {
        if (m.id === id) {
          const nextPaid = !m.paid;
          if (nextPaid) {
            // Reimbursement received: personal spend reduces!
            setSpentMonthly((s) => Math.max(0, s - m.share));
            if (onShowToast) onShowToast(`Reimbursement of ₹${m.share} received · Budget credited`);
          } else {
            setSpentMonthly((s) => s + m.share);
          }
          return {
            ...m,
            paid: nextPaid,
            status: nextPaid ? "Settled" : "Pending"
          };
        }
        return m;
      })
    );
  };

  // Mini calculator totals
  const calcSubtotal = (baseUnitPrice + calcStateDiff) * calcQty;
  const calcTax = Math.round(calcSubtotal * 0.18);
  const calcTotal = calcSubtotal + calcTax + 20;

  return (
    <section className="blk" id="screens">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">The Living Prototype</span>
          <h2>Fifteen screens, one interactive simulator</h2>
          <p>
            Select any screen from the rail to preview the exact Figma layout inside the phone mockup.
            Test the live interactions: verify OTP, simulate a Scan &amp; Pay checkout to see the budget ring sweep,
            top up your wallet, or settle group split shares.
          </p>
        </div>

        <div className="showcase-shell">
          <div className="showcase-grid">
            {/* Left Rail: List of 15 screens */}
            <div className="rail" role="tablist" aria-label="App screens index">
              {SCREENS.map((screen) => (
                <button
                  key={screen.id}
                  onClick={() => setActiveScreenId(screen.id)}
                  className={`rail-item ${activeScreenId === screen.id ? "active" : ""}`}
                  role="tab"
                  aria-selected={activeScreenId === screen.id}
                >
                  <span className="rail-num">{screen.n}</span>
                  <span className="rail-title">{screen.name}</span>
                </button>
              ))}
            </div>

            {/* Center: Interactive Phone Stage */}
            <div className="phone-stage">
              <div className="phone-glow"></div>
              <div className="phone">
                <div className="ph-status">
                  <span>9:41</span>
                  <div className="ph-notch"></div>
                  <span>5G · 100%</span>
                </div>

                <div className="ph-viewport">
                  {/* SCREEN 01: LOGIN */}
                  {activeScreenId === "login" && (
                    <div>
                      <div style={{ textAlign: "center", padding: "20px 6px 10px" }}>
                        <div style={{ width: 64, height: 64, margin: "0 auto 12px", borderRadius: 18, display: "grid", placeItems: "center", background: "linear-gradient(145deg, #3a2a10, #191104)", border: "1px solid rgba(242, 192, 99, 0.5)", color: "var(--amber-2)", fontFamily: "Marcellus, serif", fontSize: 30 }}>
                          ₹
                        </div>
                        <div className="ph-title">Welcome back</div>
                        <p className="ph-sub" style={{ marginTop: 4 }}>
                          Sign in with your mobile number. Legal drinking age is verified before entry.
                        </p>
                      </div>

                      <div className="field" style={{ marginTop: 16 }}>
                        <label>Mobile Number</label>
                        <input type="tel" defaultValue="+91 98110 24680" />
                      </div>

                      <div className="field">
                        <label>One-Time Password (OTP)</label>
                        <div className="otp-row">
                          <input type="text" maxLength={1} defaultValue="1" readOnly />
                          <input type="text" maxLength={1} defaultValue="2" readOnly />
                          <input type="text" maxLength={1} defaultValue="3" readOnly />
                          <input type="text" maxLength={1} defaultValue="4" readOnly />
                        </div>
                      </div>

                      <button 
                        onClick={() => {
                          verifyOtp("+91 98110 24680", "1234").catch(() => {});
                          setActiveScreenId("dashboard");
                        }} 
                        className="ph-btn"
                      >
                        Verify &amp; Continue →
                      </button>

                      <div className="alert-banner amber" style={{ marginTop: 14 }}>
                        <ShieldIcon size={16} />
                        <span>
                          <b>Excise Gate:</b> Age verified against Indian state laws (25+ in Delhi, MH; 18 in Goa).
                        </span>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 02: DASHBOARD */}
                  {activeScreenId === "dashboard" && (
                    <div>
                      <div className="ph-head">
                        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                          <span style={{ width: 34, height: 34, borderRadius: "50%", background: "var(--amber-2)", color: "#1c1204", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13 }}>
                            AM
                          </span>
                          <div>
                            <div className="ph-eyebrow">Good evening</div>
                            <div style={{ fontFamily: "Marcellus, serif", fontSize: 18, color: "var(--ph-ink)" }}>Aarav Mehta</div>
                          </div>
                        </div>
                        <button onClick={() => onShowToast && onShowToast("Budget Alert: 60% of monthly cap used")} style={{ background: "transparent", border: 0, color: "var(--amber-2)", cursor: "pointer" }}>
                          <BellIcon size={20} />
                        </button>
                      </div>

                      {/* Gold Wallet Card */}
                      <div className="gold-card" style={{ marginTop: 10 }}>
                        <div className="lbl">Available Wallet Balance</div>
                        <div className="big">₹{walletBalance.toLocaleString("en-IN")}</div>
                        <div className="rowline">
                          <span>Bank · HDFC •••• 4521</span>
                          <span style={{ color: "var(--green)", fontWeight: 700 }}>✓ Verified</span>
                        </div>
                      </div>

                      {/* Monthly Budget Ring */}
                      <div className="ph-card" style={{ marginTop: 10 }}>
                        <div className="ring-wrap">
                          <svg className="ring-big" width="88" height="88" viewBox="0 0 92 92">
                            <circle className="track" cx="46" cy="46" r="38" fill="none" strokeWidth="8" />
                            <circle 
                              className="prog" 
                              cx="46" 
                              cy="46" 
                              r="38" 
                              fill="none" 
                              strokeWidth="8" 
                              strokeDasharray={ringCircumference} 
                              strokeDashoffset={ringOffset} 
                            />
                            <text x="46" y="52" textAnchor="middle" fill="#fff6e3" fontFamily="Marcellus, serif" fontSize="18" transform="rotate(90 46 46)">
                              {utilizationPct}%
                            </text>
                          </svg>
                          <div>
                            <div className="ph-eyebrow">Monthly Budget · Nov</div>
                            <div style={{ fontFamily: "Marcellus, serif", fontSize: 20, color: "var(--ph-ink)", margin: "2px 0" }}>
                              ₹{remainingMonthly.toLocaleString("en-IN")} left
                            </div>
                            <div className="ph-sub">
                              Spent ₹{spentMonthly.toLocaleString("en-IN")} of ₹{monthlyLimit.toLocaleString("en-IN")}
                              <br />Alerts at 80% · Hard stop 100%
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Quick Actions */}
                      <div className="quick-grid" style={{ marginTop: 12 }}>
                        <button onClick={() => setActiveScreenId("wallet")} className="quick">
                          <span className="qi"><WalletIcon size={16} /></span>
                          Wallet
                        </button>
                        <button onClick={() => setActiveScreenId("scanpay")} className="quick scan">
                          <span className="qi"><ScanIcon size={16} /></span>
                          Scan &amp; Pay
                        </button>
                        <button onClick={() => setActiveScreenId("split")} className="quick">
                          <span className="qi"><SplitIcon size={16} /></span>
                          Split
                        </button>
                        <button onClick={() => setActiveScreenId("reports")} className="quick">
                          <span className="qi"><ReportsIcon size={16} /></span>
                          Reports
                        </button>
                      </div>

                      {/* Recent Activities */}
                      <div className="ph-eyebrow" style={{ margin: "14px 0 6px" }}>Recent Activity</div>
                      <div className="txn">
                        <span className="ti"><BottleIcon size={16} /></span>
                        <div>
                          <b>Royal Cellar, GK-2</b>
                          <small>Today · Single Malt</small>
                        </div>
                        <span className="amt neg">−₹1,500</span>
                      </div>
                      <div className="txn">
                        <span className="ti"><SplitIcon size={16} /></span>
                        <div>
                          <b>Split · Friday Crew</b>
                          <small>Yesterday · Reimbursement</small>
                        </div>
                        <span className="amt pos">+₹900</span>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 03: BUDGET SETTINGS */}
                  {activeScreenId === "budget" && (
                    <div>
                      <div className="ph-head">
                        <div>
                          <div className="ph-eyebrow">Budget Engine</div>
                          <div className="ph-title">Budget Settings</div>
                          <div className="ph-sub">Set monthly and annual limits with hard stops.</div>
                        </div>
                      </div>

                      <div className="ph-card" style={{ marginTop: 10 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                          <span style={{ fontSize: 12, color: "var(--ph-ink-2)" }}>Monthly Limit</span>
                          <b style={{ color: "var(--amber-2)" }}>₹5,000</b>
                        </div>
                        <input type="range" min="2000" max="20000" step="500" defaultValue="5000" style={{ width: "100%", accentColor: "var(--amber-2)" }} />
                        <div style={{ fontSize: 11, color: "var(--ph-ink-3)", marginTop: 4 }}>
                          Annual Cap: ₹60,000 (Monthly × 12)
                        </div>
                      </div>

                      <div className="ph-card" style={{ marginTop: 10 }}>
                        <div className="ph-eyebrow">Bottle Price Range</div>
                        <div style={{ display: "flex", justifyContent: "space-between", margin: "8px 0" }}>
                          <span>Min: <b>₹500</b></span>
                          <span>Max: <b>₹5,000</b></span>
                        </div>
                        <p className="ph-sub">Used to recommend within your taste &amp; spending tier.</p>
                      </div>

                      <div className="ph-card" style={{ marginTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div>
                          <b>Alert at 80% Utilization</b>
                          <div className="ph-sub">Sends notification at ₹4,000</div>
                        </div>
                        <span style={{ color: "var(--green)", fontWeight: 700 }}>ON</span>
                      </div>

                      <div className="ph-card" style={{ marginTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div>
                          <b>100% Hard Stop</b>
                          <div className="ph-sub">Blocks checkout if limit exceeded</div>
                        </div>
                        <span style={{ color: "var(--amber-2)", fontWeight: 700 }}>ENABLED</span>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 04: DIRECTORY */}
                  {activeScreenId === "directory" && (
                    <div>
                      <div className="ph-head">
                        <div>
                          <div className="ph-eyebrow">Catalog</div>
                          <div className="ph-title">Liquor Directory</div>
                          <div className="ph-sub">Verified excise brands and state pricing.</div>
                        </div>
                      </div>

                      <div className="field">
                        <input type="text" placeholder="Search brands, whisky, beer..." defaultValue="Amrut" />
                      </div>

                      <div className="txn">
                        <span className="ti"><BottleIcon size={16} /></span>
                        <div>
                          <b>Amrut Fusion Single Malt</b>
                          <small>750ml · 50.0% ABV · Delhi</small>
                        </div>
                        <span className="amt">₹4,450</span>
                      </div>

                      <div className="txn">
                        <span className="ti"><BottleIcon size={16} /></span>
                        <div>
                          <b>Paul John Edited Single Malt</b>
                          <small>750ml · 46.0% ABV · Delhi</small>
                        </div>
                        <span className="amt">₹4,150</span>
                      </div>

                      <div className="txn">
                        <span className="ti"><BottleIcon size={16} /></span>
                        <div>
                          <b>Greater Than London Dry Gin</b>
                          <small>750ml · 42.8% ABV · Delhi</small>
                        </div>
                        <span className="amt">₹1,150</span>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 05: PRICE COMPARISON */}
                  {activeScreenId === "compare" && (
                    <div>
                      <div className="ph-head">
                        <div>
                          <div className="ph-eyebrow">Price Comparison</div>
                          <div className="ph-title">Amrut Fusion 750ml</div>
                          <div className="ph-sub">Comparing 3 verified stores in Delhi NCR</div>
                        </div>
                      </div>

                      <div className="ph-card" style={{ borderLeft: "4px solid var(--green)", marginBottom: 8 }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <b>The Wine &amp; Beer Shop</b>
                          <b style={{ color: "var(--green)" }}>₹4,450</b>
                        </div>
                        <div className="ph-sub">Connaught Place · 1.2 km away · In Stock</div>
                      </div>

                      <div className="ph-card" style={{ marginBottom: 8 }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <b>Discovery Wines</b>
                          <b>₹4,550</b>
                        </div>
                        <div className="ph-sub">Cyber Hub · 3.5 km away · In Stock</div>
                      </div>

                      <div className="ph-card">
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <b>Living Liquidz</b>
                          <b>₹4,600</b>
                        </div>
                        <div className="ph-sub">South Ex · 5.1 km away · In Stock</div>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 06: NEARBY SHOPS */}
                  {activeScreenId === "shops" && (
                    <div>
                      <div className="ph-head">
                        <div>
                          <div className="ph-eyebrow">Excise Store Locator</div>
                          <div className="ph-title">Licensed Shops</div>
                          <div className="ph-sub">Sorted by GPS proximity.</div>
                        </div>
                      </div>

                      <div className="ph-card" style={{ marginBottom: 10 }}>
                        <b>The Wine &amp; Beer Shop</b>
                        <div className="ph-sub">Connaught Place, New Delhi</div>
                        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 11, color: "var(--amber-2)" }}>
                          <span>1.2 km away</span>
                          <span>Licence: DL-EX-2024-8841</span>
                        </div>
                      </div>

                      <div className="ph-card" style={{ marginBottom: 10 }}>
                        <b>Discovery Wines</b>
                        <div className="ph-sub">DLF Cyber Hub, Gurugram</div>
                        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 11, color: "var(--amber-2)" }}>
                          <span>3.5 km away</span>
                          <span>Licence: HR-EX-2023-4412</span>
                        </div>
                      </div>

                      <div className="ph-card">
                        <b>Drops Total Spirits</b>
                        <div className="ph-sub">100ft Road Indiranagar, Bengaluru</div>
                        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 11, color: "var(--amber-2)" }}>
                          <span>4.1 km away</span>
                          <span>Licence: KA-EX-2024-1109</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 07: COST CALCULATOR */}
                  {activeScreenId === "calculator" && (
                    <div>
                      <div className="ph-head">
                        <div>
                          <div className="ph-eyebrow">Excise Calculator</div>
                          <div className="ph-title">Cost Calculator</div>
                          <div className="ph-sub">Quantity × unit price + state excise tax.</div>
                        </div>
                      </div>

                      <div className="field">
                        <label>Product</label>
                        <select defaultValue="amrut">
                          <option value="amrut">Amrut Fusion Single Malt (₹4,450)</option>
                        </select>
                      </div>

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                        <span style={{ fontSize: 12, color: "var(--ph-ink-2)" }}>Quantity</span>
                        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                          <button onClick={() => setCalcQty((q) => Math.max(1, q - 1))} className="icon-btn" style={{ padding: "4px 10px", borderRadius: 8, background: "var(--ph-card-2)", border: "1px solid var(--ph-line)", color: "var(--ph-ink)" }}>−</button>
                          <b>{calcQty}</b>
                          <button onClick={() => setCalcQty((q) => q + 1)} className="icon-btn" style={{ padding: "4px 10px", borderRadius: 8, background: "var(--ph-card-2)", border: "1px solid var(--ph-line)", color: "var(--ph-ink)" }}>+</button>
                        </div>
                      </div>

                      <div className="field">
                        <label>Purchase State</label>
                        <select onChange={(e) => setCalcStateDiff(Number(e.target.value))} defaultValue="0">
                          <option value="0">Delhi — Base excise</option>
                          <option value="750">Maharashtra (+₹750 excise)</option>
                          <option value="-500">Haryana (−₹500 rebate)</option>
                        </select>
                      </div>

                      <div className="ph-card" style={{ marginBottom: 12 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                          <span>Subtotal</span>
                          <b>₹{calcSubtotal.toLocaleString("en-IN")}</b>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                          <span>State Excise Tax (18%)</span>
                          <b>₹{calcTax.toLocaleString("en-IN")}</b>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 6 }}>
                          <span>Packaging fee</span>
                          <b>₹20</b>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid var(--ph-line)", paddingTop: 6, fontSize: 15 }}>
                          <b>Total Payable</b>
                          <b style={{ color: "var(--amber-2)" }}>₹{calcTotal.toLocaleString("en-IN")}</b>
                        </div>
                      </div>

                      <button onClick={() => setActiveScreenId("scanpay")} className="ph-btn">
                        Proceed to Scan &amp; Pay →
                      </button>
                    </div>
                  )}

                  {/* SCREEN 08: WALLET */}
                  {activeScreenId === "wallet" && (
                    <div>
                      <div className="ph-head">
                        <div>
                          <div className="ph-eyebrow">Digital Wallet</div>
                          <div className="ph-title">Closed Wallet</div>
                          <div className="ph-sub">Authorized PCI-DSS payment partner.</div>
                        </div>
                      </div>

                      <div className="gold-card" style={{ marginTop: 10 }}>
                        <div className="lbl">Wallet Balance</div>
                        <div className="big">₹{walletBalance.toLocaleString("en-IN")}</div>
                        <div className="rowline">
                          <span>Wallet ID: LBW-8821-447</span>
                          <span>Auto-Deduct: ON</span>
                        </div>
                      </div>

                      <div className="field" style={{ marginTop: 14 }}>
                        <label>Quick Top-up (Not an Expense)</label>
                        <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                          <button onClick={() => handleTopup(500)} className="ph-btn ghost" style={{ flex: 1, padding: "8px 4px", fontSize: 12 }}>+ ₹500</button>
                          <button onClick={() => handleTopup(1000)} className="ph-btn ghost" style={{ flex: 1, padding: "8px 4px", fontSize: 12 }}>+ ₹1,000</button>
                          <button onClick={() => handleTopup(2000)} className="ph-btn ghost" style={{ flex: 1, padding: "8px 4px", fontSize: 12 }}>+ ₹2,000</button>
                        </div>
                      </div>

                      <p className="ph-sub" style={{ textAlign: "center", fontSize: 11, margin: "10px 0" }}>
                        Top-ups move money into your wallet and are never counted as liquor expenses.
                      </p>
                    </div>
                  )}

                  {/* SCREEN 09: BANK ACCOUNT */}
                  {activeScreenId === "bank" && (
                    <div>
                      <div className="ph-head">
                        <div>
                          <div className="ph-eyebrow">Tokenized Rails</div>
                          <div className="ph-title">Payment Methods</div>
                          <div className="ph-sub">Zero storage of raw credentials or PINs.</div>
                        </div>
                      </div>

                      <div className="ph-card" style={{ background: "linear-gradient(140deg, #233046, #141c2c)", borderColor: "#33445f", marginTop: 10 }}>
                        <div className="ph-eyebrow" style={{ color: "#8fa8c8" }}>HDFC Bank · Primary</div>
                        <div className="mono" style={{ fontSize: 18, letterSpacing: "0.12em", margin: "8px 0 4px", color: "#eef4ff" }}>
                          •••• •••• •••• 4521
                        </div>
                        <div style={{ fontSize: 11, color: "#a9bedd" }}>Aarav Mehta · Savings</div>
                      </div>

                      <div className="ph-card" style={{ marginTop: 10 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div>
                            <b>UPI / VPA</b>
                            <div className="mono" style={{ fontSize: 12, color: "var(--ph-ink-2)" }}>aarav@okhdfc</div>
                          </div>
                          <span style={{ color: "var(--green)", fontWeight: 700, fontSize: 12 }}>Active</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 10: SCAN & PAY */}
                  {activeScreenId === "scanpay" && (
                    <div>
                      <div className="ph-head">
                        <div>
                          <div className="ph-eyebrow">Retailer Checkout</div>
                          <div className="ph-title">Pay the Shop</div>
                          <div className="ph-sub">Point at store QR with budget check.</div>
                        </div>
                      </div>

                      <div style={{ width: "100%", height: 160, borderRadius: 16, background: "#110b06", border: "2px dashed var(--amber-2)", display: "grid", placeItems: "center", margin: "12px 0", position: "relative" }}>
                        <div style={{ textAlign: "center" }}>
                          <ScanIcon size={36} className="color-gold" />
                          <div style={{ fontSize: 11, color: "var(--ph-ink-2)", marginTop: 6 }}>QR Locked: Royal Cellar, GK-2</div>
                          <small style={{ color: "var(--ph-ink-3)" }}>Licence: L-6 / DL-EX-8841</small>
                        </div>
                      </div>

                      <div className="field">
                        <label>Amount (₹)</label>
                        <input 
                          type="number" 
                          value={payAmount} 
                          onChange={(e) => setPayAmount(Number(e.target.value))} 
                        />
                      </div>

                      <div className="field">
                        <label>Pay From</label>
                        <select value={payMethod} onChange={(e) => setPayMethod(e.target.value)}>
                          <option value="wallet">Wallet (Balance: ₹{walletBalance.toLocaleString("en-IN")})</option>
                          <option value="upi">UPI (aarav@okhdfc)</option>
                          <option value="bank">Bank (HDFC •••• 4521)</option>
                        </select>
                      </div>

                      <button onClick={handlePay} className="ph-btn">
                        Pay ₹{Number(payAmount || 0).toLocaleString("en-IN")} →
                      </button>

                      <p className="ph-sub" style={{ textAlign: "center", fontSize: 11, marginTop: 8 }}>
                        On success, the purchase auto-deducts from your monthly budget.
                      </p>
                    </div>
                  )}

                  {/* SCREEN 11: GROUP SPLIT */}
                  {activeScreenId === "split" && (
                    <div>
                      <div className="ph-head">
                        <div>
                          <div className="ph-eyebrow">Group Cost Sharing</div>
                          <div className="ph-title">Friday Night Crew</div>
                          <div className="ph-sub">4 members · Zero double-counting.</div>
                        </div>
                      </div>

                      <div className="gold-card" style={{ marginTop: 10 }}>
                        <div className="lbl">Last Bill · Royal Cellar</div>
                        <div className="big">₹3,600</div>
                        <div className="rowline">
                          <span>Split equally (4 ways)</span>
                          <b>₹900 / person</b>
                        </div>
                      </div>

                      <div className="ph-eyebrow" style={{ margin: "12px 0 6px" }}>Member Settlements</div>
                      {members.map((m) => (
                        <div key={m.id} className="txn" style={{ justifyContent: "space-between" }}>
                          <div>
                            <b>{m.name}</b>
                            <small>Share: ₹{m.share}</small>
                          </div>
                          <button
                            onClick={() => toggleMemberPaid(m.id)}
                            style={{
                              background: m.paid ? "rgba(127,176,105,0.2)" : "rgba(224,101,79,0.2)",
                              border: `1px solid ${m.paid ? "var(--green)" : "var(--red)"}`,
                              color: m.paid ? "var(--green)" : "var(--red)",
                              padding: "4px 10px",
                              borderRadius: 999,
                              fontSize: 11,
                              fontWeight: 700,
                              cursor: "pointer"
                            }}
                          >
                            {m.status}
                          </button>
                        </div>
                      ))}

                      <p className="ph-sub" style={{ textAlign: "center", fontSize: 11, marginTop: 10 }}>
                        Clicking 'Pending' marks as settled and applies a negative expense delta to your personal ledger.
                      </p>
                    </div>
                  )}

                  {/* SCREEN 12: TRANSACTION HISTORY */}
                  {activeScreenId === "history" && (
                    <div>
                      <div className="ph-head">
                        <div>
                          <div className="ph-eyebrow">Auditable Ledger</div>
                          <div className="ph-title">History</div>
                          <div className="ph-sub">Unique idempotency key on every row.</div>
                        </div>
                      </div>

                      <div className="txn">
                        <span className="ti"><BottleIcon size={16} /></span>
                        <div>
                          <b>Royal Cellar · GK-2</b>
                          <small>TXN-LB2026112801 · Wallet</small>
                        </div>
                        <span className="amt neg">−₹1,500</span>
                      </div>

                      <div className="txn">
                        <span className="ti"><SplitIcon size={16} /></span>
                        <div>
                          <b>Reimbursement · Kabir</b>
                          <small>TXN-REIMB-88219 · Negative delta</small>
                        </div>
                        <span className="amt pos">+₹900</span>
                      </div>

                      <div className="txn">
                        <span className="ti"><WalletIcon size={16} /></span>
                        <div>
                          <b>Top-up · UPI HDFC</b>
                          <small>Not an expense · Wallet balance +</small>
                        </div>
                        <span className="amt pos">+₹1,000</span>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 13: REPORTS */}
                  {activeScreenId === "reports" && (
                    <div>
                      <div className="ph-head">
                        <div>
                          <div className="ph-eyebrow">Visual Analytics</div>
                          <div className="ph-title">Spend Reports</div>
                          <div className="ph-sub">Track habits without spreadsheets.</div>
                        </div>
                      </div>

                      <div className="ph-card" style={{ marginTop: 10 }}>
                        <div className="ph-eyebrow">Category Distribution</div>
                        <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 6 }}>
                          <div>
                            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                              <span>Whisky &amp; Single Malt</span>
                              <b>46% (₹1,380)</b>
                            </div>
                            <div style={{ width: "100%", height: 6, background: "var(--ph-line)", borderRadius: 4, marginTop: 2 }}>
                              <div style={{ width: "46%", height: "100%", background: "var(--amber-2)", borderRadius: 4 }}></div>
                            </div>
                          </div>
                          <div>
                            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                              <span>Wine</span>
                              <b>22% (₹660)</b>
                            </div>
                            <div style={{ width: "100%", height: 6, background: "var(--ph-line)", borderRadius: 4, marginTop: 2 }}>
                              <div style={{ width: "22%", height: "100%", background: "var(--gold)", borderRadius: 4 }}></div>
                            </div>
                          </div>
                          <div>
                            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                              <span>Beer</span>
                              <b>18% (₹540)</b>
                            </div>
                            <div style={{ width: "100%", height: 6, background: "var(--ph-line)", borderRadius: 4, marginTop: 2 }}>
                              <div style={{ width: "18%", height: "100%", background: "#a9bedd", borderRadius: 4 }}></div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="ph-card" style={{ marginTop: 10 }}>
                        <div className="ph-eyebrow">Budget Health</div>
                        <div style={{ color: "var(--green)", fontWeight: 700, fontSize: 15, margin: "4px 0" }}>
                          ✓ On Track (40% of Annual Cap)
                        </div>
                        <p className="ph-sub">Discretionary alcohol spend is well within your safe threshold.</p>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 14: PLANS */}
                  {activeScreenId === "plans" && (
                    <div>
                      <div className="ph-head">
                        <div>
                          <div className="ph-eyebrow">Tiers &amp; Growth</div>
                          <div className="ph-title">Subscriptions</div>
                          <div className="ph-sub">Free, Premium ₹99 &amp; Pro ₹199.</div>
                        </div>
                      </div>

                      <div className="ph-card" style={{ border: "1px solid var(--amber-2)", marginTop: 10 }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <b>Premium Plan</b>
                          <b style={{ color: "var(--amber-2)" }}>₹99 / mo</b>
                        </div>
                        <p className="ph-sub" style={{ margin: "4px 0" }}>Unlimited group splits, 100% hard stop &amp; PDF exports.</p>
                        <span style={{ fontSize: 11, color: "var(--green)", fontWeight: 700 }}>Current Active Plan</span>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 15: PROFILE */}
                  {activeScreenId === "profile" && (
                    <div>
                      <div className="ph-head">
                        <div>
                          <div className="ph-eyebrow">Account &amp; Compliance</div>
                          <div className="ph-title">Profile Settings</div>
                          <div className="ph-sub">DPDP Act 2023 compliant data controls.</div>
                        </div>
                      </div>

                      <div className="ph-card" style={{ marginTop: 10 }}>
                        <b>Aarav Mehta</b>
                        <div className="ph-sub">+91 98110 24680 · New Delhi</div>
                        <div style={{ display: "inline-flex", gap: 6, alignItems: "center", color: "var(--green)", fontSize: 11, fontWeight: 700, marginTop: 6 }}>
                          <ShieldIcon size={14} /> Legal Drinking Age (25+) Verified
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Panel: Spec Breakdown */}
            <div className="spec-panel">
              <span className="spec-phase">{activeScreen.phase}</span>
              <h3>
                {activeScreen.n}. {activeScreen.name}
              </h3>
              <p>{activeScreen.desc}</p>

              <div style={{ borderTop: "1px solid var(--line)", paddingTop: 14 }}>
                <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--ink-3)", fontWeight: 700, marginBottom: 8 }}>
                  Designed UI Specifications
                </div>
                <ul className="spec-list">
                  {activeScreen.points.map((pt, i) => (
                    <li key={i}>
                      <CheckIcon size={15} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
