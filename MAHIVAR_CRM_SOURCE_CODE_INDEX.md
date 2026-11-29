# MAHIVAR INC. — CRM & BUSINESS SUITE
## Complete Source Code Structure, File Index & Execution Guide

---

## 1. PROJECT OVERVIEW

* **Application Name:** Mahivar INC. — CRM & Business Suite
* **Tagline:** Revolutionising Technology
* **Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS, Lucide React, Firebase Firestore (with Mock Data Fallback)
* **Primary Target Currency & Region:** INR (₹), India Compliance (GST Billing)
* **Project Directory:** `C:\Users\saket\Desktop\Mahivar-INC-CRM`

---

## 2. MAHIVAR CRM — SOURCE CODE FILE CATEGORIZATION

### **Frontend & Application Shell**
* [`index.html`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/index.html) — HTML5 Document root & entry point
* [`src/main.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/main.tsx) — Main TypeScript entry point & DOM mounter
* [`src/App.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/App.tsx) — Root Component & Client-Side Page Router
* [`src/index.css`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/index.css) — Design system, Tailwind directives & CSS variables
* [`src/context/ThemeContext.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/context/ThemeContext.tsx) — Dark/Light mode theme state provider
* [`src/components/layout/Layout.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/layout/Layout.tsx) — App layout shell (Sidebar + Navbar + Content)
* [`src/components/layout/Navbar.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/layout/Navbar.tsx) — Top bar (Search, Notifications, Admin Profile Auth)
* [`src/components/layout/Sidebar.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/layout/Sidebar.tsx) — Left sidebar menu & Mahivar INC branding

### **Backend, Service & API Layer**
* [`src/services/crmService.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/services/crmService.ts) — Business logic, API controller & Firestore DB queries with mock fallback

### **Database & Data Models**
* [`src/lib/firebase.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/lib/firebase.ts) — Firebase SDK initialization & Firestore database instance
* [`src/types/crm.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/types/crm.ts) — Data interfaces (Client, Invoice, Transaction, Metrics)

### **Authentication & Profile UI**
* [`src/components/layout/Navbar.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/layout/Navbar.tsx) — Contains Admin Authentication status and Profile Modal

### **Reusable UI Components**
* [`src/components/common/Badge.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/common/Badge.tsx) — Colored status badges for Active/Lead/Paid/Overdue states
* [`src/components/common/Card.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/common/Card.tsx) — Glassmorphic container cards with hover states
* [`src/components/common/Modal.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/common/Modal.tsx) — Modal overlay dialogs for record creation/editing
* [`src/components/common/Toast.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/common/Toast.tsx) — Popup alert toasts and `useToast` custom hook

### **CRM Feature Pages & Modules**
* [`src/pages/Dashboard.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Dashboard.tsx) — Main Executive Dashboard with financial aggregates
* [`src/components/dashboard/MetricCards.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/dashboard/MetricCards.tsx) — Revenue, Pending Invoice, Expense & Profit stat widgets
* [`src/components/dashboard/RecentActivity.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/dashboard/RecentActivity.tsx) — Feed showing latest clients, pending bills, and cash flow
* [`src/pages/Clients.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Clients.tsx) — Client & Lead management module with search & modal forms
* [`src/pages/Invoices.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Invoices.tsx) — GST Invoicing module with multi-item calculation & status updates
* [`src/pages/Expenses.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Expenses.tsx) — Financial ledger for tracking UPI/NEFT income & operational expenses

### **Configuration & Environment (Required for Execution)**
* [`package.json`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/package.json) — NPM dependencies and build script definitions
* [`vite.config.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/vite.config.ts) — Vite bundler configuration & dev server settings
* [`tailwind.config.js`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/tailwind.config.js) — Tailwind styling configuration & custom color palette
* [`postcss.config.js`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/postcss.config.js) — PostCSS processor configuration
* [`tsconfig.json`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/tsconfig.json) — TypeScript compiler rules
* [`.env`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/.env) — Environment configuration storing Firebase keys

---

## 3. DETAILED FILE ANALYSIS & ARCHITECTURAL CONNECTIONS

### 1. [`index.html`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/index.html)
* **What it does:** Primary entry point for the browser. Defines page title, metadata, fonts (Inter), favicon, and mounts `<div id="root"></div>`.
* **CRM Feature:** Application Container.
* **Connections:** Served by Vite dev server; references [`src/main.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/main.tsx).

