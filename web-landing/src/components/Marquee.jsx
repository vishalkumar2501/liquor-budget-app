import React from "react";
import { ShieldIcon } from "./SvgIcons";

export function Marquee() {
  const items = [
    "State Excise Compliant",
    "Delhi 25+ · Maharashtra 25+ · Goa 18+",
    "Dry States Prohibited (Gujarat, Bihar, Nagaland, Mizoram)",
    "Idempotent Transaction Ledger",
    "Zero Double-Counting Group Splits",
    "Tokenized Bank & UPI Linking",
    "Zero Raw PIN Storage",
    "80% Budget Alert & 100% Hard Stop",
    "Closed-Loop Digital Wallet"
  ];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.concat(items).map((text, idx) => (
          <span key={idx} className="marquee-item">
            <ShieldIcon size={13} />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
