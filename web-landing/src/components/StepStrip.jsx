import React from "react";

export function StepStrip() {
  const steps = [
    "Set Budget",
    "Compare Prices",
    "Calculate Cost",
    "Find Shops",
    "Connect Bank",
    "Make Payment",
    "Auto Deduction",
    "Share Cost",
    "Manage Expenses"
  ];

  return (
    <div className="step-strip" aria-label="Core workflow sequence">
      <div className="step-strip-track">
        {steps.concat(steps).map((step, idx) => (
          <span key={idx} className="step-strip-item">
            <span className="step-text">{step}</span>
            <span className="step-diamond">♦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