### 2. [`src/main.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/main.tsx)
* **What it does:** Renders the root React node into `root` element. Wraps app in `ThemeProvider` and imports global CSS.
* **CRM Feature:** Application Bootstrapper.
* **Connections:** Imports [`src/index.css`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/index.css), [`src/context/ThemeContext.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/context/ThemeContext.tsx), and mounts [`src/App.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/App.tsx).

### 3. [`src/App.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/App.tsx)
* **What it does:** Holds state for active page (`dashboard`, `clients`, `invoices`, `expenses`). Switches pages dynamically.
* **CRM Feature:** Client-side Router & Page Orchestrator.
* **Connections:** Uses [`src/components/layout/Layout.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/layout/Layout.tsx) and renders page components ([`Dashboard.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Dashboard.tsx), [`Clients.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Clients.tsx), [`Invoices.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Invoices.tsx), [`Expenses.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Expenses.tsx)).

### 4. [`src/context/ThemeContext.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/context/ThemeContext.tsx)
* **What it does:** Manages dark and light mode preferences, applying `.dark` class to `document.documentElement` and persisting in `localStorage`.
* **CRM Feature:** Theme Management.
* **Connections:** Used in [`src/main.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/main.tsx) and [`src/components/layout/Navbar.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/layout/Navbar.tsx).

### 5. [`src/components/layout/Layout.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/layout/Layout.tsx)
* **What it does:** Defines main screen geometry, integrating sidebar on the left and top navigation header.
* **CRM Feature:** Layout Framework.
* **Connections:** Contains [`Sidebar.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/layout/Sidebar.tsx) and [`Navbar.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/layout/Navbar.tsx).

### 6. [`src/components/layout/Navbar.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/layout/Navbar.tsx)
* **What it does:** Displays header title, date, global search modal, notification drawer, theme toggle, and Admin profile dropdown.
* **CRM Feature:** App Navigation & Admin Auth UI.
* **Connections:** Embedded in [`Layout.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/layout/Layout.tsx).

### 7. [`src/components/layout/Sidebar.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/layout/Sidebar.tsx)
* **What it does:** Renders Mahivar INC. logo badge ("Revolutionising Technology") and navigation links for all CRM modules.
* **CRM Feature:** Navigation Menu.
* **Connections:** Triggers `onNavigate` callbacks passed down from [`App.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/App.tsx).

### 8. [`src/types/crm.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/types/crm.ts)
* **What it does:** Centralized TypeScript definitions for `Client`, `Invoice`, `Transaction`, `InvoiceItem`, and `DashboardMetrics`.
* **CRM Feature:** Data Contracts & Type Safety.
* **Connections:** Imported across [`crmService.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/services/crmService.ts), pages, and components.

### 9. [`src/lib/firebase.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/lib/firebase.ts)
* **What it does:** Initializes Firebase app using environment variables and exports Firestore database client `db`.
* **CRM Feature:** Database Connection.
* **Connections:** Imported by [`src/services/crmService.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/services/crmService.ts).

### 10. [`src/services/crmService.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/services/crmService.ts)
* **What it does:** Core controller handling CRUD for Clients, Invoices, and Transactions. Features automatic fallback: queries Firestore if connected, or gracefully returns mock Indian enterprise data if offline/unconfigured.
* **CRM Feature:** API & Controller Layer.
* **Connections:** Called directly by [`Dashboard.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Dashboard.tsx), [`Clients.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Clients.tsx), [`Invoices.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Invoices.tsx), and [`Expenses.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Expenses.tsx).

