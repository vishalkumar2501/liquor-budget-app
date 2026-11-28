import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { StepStrip } from "./components/StepStrip";
import { InteractiveSimulator } from "./components/InteractiveSimulator";
import { CostCalculatorPreview } from "./components/CostCalculatorPreview";
import { LiveDirectoryPreview } from "./components/LiveDirectoryPreview";
import { LedgerRules } from "./components/LedgerRules";
import { ModulesGrid } from "./components/ModulesGrid";
import { SubscriptionPlans } from "./components/SubscriptionPlans";
import { DesignSystemShowcase } from "./components/DesignSystemShowcase";
import { Footer } from "./components/Footer";

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [toast, setToast] = useState({ show: false, message: "" });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast({ show: false, message: "" });
    }, 3200);
  };

  return (
    <div className="app-container">
      {/* Toast Notification Banner */}
      <div className={`toast-banner ${toast.show ? "show" : ""}`} role="status">
        <span className="toast-dot"></span>
        <span className="toast-text">{toast.message}</span>
      </div>

      {/* Navigation Topbar */}
      <Header theme={theme} onToggleTheme={toggleTheme} />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section matching target reference screenshot image_3d3dc3.jpg */}
        <Hero />

        {/* 2. Step Strip directly below Hero */}
        <StepStrip />

        {/* 3. Interactive 15-Screen Living Prototype */}
        <InteractiveSimulator onShowToast={showToast} />

        {/* 4. Live Cost Calculator connected to API with offline fallback */}
        <CostCalculatorPreview onShowToast={showToast} />

        {/* 5. Live Product & Shop Directory Viewer */}
        <LiveDirectoryPreview />

        {/* 6. Ledger Accounting Rules & Before/After Table */}
        <LedgerRules />

        {/* 7. Modules Grid */}
        <ModulesGrid />

        {/* 8. Subscription Plans & Feature Matrix */}
        <SubscriptionPlans />

        {/* 9. Design System Foundations */}
        <DesignSystemShowcase />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
