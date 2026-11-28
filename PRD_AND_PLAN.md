# Product Requirements Document (PRD) & Execution Plan
## Liquor Budget & Expense Management Application (India — User-Side)

---

## 1. Project Overview & Scope

### 1.1 Objective
Build a structured, compliance-aware **Liquor Budget & Expense Management Application** for Indian users under **Hansraj Ventures**. The system helps users track liquor spending, compare prices across licensed retailers, enforce personal monthly/annual budgets, split group bills cleanly, and keep an auditable, idempotent transaction ledger.

### 1.2 In-Scope (User-Side Only)
* Mobile OTP authentication (`send-otp`, `verify-otp`) and profile management.
* State-wise legal drinking age validation and dry-state restrictions across India.
* Liquor product & price directory, licensed retailer directory, and cost calculator (unit price, quantity, tax, packaging).
* Personal budget controls (monthly/annual limits, min/max bottle price range, 80% warning alert, 100% hard-stop enforcement).
* Idempotent payment & ledger engine supporting Wallet top-ups, Wallet purchases, UPI/Bank purchases, refunds, and group reimbursements.
* Group expense splitting (`EQUAL` and `CUSTOM`) with automatic reimbursement adjustments.
* Spend reports (daily, weekly, monthly, annual), subscription plans (`FREE`, `PREMIUM`, `PRO`), notifications, and support tickets.

### 1.3 Out-of-Scope
* **No Admin Panel** or back-office moderation dashboard in this release.
* Real-money payment gateway live settlement / real SMS OTP gateway integration (use deterministic/simulated flows in development).

---

## 2. Tech Stack & Repository Architecture

### 2.1 Technology Stack
* **Backend:** Node.js, Express.js, Mongoose, JWT (`jsonwebtoken`), Helmet, CORS, Morgan, UUID, Nodemon.
* **Database:** MongoDB Atlas (`liquor_budget_db`).
* **Web Landing Page:** React.js (Vite), matching the dark-and-gold UI design system (`#120B06` background, `#1E140A` card surface, `#D9A441` amber gold accent, `Inter` typography).
* **Mobile App:** Flutter (Dart), targeting the user-side screens and workflows.

### 2.2 Monorepo Structure (`liquor-budget-app/`)
* `backend/` — Express REST API, MongoDB models, state rules, seed script, `.env` / `.env.example`.
* `web-landing/` — React.js landing page and interactive preview/calculator.
* `mobile-app/` — Flutter application consuming the backend APIs.
* `design-assets/` — Reference design tokens, HTML dark-mode screens, SVG icons, and screen specs.

---

## 3. Core Business Rules & Compliance Logic

### 3.1 State-Wise Legal Age & Dry-State Rules
* Dry states where sale/consumption is blocked (`Gujarat`, `Bihar`, `Nagaland`, `Mizoram`) must be rejected during age/profile verification.
* Legal age thresholds must be enforced accurately by Indian state (e.g., `25` for Delhi, Maharashtra, Punjab, Chandigarh; `21` for Haryana, UP, Karnataka, Telangana, West Bengal, Tamil Nadu; `18` for Goa, Rajasthan).
* Age is computed accurately from `dob` against the current date before marking `isAgeVerified = true`.

### 3.2 Budget Alerts & Hard-Stop Rule
* Default budget settings on new user creation:
  * `minBottlePrice`: `500`, `maxBottlePrice`: `5000`
  * `monthlyLimit`: `5000`, `annualLimit`: `60000`
  * `alertAt80`: `true`, `hardStopAt100`: `false`
* When `hardStopAt100` is `true` and `(currentMonthlyExpenditure + transactionAmount) > monthlyLimit`, block the purchase (`403 Forbidden`).
* When expenditure crosses `80%` of `monthlyLimit` and `alertAt80` is `true`, generate a budget warning notification.

### 3.3 Idempotent Ledger & Accounting Rules (Strict Double-Entry / No Double Counting)
Every financial action must check `idempotencyKey` (`transactionId`) so duplicate retries never double-charge or double-credit:
* **`WALLET_TOPUP`:** Increases `walletBalance` by `amount`; sets `affectsBudgetExpense = false` and `expenseDelta = 0` (topping up a wallet is moving money, not spending liquor budget).
* **`LIQUOR_PURCHASE` (`status = SUCCESS`):**
  * If `paymentMethod === 'WALLET'`: Deduct `amount` from `walletBalance` (fail if insufficient balance) and set `affectsBudgetExpense = true`, `expenseDelta = +amount`.
  * If `paymentMethod` is `'UPI'`, `'BANK'`, or `'CASH_MANUAL'`: Do **not** deduct `walletBalance`; set `affectsBudgetExpense = true`, `expenseDelta = +amount`.
  * If `simulatedStatus !== 'SUCCESS'` (`FAILED` / `PENDING`): Record transaction with `affectsBudgetExpense = false` and `expenseDelta = 0`.