### 11. [`src/pages/Dashboard.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Dashboard.tsx)
* **What it does:** Executive overview screen calculating financial metrics (Total Revenue, Expenses, Net Profit, Overdue count) and rendering activity widgets.
* **CRM Feature:** Executive Summary.
* **Connections:** Calls [`crmService.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/services/crmService.ts); renders [`MetricCards.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/dashboard/MetricCards.tsx) and [`RecentActivity.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/dashboard/RecentActivity.tsx).

### 12. [`src/pages/Clients.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Clients.tsx)
* **What it does:** Management portal for Clients & Leads. Supports search filtering, adding new clients, updating notes/status, and deleting entries.
* **CRM Feature:** Client Relationship Management.
* **Connections:** Calls `getClients`, `addClient`, `updateClient`, `deleteClient` from [`crmService.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/services/crmService.ts); uses [`Modal.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/common/Modal.tsx), [`Badge.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/common/Badge.tsx), and [`Toast.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/common/Toast.tsx).

### 13. [`src/pages/Invoices.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Invoices.tsx)
* **What it does:** GST Billing engine. Generates invoice numbers (e.g., `INV-2025-005`), calculates line items, monitors payment statuses (`paid`, `pending`, `overdue`), and formats amounts in INR.
* **CRM Feature:** Invoicing & Billing.
* **Connections:** Calls `getInvoices`, `addInvoice`, `updateInvoiceStatus` from [`crmService.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/services/crmService.ts).

### 14. [`src/pages/Expenses.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Expenses.tsx)
* **What it does:** Cash flow tracker recording transactions (Income vs Expenses) by category (Consulting, Software & Tools, Marketing) and payment mode (UPI, NEFT, Bank Transfer).
* **CRM Feature:** Expense & Financial Ledger.
* **Connections:** Calls `getTransactions`, `addTransaction`, `deleteTransaction` from [`crmService.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/services/crmService.ts).

---

## 4. EXECUTION FLOW (HOW CODE RUNS FROM START TO FINISH)

```
[Start-CRM.bat / npm run dev]
          │
          ▼
    [index.html]  ──────► Loads DOM container & scripts
          │
          ▼
   [src/main.tsx] ──────► Boots React root & initializes ThemeProvider
          │
          ▼
    [src/App.tsx] ──────► Manages active route state ('dashboard' | 'clients' | 'invoices' | 'expenses')
          │
          ▼
  [Layout / Nav / Sidebar] ──► Renders Mahivar INC header, navigation sidebar & toast containers
          │
          ▼
   [src/pages/*]  ──────► Displays chosen view & binds forms/tables
          │
          ▼
 [crmService.ts] ──────► Fetches/mutates data in Firestore or loads Indian enterprise mock data
```

1. **Server Boot:** Executing `npm run dev` starts the Vite dev server on `http://localhost:5173`.
2. **HTML Load:** The browser loads [`index.html`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/index.html) which includes [`src/main.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/main.tsx).
3. **React Mount:** [`main.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/main.tsx) injects global CSS ([`index.css`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/index.css)) and mounts [`App.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/App.tsx) inside `ThemeProvider`.
4. **App Routing:** [`App.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/App.tsx) renders [`Layout.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/layout/Layout.tsx), showing [`Sidebar.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/layout/Sidebar.tsx) and [`Navbar.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/components/layout/Navbar.tsx).
5. **Data Hydration:** Page components ([`Dashboard.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Dashboard.tsx), [`Clients.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Clients.tsx), etc.) call backend functions in [`crmService.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/services/crmService.ts).
6. **UI Rendering:** [`crmService.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/services/crmService.ts) returns typed records ([`types/crm.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/types/crm.ts)), populating tables, metric cards, and badge statuses.

---

## 5. VS CODE DEMONSTRATION GUIDE FOR REVIEWER

To present the code cleanly to your reviewer in Visual Studio Code:

1. Open VS Code and select **File $\rightarrow$ Open Folder...**
2. Choose **`C:\Users\saket\Desktop\Mahivar-INC-CRM`**
3. Open this documentation file: **`MAHIVAR_CRM_SOURCE_CODE_INDEX.md`**
4. Key files to highlight during the code walk-through:
   * [`src/services/crmService.ts`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/services/crmService.ts) (Backend data controller & API logic)
   * [`src/pages/Invoices.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Invoices.tsx) (GST Billing & calculation logic)
   * [`src/pages/Clients.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Clients.tsx) (CRM Client & Lead workflow)
   * [`src/pages/Dashboard.tsx`](file:///C:/Users/saket/Desktop/Mahivar-INC-CRM/src/pages/Dashboard.tsx) (Financial aggregations & UI layout)
