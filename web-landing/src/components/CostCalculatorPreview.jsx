import React, { useState, useEffect } from "react";
import { getProducts, calculateCost } from "../services/api";
import { CalculatorIcon, ShieldIcon } from "./SvgIcons";

export function CostCalculatorPreview({ onShowToast }) {
  const [products, setProducts] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [quantity, setQuantity] = useState(2);
  const [state, setState] = useState("Delhi");
  const [packagingFee, setPackagingFee] = useState(20);
  const [calculation, setCalculation] = useState(null);
  const [isLiveApi, setIsLiveApi] = useState(false);
  const [loading, setLoading] = useState(false);

  // Remaining monthly budget sample from specs (₹2,000)
  const remainingMonthlyBudget = 2000;

  useEffect(() => {
    async function loadProducts() {
      const { data, isLive } = await getProducts();
      setProducts(data);
      if (data.length > 0) {
        setSelectedProductId(data[0]._id);
      }
      setIsLiveApi(isLive);
    }
    loadProducts();
  }, []);

  useEffect(() => {
    if (!selectedProductId) return;

    async function runCalc() {
      setLoading(true);
      const res = await calculateCost({
        productId: selectedProductId,
        quantity,
        state,
        packagingFee
      });
      setCalculation(res.calculation);
      setIsLiveApi(res.isLive);
      setLoading(false);
    }

    runCalc();
  }, [selectedProductId, quantity, state, packagingFee]);

  const selectedProduct = products.find((p) => p._id === selectedProductId);
  const isBudgetWarning = calculation && calculation.totalCost > remainingMonthlyBudget;

  return (
    <section className="blk" id="calculator">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">Excise Cost Calculator</span>
          <h2>Live purchase &amp; state tax calculation</h2>
          <p>
            Experience how the liquor cost calculator accurately computes unit price × quantity + 
            variable state excise duty + packaging fees, checking against your remaining monthly budget.
          </p>
        </div>

        <div className="calc-preview-grid">
          {/* Controls Box */}
          <div className="preview-box">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h3 style={{ margin: 0 }}>Configure Bottle &amp; Location</h3>
              <span style={{ fontSize: 11, fontFamily: "IBM Plex Mono, monospace", color: isLiveApi ? "var(--green)" : "var(--gold)", border: `1px solid ${isLiveApi ? "var(--green)" : "var(--gold)"}`, borderRadius: 999, padding: "2px 8px" }}>
                {isLiveApi ? "● Live Backend API" : "○ Fallback Engine"}
              </span>
            </div>

            <div className="field">
              <label>Select Bottle / Brand</label>
              <select 
                value={selectedProductId} 
                onChange={(e) => setSelectedProductId(e.target.value)}
              >
                {products.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.name} ({p.bottleSizeMl}ml · {p.category}) — Base MRP ₹{p.baseMrp}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div className="field">
                <label>Purchasing State</label>
                <select value={state} onChange={(e) => setState(e.target.value)}>
                  <option value="Delhi">Delhi (Age 25+)</option>
                  <option value="Maharashtra">Maharashtra (Age 25+)</option>
                  <option value="Karnataka">Karnataka (Age 21+)</option>
                  <option value="Haryana">Haryana (Age 21+)</option>
                  <option value="Goa">Goa (Age 18+)</option>
                </select>
              </div>

              <div className="field">
                <label>Packaging Fee (₹)</label>
                <input 
                  type="number" 
                  value={packagingFee} 
                  min="0"
                  onChange={(e) => setPackagingFee(Number(e.target.value))} 
                />
              </div>
            </div>

            <div className="field">
              <label>Quantity (Bottles / Packs)</label>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <button 
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="btn btn-ghost"
                  style={{ minHeight: 40, width: 44, padding: 0, justifyContent: "center", fontSize: 20 }}
                >
                  −
                </button>
                <span className="mono" style={{ fontSize: 20, minWidth: 36, textAlign: "center", color: "var(--ink)" }}>
                  {quantity}
                </span>
                <button 
                  onClick={() => setQuantity((q) => q + 1)}
                  className="btn btn-ghost"
                  style={{ minHeight: 40, width: 44, padding: 0, justifyContent: "center", fontSize: 20 }}
                >
                  +
                </button>
                <span style={{ fontSize: 13, color: "var(--ink-2)", marginLeft: 6 }}>
                  bottles selected
                </span>
              </div>
            </div>

            <div className="alert-banner amber" style={{ marginTop: 16 }}>
              <ShieldIcon size={18} />
              <span>
                <b>State Excise Compliance:</b> Prices reflect local state excise laws and legal drinking age thresholds.
              </span>
            </div>
          </div>

          {/* Breakdown Result Box */}
          <div className="preview-box" style={{ background: "var(--surface-2)" }}>
            <h3 style={{ margin: "0 0 16px" }}>Itemized Cost Breakdown</h3>

            {calculation ? (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
                  <span style={{ color: "var(--ink-2)" }}>Product</span>
                  <b>{(calculation.productName || calculation.product?.name)} ({(calculation.bottleSizeMl || calculation.product?.bottleSizeMl)}ml)</b>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
                  <span style={{ color: "var(--ink-2)" }}>Effective Unit Price ({calculation.state})</span>
                  <b className="mono">₹{calculation.unitPrice.toLocaleString("en-IN")}</b>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
                  <span style={{ color: "var(--ink-2)" }}>Subtotal ({calculation.quantity} × unit price)</span>
                  <b className="mono">₹{calculation.subtotal.toLocaleString("en-IN")}</b>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
                  <span style={{ color: "var(--ink-2)" }}>State Excise Duty ({calculation.taxPercentage}%)</span>
                  <b className="mono">₹{calculation.taxAmount.toLocaleString("en-IN")}</b>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
                  <span style={{ color: "var(--ink-2)" }}>Packaging &amp; Handling</span>
                  <b className="mono">₹{calculation.packagingFee}</b>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 0", fontSize: 20 }}>
                  <b>Total Payable</b>
                  <b className="mono" style={{ color: "var(--amber-2)" }}>
                    ₹{calculation.totalCost.toLocaleString("en-IN")}
                  </b>
                </div>

                {isBudgetWarning ? (
                  <div className="alert-banner" style={{ marginTop: 12 }}>
                    <ShieldIcon size={18} />
                    <span>
                      <b>Budget Limit Warning:</b> This purchase of ₹{calculation.totalCost.toLocaleString("en-IN")} exceeds your remaining monthly allowance of ₹{remainingMonthlyBudget.toLocaleString("en-IN")}. If 100% hard stop is enabled, payment will be blocked.
                    </span>
                  </div>
                ) : (
                  <div className="alert-banner" style={{ background: "rgba(127,176,105,0.12)", borderColor: "rgba(127,176,105,0.4)", color: "var(--green)", marginTop: 12 }}>
                    <ShieldIcon size={18} />
                    <span>
                      <b>Safe Purchase:</b> Within your remaining monthly budget of ₹{remainingMonthlyBudget.toLocaleString("en-IN")}.
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div>Calculating...</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
