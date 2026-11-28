import React from "react";
import heroBottleImg from "../assets/images/hero-bottle.png";
import { WalletIcon, BoltIcon } from "./SvgIcons";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow"></div>
      <div className="wrap">
        <div className="hero-grid">
          {/* Left Column */}
          <div className="hero-copy">
            <span className="kicker">— UI / UX DESIGN · USER APPLICATION ONLY</span>
            <h1 className="hero-headline">
              Every pour,<br />
              planned.<br />
              Every rupee,<br />
              <span className="gold-text">accounted.</span>
            </h1>
            <p className="lede">
              A premium dark-and-gold interface for India's liquor budget &amp; expense app — set monthly and annual limits, 
              compare verified prices, find licensed shops nearby, pay by wallet, UPI or bank, and watch every expense 
              deduct itself automatically.
            </p>

            <div className="cta-row">
              <a href="#screens" className="btn btn-gold">
                Explore the 15 screens →
              </a>
              <a href="#plans" className="btn btn-ghost">
                View subscription plans
              </a>
            </div>

            {/* Single-row 4-stat strip */}
            <div className="hero-meta">
              <div className="meta-col">
                <b>15</b>
                <span>USER SCREENS</span>
              </div>
              <div className="meta-col">
                <b>15</b>
                <span>CORE MODULES</span>
              </div>
              <div className="meta-col">
                <b>₹60,000</b>
                <span>ANNUAL BUDGET VIEW</span>
              </div>
              <div className="meta-col">
                <b>3</b>
                <span>PLAN TIERS</span>
              </div>
            </div>
          </div>

          {/* Right Column: Liquor Bottle Showcase */}
          <div className="hero-visual">
            <div className="hero-img-card">
              <img 
                src={heroBottleImg} 
                alt="Premium whisky bottle under a dramatic golden spotlight on a dark background" 
                className="hero-bottle-img"
                loading="eager"
              />
            </div>

            {/* Top-Left Floating Badge: WALLET BALANCE */}
            <div className="float-chip fc-wallet">
              <div className="fc-icon">
                <WalletIcon size={17} />
              </div>
              <div className="fc-text">
                <small>WALLET BALANCE</small>
                <b>₹3,500</b>
              </div>
            </div>

            {/* Bottom-Right Floating Badge: MONTHLY BUDGET USED */}
            <div className="float-chip fc-budget">
              <svg className="ring-mini" width="40" height="40" viewBox="0 0 40 40">
                <circle className="track" cx="20" cy="20" r="15" fill="none" strokeWidth="4" />
                <circle 
                  className="prog" 
                  cx="20" 
                  cy="20" 
                  r="15" 
                  fill="none" 
                  strokeWidth="4" 
                  strokeDasharray="94.2" 
                  strokeDashoffset="37.7" 
                />
              </svg>
              <div className="fc-text">
                <small>MONTHLY BUDGET USED</small>
                <b>60% · ₹3,000 of ₹5,000</b>
              </div>
            </div>

            {/* Bottom-Left Floating Badge: AUTO DEDUCTION */}
            <div className="float-chip fc-auto">
              <div className="fc-icon">
                <BoltIcon size={17} />
              </div>
              <div className="fc-text">
                <small>AUTO DEDUCTION</small>
                <b>Payment → budget updated</b>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
