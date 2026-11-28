import React from "react";
import { ShieldIcon } from "./SvgIcons";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <h4>About this Platform</h4>
            <p>
              A financial budgeting and retailer discovery platform — not an alcohol delivery service or seller.
              The application never stocks or ships liquor; it assists adult consumers in tracking expenses, comparing 
              excise-verified prices, locating licensed Indian retailers and enforcing personal spending limits.
            </p>
            <span className="responsible-badge">
              <ShieldIcon size={14} /> Drink Responsibly · Strictly 25+ / State Legal Age
            </span>
          </div>

          <div>
            <h4>Compliance Built In</h4>
            <ul>
              <li>Legal-age verification against Indian state laws</li>
              <li>Dry states (Gujarat, Bihar, Nagaland, Mizoram) blocked</li>
              <li>Only government-licensed retailers listed (L-6 / DL-EX)</li>
              <li>Zero raw PIN, CVV or full bank account storage</li>
              <li>Auditable transaction ledger with idempotency keys</li>
              <li>Digital Personal Data Protection (DPDP) Act 2023 compliant</li>
            </ul>
          </div>

          <div>
            <h4>Technology &amp; Monorepo Stack</h4>
            <ul>
              <li><b>Web Landing:</b> React.js + Vite (Dark &amp; Gold UI)</li>
              <li><b>Backend:</b> Node.js + Express + MongoDB Atlas</li>
              <li><b>Mobile App:</b> Flutter (Dart) for Android &amp; iOS</li>
              <li><b>Security:</b> JWT stateless tokens + Helmet.js</li>
              <li><b>Repository:</b> Monorepo (backend, web-landing, mobile-app)</li>
            </ul>
          </div>
        </div>

        <div className="foot-base">
          <span>
            © 2026 Hansraj Ventures · Liquor Budget &amp; Expense Management Application. Admin panel intentionally out of scope.
          </span>
          <span className="mono">
            Vite + React.js Production Build
          </span>
        </div>
      </div>
    </footer>
  );
}