* **`REFUND`:** Reverses an original confirmed purchase with `affectsBudgetExpense = true`, `expenseDelta = -amount`, and refunds `walletBalance` if the original payment used `WALLET`.
* **`REIMBURSEMENT_RECEIVED`:** When a group split member is marked `PAID`, record reimbursement with `affectsBudgetExpense = true`, `expenseDelta = -shareAmount` so personal net liquor expense adjusts cleanly without double counting.

---

## 4. Data Models & API Contract

### 4.1 MongoDB Collections
* `User`: `phone` (unique), `name`, `email`, `dob`, `state`, `city`, `isAgeVerified`, `isProfileComplete`, `budget`, `walletBalance`, `linkedAccount` (masked identifier only—never store raw PIN/full account number), `subscription`.
* `LiquorProduct`: `name`, `brand`, `category`, `bottleSizeMl`, `abvPercentage`, `baseMrp`, `statePrices[]`, `shopPrices[]`.
* `Shop`: `name`, `licenseNumber` (unique), `address`, `city`, `state`, `distanceKm`, `rating`, `openHours`, `isAuthorizedForWalletPay`, `coordinates`.
* `Transaction`: `transactionId` (unique), `userId`, `type`, `paymentMethod`, `status`, `amount`, `affectsBudgetExpense`, `expenseDelta`, `shopId`, `shopName`, `itemsSummary`, `referenceTransactionId`.
* `GroupSplit`: `createdBy`, `title`, `totalAmount`, `splitType` (`EQUAL` | `CUSTOM`), `linkedTransactionId`, `members[]` (`name`, `phone`, `shareAmount`, `status`, `paidAt`).
* `Notification` & `SupportTicket`.

### 4.2 API Route Groups
* `/api/auth`: `POST /send-otp`, `POST /verify-otp`, `PUT /profile-age-verify`, `GET /me`
* `/api/budget`: `GET /dashboard`, `PUT /settings`, `PUT /link-account`
* `/api/directory`: `GET /products`, `GET /shops`, `POST /calculate-cost`
* `/api/payments`: `POST /wallet/topup`, `POST /pay`, `POST /refund`, `GET /transactions`
* `/api/splits`: `POST /`, `GET /`, `PATCH /:splitId/members/:memberId/mark-paid`
* `/api/reports`: `GET /summary`, `POST /subscriptions/upgrade`, `GET /notifications`, `POST /support`, `GET /support`

---

## 5. Phased Execution Plan & AI Agent Rules

### 5.1 Rules for AI Coding Agent (Antigravity)
1. **Stay strictly within the active phase folder** (`backend/`, `web-landing/`, or `mobile-app/`); never modify unrelated folders unless explicitly instructed.
2. **Follow exact schemas, route paths, and ledger rules** defined in this PRD—do not invent alternative field names or shortcut accounting logic.
3. **Read environment variables (`process.env.*`)** rather than hardcoding secrets or test constants.
4. **Keep code modular** (routes, controllers, models, config, middleware, components/screens) and verify builds/servers after changes.

### 5.2 Execution Phases
* **Phase 1 — Backend & Database (Completed):** Monorepo structure, Express + Mongoose backend, state rules, ledger & split controllers, seed script (`4` shops, `7` products), MongoDB Atlas connection on `PORT 5000`.
* **Phase 2 — React.js Landing Page (`web-landing/`):** Dark-and-gold UI matching `design-assets`, screen showcase, user flow & ledger rules breakdown, subscription plans (`FREE` ₹0, `PREMIUM` ₹99/₹999, `PRO` ₹199/₹1,999), and live backend directory/cost calculator preview with fallback support.
* **Phase 3 — Flutter Mobile App (`mobile-app/`):** User-side screens connected to `/api/auth`, `/api/budget`, `/api/directory`, `/api/payments`, `/api/splits`, and `/api/reports`.
* **Phase 4 — End-to-End QA & GitHub Push:** Test idempotency, 80% alert, 100% hard-stop, wallet vs UPI accounting, refunds, and group split reimbursements; push clean commits to GitHub and share twice-daily progress updates.
