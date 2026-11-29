# Mahivar INC. — Small Business CRM & Financial Management Suite 🇮🇳

> **Internship Project Submission**  
> **Company:** Mahivar INC. (*Revolutionising Technology*)  
> **Project Title:** End-to-End Small Business CRM & Financial Management Suite  
> **Location:** `C:\Users\saket\Desktop\Mahivar-INC-CRM`  
> **Local Demo URL:** http://localhost:5173  

---

## Executive Summary

This web application is a full-stack **Small Business CRM (Customer Relationship Management) & Financial Suite** custom-designed for **Mahivar INC.** It provides small businesses and freelancers with a centralized platform to manage client relationships, generate GST invoices, track cash flow (income, UPI, NEFT, expenses), and monitor business growth with real-time financial analytics.

---

## Technology Stack & Architecture

| Layer | Technology | Usage / Rationale |
|---|---|---|
| **Frontend Framework** | **Vite + React 18 (TypeScript)** | Lightning-fast development, component-driven UI, full type safety. |
| **Styling & Design System** | **Tailwind CSS + Vanilla CSS Variables** | Glassmorphism aesthetic, dual Light/Dark mode themes, responsive design. |
| **Icons & Visual Assets** | **Lucide React** | Modern, clean vector iconography. |
| **Database & Backend** | **Google Firebase Firestore** | Real-time Cloud NoSQL Database (with smart offline mock fallback). |
| **Build & Tooling** | **TypeScript 5, Vite HMR, PostCSS** | Zero-warning build pipeline, strict typing across all data models. |

---

## 📁 Source Code Folder Structure

```
Mahivar-INC-CRM/
├── index.html                    # Single Page App HTML entry point & brand meta
├── package.json                  # Dependencies & npm scripts
├── tailwind.config.js            # Tailwind CSS configuration with class dark mode
├── tsconfig.json                 # TypeScript compiler configurations
├── vite.config.ts                # Vite bundler settings
├── Start-CRM.bat                 # 1-Click desktop launcher script
│
└── src/
    ├── main.tsx                  # React DOM mount & ThemeProvider context wrapper
    ├── App.tsx                   # Main layout container & page router
    ├── index.css                 # Master CSS design system with CSS custom properties
    │
    ├── context/
    │   └── ThemeContext.tsx      # Light/Dark mode state management & localStorage persistence
    │
    ├── types/
    │   └── crm.ts                # TypeScript definitions for Client, Invoice, Transaction & Metrics
    │
    ├── lib/
    │   └── firebase.ts           # Firebase SDK initialization & environment variables
    │
    ├── services/
    │   └── crmService.ts         # Firestore CRUD service + smart fallback mock data engine
    │
    ├── components/
    │   ├── layout/
    │   │   ├── Sidebar.tsx       # Brand sidebar with Mahivar INC. logo, active states & nav
    │   │   ├── Navbar.tsx        # Top header with global search, notifications, theme toggle & profile
    │   │   └── Layout.tsx        # Master grid responsive wrapper
    │   │
    │   ├── common/
    │   │   ├── Card.tsx          # Glassmorphism container component
    │   │   ├── Modal.tsx         # Accessible overlay dialog component
    │   │   ├── Badge.tsx         # Status indicator badges (Active, Inactive, Paid, Overdue)
    │   │   └── Toast.tsx         # Notification toast system with custom hook
    │   │
    │   └── dashboard/
    │       ├── MetricCards.tsx   # 6 financial KPI metric cards with hover gradients
    │       └── RecentActivity.tsx# 3-column activity overview for Clients, Invoices & Cash Flow
    │
    └── pages/
        ├── Dashboard.tsx         # Financial overview, greetings & KPI summaries
        ├── Clients.tsx           # Client relationship directory (CRUD, Search, Status filter)
        ├── Invoices.tsx          # Dynamic Invoice builder, line items & GST tracking
        └── Expenses.tsx         # Income & expense ledger with category filters
```

---

##  Key CRM Features & Highlights

### 1.  Real-Time Financial Dashboard
* **6 Key KPI Metric Cards:** Total Revenue (₹), Pending Invoices (₹), Total Expenses (₹), Net Profit (₹), Active Clients count, and Overdue Invoices alert.
* **Cash Flow Breakdown:** 3-column quick activity view showing recent client updates, pending invoices, and latest UPI/NEFT transactions.

### 2.  Client Relationship Directory
* **Full CRUD Operations:** Add, view, edit, and delete client profiles.
* **Indian Context Integration:** Phone numbers (`+91`), Indian locations (Mumbai, Bengaluru, Delhi NCR, Pune, Kochi), and enterprise company names (TechVeda Solutions, DesignCraft Studio, FinEdge Technologies).
* **High-Contrast Badges:** Active (Emerald), Lead (Indigo), and Inactive (Bright Red).

### 3. 📄 GST Invoice Builder & Billing System
* **Dynamic Line-Item Engine:** Add/remove items with auto-calculated quantities, rates (₹), and totals.
* **Auto Invoice Numbering:** Generates sequential numbers (e.g. `INV-2025-001`).
* **Invoice Status Tracker:** One-click status updates (`Paid`, `Pending`, `Overdue`).

### 4.  Income & Expense Financial Ledger
* **Categorized Ledger:** Track income sources (Consulting, Project Work, Retainer) and expenses (Software, Marketing, Office & Admin, CA Audit fees).
* **Indian Payment Modes:** Supports UPI, NEFT, Bank Transfer, Credit Card, and Cash.
* **Net Cash Flow Summary:** Real-time calculation of surplus/deficit.

### 5.  Dual Theme System (Light & Dark Mode)
* **Light Mode:** Crisp white & light slate background (`#f8fafc`), deep black typography (`#0f172a`), Mahivar Red (`#dc2626`) and Mahivar Gold (`#b8960c`) accents.
* **Dark Mode:** Deep glassmorphism (`#020617`), glowing cards, and dark slate elements.
* **Header Toggle Switch:** 1-click Sun/Moon toggle switch in the navbar, persisting preference to `localStorage`.

---

## 🗄️ Database Schemas (Data Models)

### Client Schema (`Client`)
```ts
interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: 'active' | 'lead' | 'inactive';
  createdAt: string;
  notes?: string;
}
```

### Invoice Schema (`Invoice`)
```ts
interface Invoice {
  id: string;
  clientId: string;
  clientName: string;
  invoiceNumber: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue';
  dueDate: string;
  createdAt: string;
  items: InvoiceItem[];
}
```

### Transaction Schema (`Transaction`)
```ts
interface Transaction {
  id: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  date: string;
  description: string;
  paymentMethod: string;
}
```

---


###  Terminal / Command Prompt
```cmd
cd C:\Users\saket\Desktop\Mahivar-INC-CRM
npm run dev
```

---

## 🛡️ Production Build & Code Quality
* **TypeScript Build Check:** `npm run build` completed with **0 errors** across 1,598 modules.
* **Code Standard:** Modular component architecture, zero hardcoded values, CSS variable design system.
