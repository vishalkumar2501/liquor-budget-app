import React from "react";
import { CheckIcon } from "./SvgIcons";

export function LedgerRules() {
  return (
    <section className="blk" id="ledger">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">Accounting &amp; Ledger Rules</span>
          <h2>Zero double-counting. Pure financial clarity.</h2>
          <p>
            When you buy for a group or top up your wallet, traditional budget apps distort your expenditure.
            Here is the exact before-and-after breakdown showing how our idempotent ledger protects your personal liquor limit.
          </p>
        </div>

        <div className="ledger-grid">
          <div className="table-card">
            <table>
              <thead>
                <tr>
                  <th>Particulars</th>
                  <th className="num">Before Purchase</th>
                  <th className="num">After Purchase</th>
                  <th className="num">Net Change</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hl">
                  <td>Wallet balance</td>
                  <td className="num">₹5,000</td>
                  <td className="num">₹3,500</td>
                  <td className="num delta" style={{ color: "var(--red)" }}>−₹1,500</td>
                </tr>
                <tr>
                  <td>Monthly budget limit</td>
                  <td className="num">₹5,000</td>
                  <td className="num">₹5,000</td>
                  <td className="num">—</td>
                </tr>
                <tr>
                  <td>Monthly expenditure</td>
                  <td className="num">₹1,500</td>
                  <td className="num">₹3,000</td>
                  <td className="num delta" style={{ color: "var(--amber-2)" }}>+₹1,500</td>
                </tr>
                <tr>
                  <td>Remaining monthly budget</td>
                  <td className="num">₹3,500</td>
                  <td className="num">₹2,000</td>
                  <td className="num delta" style={{ color: "var(--red)" }}>−₹1,500</td>
                </tr>
                <tr>
                  <td>Annual expenditure</td>
                  <td className="num">₹22,500</td>
                  <td className="num">₹24,000</td>
                  <td className="num delta" style={{ color: "var(--amber-2)" }}>+₹1,500</td>
                </tr>
                <tr>
                  <td>Remaining annual budget</td>
                  <td className="num">₹37,500</td>
                  <td className="num">₹36,000</td>
                  <td className="num delta" style={{ color: "var(--red)" }}>−₹1,500</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div>
            <h3 style={{ fontSize: 22, marginTop: 0, color: "var(--ink)" }}>Rules the UI makes visible</h3>
            <p style={{ fontSize: 14, color: "var(--ink-2)", marginBottom: 20 }}>
              Every edge case in our accounting engine has a strictly designed visual state so users never wonder where their money went.
            </p>

            <ul className="rules-list">
              <li>
                <CheckIcon size={18} />
                <span>
                  <b>Top-ups are NOT expenses</b> — Wallet loads are categorized as moving money, marked <em>"Not an Expense"</em> everywhere.
                </span>
              </li>
              <li>
                <CheckIcon size={18} />
                <span>
                  <b>Failed payments deduct nothing</b> — Recorded in history as <em>"Failed · No deduction"</em> with zero budget impact.
                </span>
              </li>
              <li>
                <CheckIcon size={18} />
                <span>
                  <b>Refunds reverse the expense</b> — Negative expense delta (<code>-amount</code>) credits the budget and wallet instantly.
                </span>
              </li>
              <li>
                <CheckIcon size={18} />
                <span>
                  <b>Splits adjust, never duplicate</b> — When friends pay their share, a <code>REIMBURSEMENT_RECEIVED</code> transaction reduces personal spend.
                </span>
              </li>
              <li>
                <CheckIcon size={18} />
                <span>
                  <b>One payment, one ID</b> — Every action carries an <code>idempotencyKey</code>, preventing double deductions during network retries.
                </span>
              </li>
              <li>
                <CheckIcon size={18} />
                <span>
                  <b>100% Hard-Stop Rule</b> — If enabled, purchases exceeding the monthly allowance are blocked upfront with HTTP 403.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
