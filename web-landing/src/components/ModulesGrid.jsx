import React from "react";
import { MODULES } from "../data/modulesData";
import { 
  UserIcon, 
  SettingsIcon, 
  BottleIcon, 
  SearchIcon, 
  CalculatorIcon, 
  MapIcon, 
  WalletIcon, 
  BankIcon, 
  ScanIcon, 
  BoltIcon, 
  SplitIcon, 
  ClockIcon, 
  ReportsIcon, 
  CrownIcon 
} from "./SvgIcons";

export function ModulesGrid() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case "UserIcon": return <UserIcon size={22} />;
      case "SlidersIcon": return <SettingsIcon size={22} />;
      case "BottleIcon": return <BottleIcon size={22} />;
      case "SearchIcon": return <SearchIcon size={22} />;
      case "CalculatorIcon": return <CalculatorIcon size={22} />;
      case "MapIcon": return <MapIcon size={22} />;
      case "WalletIcon": return <WalletIcon size={22} />;
      case "BankIcon": return <BankIcon size={22} />;
      case "ScanIcon": return <ScanIcon size={22} />;
      case "BoltIcon": return <BoltIcon size={22} />;
      case "SplitIcon": return <SplitIcon size={22} />;
      case "ClockIcon": return <ClockIcon size={22} />;
      case "ReportsIcon": return <ReportsIcon size={22} />;
      case "CrownIcon": return <CrownIcon size={22} />;
      default: return <BottleIcon size={22} />;
    }
  };

  return (
    <section className="blk" id="modules">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">Core System Modules</span>
          <h2>Fourteen specialized user-side modules</h2>
          <p>
            From onboarding with Indian state legal drinking age gates to closed-loop digital wallet checkouts 
            and automatic group cost-sharing adjustments.
          </p>
        </div>

        <div className="modules-grid">
          {MODULES.map((mod) => (
            <div key={mod.id} className="module-card">
              <div className="module-icon">
                {getIcon(mod.icon)}
              </div>
              <div>
                <span style={{ fontSize: 11, fontFamily: "IBM Plex Mono, monospace", color: "var(--gold)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  {mod.phase}
                </span>
                <h4>{mod.name}</h4>
              </div>
              <p>{mod.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
