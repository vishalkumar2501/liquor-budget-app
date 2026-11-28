import React from "react";
import { BoltIcon, ScanIcon, ClockIcon, ShieldIcon } from "./SvgIcons";

export function DesignSystemShowcase() {
  return (
    <section className="blk" id="system">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">Figma Design System</span>
          <h2>The "Cellar &amp; Amber Gold" design foundations</h2>
          <p>
            Recreated with 100% fidelity from the Figma tokens, typography scales,
            and signature components.
          </p>
        </div>

        <div className="ds-grid">
          {/* Colors Card */}
          <div className="ds-card">
            <h3>Color Tokens — Cellar &amp; Gold</h3>
            <p>Deep cellar tones keep the eye on numbers; amber gold signals actions and verified highlights.</p>
            <div className="swatches">
              <div className="sw" style={{ background: "#0F0A06", color: "#F5EAD2", border: "1px solid #372B16" }}>
                <b>Cellar 900</b>
                <span>#0F0A06 · Background</span>
              </div>
              <div className="sw" style={{ background: "#1E140A", color: "#F5EAD2", border: "1px solid #372B16" }}>
                <b>Cellar 800</b>
                <span>#1E140A · Card Surface</span>
              </div>
              <div className="sw" style={{ background: "#E8A33D", color: "#14100A" }}>
                <b>Amber 500</b>
                <span>#E8A33D · Primary</span>
              </div>
              <div className="sw" style={{ background: "#F2C063", color: "#14100A" }}>
                <b>Gold 300</b>
                <span>#F2C063 · Accent</span>
              </div>
              <div className="sw" style={{ background: "#F5EAD2", color: "#14100A" }}>
                <b>Cream 50</b>
                <span>#F5EAD2 · Text Ink</span>
              </div>
              <div className="sw" style={{ background: "#7FB069", color: "#14100A" }}>
                <b>Settled Green</b>
                <span>#7FB069 · Success</span>
              </div>
            </div>
          </div>

          {/* Typography Card */}
          <div className="ds-card">
            <h3>Typography Hierarchy</h3>
            <p>Marcellus for editorial money moments; Manrope for clean UI reading; IBM Plex Mono for auditable data.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <small style={{ color: "var(--ink-3)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  Display · Marcellus · 38–68px
                </small>
                <div style={{ fontFamily: "Marcellus, serif", fontSize: 26, color: "var(--ink)" }}>
                  Every pour, planned.
                </div>
              </div>
              <div>
                <small style={{ color: "var(--ink-3)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  Amounts · Marcellus · 28px
                </small>
                <div style={{ fontFamily: "Marcellus, serif", fontSize: 22, color: "var(--amber-2)" }}>
                  ₹3,500 Available
                </div>
              </div>
              <div>
                <small style={{ color: "var(--ink-3)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  Auditable Data · IBM Plex Mono · 13px
                </small>
                <div className="mono" style={{ fontSize: 13, color: "var(--ink-2)" }}>
                  TXN-LB2026112801 · −₹1,500 (SUCCESS)
                </div>
              </div>
              <div>
                <small style={{ color: "var(--ink-3)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  Body · Manrope · 14–17px
                </small>
                <div style={{ fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.5 }}>
                  Payments confirm first, then deduct — never the other way round.
                </div>
              </div>
            </div>
          </div>

          {/* Motion Principles */}
          <div className="ds-card">
            <h3>Motion &amp; Interaction Principles</h3>
            <p>Animation informs financial action rather than simply decorating.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ color: "var(--gold)" }}><BoltIcon size={18} /></span>
                <div>
                  <b style={{ fontSize: 13, color: "var(--ink)" }}>Budget Ring Sweep</b>
                  <p style={{ fontSize: 12, color: "var(--ink-2)", margin: "2px 0 0" }}>
                    Balances count to new values while the budget ring animates to show utilization.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ color: "var(--gold)" }}><ScanIcon size={18} /></span>
                <div>
                  <b style={{ fontSize: 13, color: "var(--ink)" }}>QR Target Sweep</b>
                  <p style={{ fontSize: 12, color: "var(--ink-2)", margin: "2px 0 0" }}>
                    A gold scan line sweeps the frame, locking onto verified retailer licences.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ color: "var(--gold)" }}><ClockIcon size={18} /></span>
                <div>
                  <b style={{ fontSize: 13, color: "var(--ink)" }}>Zero-Jitter Spatial Transitions</b>
                  <p style={{ fontSize: 12, color: "var(--ink-2)", margin: "2px 0 0" }}>
                    Screens slide horizontally along the navigation rail, preserving spatial orientation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
