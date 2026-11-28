import React from "react";

export function Header({ theme, onToggleTheme }) {
  return (
    <header className="topbar">
      <div className="wrap topbar-in">
        <a href="#top" className="brand" aria-label="Liquor Budget & Expense — User App UI Design">
          <span className="brand-mark">₹</span>
          <div>
            <b>Liquor Budget &amp; Expense</b>
            <small>USER APP · UI DESIGN</small>
          </div>
        </a>

        <nav className="topnav" aria-label="Sections">
          <a href="#screens">Screens</a>
          <a href="#ledger">User Flow</a>
          <a href="#modules">Modules</a>
          <a href="#plans">Plans</a>
          <a href="#system">Design System</a>
        </nav>

        <div className="topbar-right">
          {onToggleTheme && (
            <button 
              onClick={onToggleTheme} 
              className="theme-toggle" 
              aria-label="Toggle Dark/Light Mode"
              title="Toggle Dark/Light Theme"
              type="button"
            >
              {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
            </button>
          )}

          <span className="age-chip">25+ · AGE VERIFIED</span>
        </div>
      </div>
    </header>
  );
}
