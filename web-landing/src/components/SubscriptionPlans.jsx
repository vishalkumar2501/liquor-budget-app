import React, { useState } from "react";
import { CheckIcon, CrossIcon } from "./SvgIcons";

export function SubscriptionPlans() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section className="blk" id="plans">
      <div className="wrap">
        <div className="sec-head" style={{ textAlign: "center", marginInline: "auto" }}>
          <span className="kicker">Monetization &amp; Plans</span>
          <h2>Clear, honest pricing. No surprises.</h2>
          <p>
            Choose the plan that suits your drinking and budgeting routine.
            Reminders arrive 3 days before renewal — cancel anytime with zero lock-in.
          </p>
        </div>

        {/* Monthly vs Annual Toggle */}
        <div className="plans-toggle">
          <span style={{ fontWeight: !isAnnual ? 700 : 400, color: !isAnnual ? "var(--ink)" : "var(--ink-3)" }}>
            Monthly Billing
          </span>
          <div 
            className={`toggle-switch ${isAnnual ? "on" : ""}`}
            onClick={() => setIsAnnual(!isAnnual)}
            role="switch"
            aria-checked={isAnnual}
          ></div>
          <span style={{ fontWeight: isAnnual ? 700 : 400, color: isAnnual ? "var(--ink)" : "var(--ink-3)" }}>
            Annual Billing <span style={{ color: "var(--gold)", fontSize: 12, fontWeight: 700 }}>(Save ~16%)</span>
          </span>
        </div>

        {/* 3 Plan Cards */}
        <div className="plans-grid">
          {/* FREE PLAN */}
          <div className="plan-card">
            <div className="plan-name">Free</div>
            <p className="plan-desc">For casual trackers who want essential monthly spending awareness.</p>
            <div className="plan-price">
              ₹0<small> / forever</small>
            </div>
            <ul className="plan-features">
              <li><CheckIcon size={16} /> Budget management (monthly/annual)</li>
              <li><CheckIcon size={16} /> Price comparison &amp; store finder</li>
              <li><CheckIcon size={16} /> Closed wallet, bank &amp; UPI payments</li>
              <li><CheckIcon size={16} /> Automatic expense tracking</li>
              <li><CheckIcon size={16} /> Basic group cost sharing (1 split)</li>
              <li className="off"><CrossIcon size={15} /> Exportable PDF &amp; Excel reports</li>
              <li className="off"><CrossIcon size={15} /> Receipt scanning (OCR)</li>
            </ul>
            <a href="#screens" className="btn btn-ghost" style={{ justifyContent: "center" }}>
              Explore Free Tier
            </a>
          </div>

          {/* PREMIUM PLAN */}
          <div className="plan-card popular">
            <span className="popular-badge">Most Popular</span>
            <div className="plan-name">Premium</div>
            <p className="plan-desc">For regular socializers who want complete ledger protection &amp; exports.</p>
            <div className="plan-price">
              {isAnnual ? "₹999" : "₹99"}
              <small>{isAnnual ? " / year" : " / month"}</small>
            </div>
            <ul className="plan-features">
              <li><CheckIcon size={16} /> Everything in Free</li>
              <li><CheckIcon size={16} /> <b>100% Hard-Stop</b> checkout protection</li>
              <li><CheckIcon size={16} /> Unlimited group bill splits</li>
              <li><CheckIcon size={16} /> Detailed monthly &amp; annual trend reports</li>
              <li><CheckIcon size={16} /> Exportable PDF &amp; Excel tax summaries</li>
              <li><CheckIcon size={16} /> Custom 80% budget alert thresholds</li>
              <li className="off"><CrossIcon size={15} /> Multi-user shared household cap</li>
            </ul>
            <a href="#screens" className="btn btn-gold" style={{ justifyContent: "center" }}>
              Get Premium Access
            </a>
          </div>

          {/* PRO PLAN */}
          <div className="plan-card">
            <div className="plan-name">Pro</div>
            <p className="plan-desc">Deep insights for collectors, group organizers &amp; heavy planners.</p>
            <div className="plan-price">
              {isAnnual ? "₹1,999" : "₹199"}
              <small>{isAnnual ? " / year" : " / month"}</small>
            </div>
            <ul className="plan-features">
              <li><CheckIcon size={16} /> Everything in Premium</li>
              <li><CheckIcon size={16} /> Multi-user family/roommate budgeting</li>
              <li><CheckIcon size={16} /> Advanced category analytics &amp; forecasts</li>
              <li><CheckIcon size={16} /> State-wise price trend &amp; tax change alerts</li>
              <li><CheckIcon size={16} /> Priority 24/7 support ticketing</li>
            </ul>
            <a href="#screens" className="btn btn-ghost" style={{ justifyContent: "center" }}>
              Explore Pro Tier
            </a>
          </div>
        </div>

        {/* Feature Comparison Matrix Table */}
        <div className="table-card">
          <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--line)" }}>
            <h3 style={{ margin: "0 0 6px", fontSize: 20 }}>Complete Plan Comparison Matrix</h3>
            <p style={{ margin: 0, fontSize: 13, color: "var(--ink-2)" }}>
              As specified in the Product Requirements Document (PRD_AND_PLAN.md).
            </p>
          </div>
          <table>
            <thead>
              <tr>
                <th>Feature Capability</th>
                <th style={{ textAlign: "center" }}>Free</th>
                <th style={{ textAlign: "center" }}>Premium</th>
                <th style={{ textAlign: "center" }}>Pro</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Monthly Subscription</td>
                <td style={{ textAlign: "center" }}>₹0</td>
                <td style={{ textAlign: "center" }}>₹99</td>
                <td style={{ textAlign: "center" }}>₹199</td>
              </tr>
              <tr>
                <td>Annual Subscription</td>
                <td style={{ textAlign: "center" }}>₹0</td>
                <td style={{ textAlign: "center" }}>₹999</td>
                <td style={{ textAlign: "center" }}>₹1,999</td>
              </tr>
              <tr>
                <td>Budget Controls (Limits &amp; Sliders)</td>
                <td style={{ textAlign: "center", color: "var(--green)", fontWeight: 700 }}>Yes</td>
                <td style={{ textAlign: "center", color: "var(--green)", fontWeight: 700 }}>Yes</td>
                <td style={{ textAlign: "center", color: "var(--green)", fontWeight: 700 }}>Yes</td>
              </tr>
              <tr>
                <td>100% Hard-Stop Rule Protection</td>
                <td style={{ textAlign: "center", color: "var(--ink-3)" }}>Standard</td>
                <td style={{ textAlign: "center", color: "var(--green)", fontWeight: 700 }}>Customizable</td>
                <td style={{ textAlign: "center", color: "var(--green)", fontWeight: 700 }}>Customizable</td>
              </tr>
              <tr>
                <td>Price Comparison &amp; Store Finder</td>
                <td style={{ textAlign: "center", color: "var(--green)", fontWeight: 700 }}>Yes</td>
                <td style={{ textAlign: "center", color: "var(--green)", fontWeight: 700 }}>Yes</td>
                <td style={{ textAlign: "center", color: "var(--green)", fontWeight: 700 }}>Yes</td>
              </tr>
              <tr>
                <td>Group Cost Sharing</td>
                <td style={{ textAlign: "center" }}>1 Active Split</td>
                <td style={{ textAlign: "center", color: "var(--green)", fontWeight: 700 }}>Unlimited</td>
                <td style={{ textAlign: "center", color: "var(--green)", fontWeight: 700 }}>Unlimited</td>
              </tr>
              <tr>
                <td>PDF &amp; Excel Reports Export</td>
                <td style={{ textAlign: "center", color: "var(--ink-3)" }}>No</td>
                <td style={{ textAlign: "center", color: "var(--green)", fontWeight: 700 }}>Yes</td>
                <td style={{ textAlign: "center", color: "var(--green)", fontWeight: 700 }}>Yes</td>
              </tr>
              <tr>
                <td>Multi-User Shared Budgeting</td>
                <td style={{ textAlign: "center", color: "var(--ink-3)" }}>No</td>
                <td style={{ textAlign: "center", color: "var(--ink-3)" }}>No</td>
                <td style={{ textAlign: "center", color: "var(--green)", fontWeight: 700 }}>Yes</td>
              </tr>
              <tr>
                <td>Customer Support Response</td>
                <td style={{ textAlign: "center" }}>Standard</td>
                <td style={{ textAlign: "center" }}>Fast</td>
                <td style={{ textAlign: "center", color: "var(--green)", fontWeight: 700 }}>Priority 24/7</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
