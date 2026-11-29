/// <reference types="vite/client" />
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { Client, Invoice, Transaction, InvoiceStatus } from '../types/crm';

/** Returns true only when all required Firebase env vars look like real values */
function isFirebaseConfigured(): boolean {
  const key = import.meta.env.VITE_FIREBASE_API_KEY ?? '';
  const project = import.meta.env.VITE_FIREBASE_PROJECT_ID ?? '';
  return (
    key.length > 0 &&
    !key.includes('your_') &&
    project.length > 0 &&
    !project.includes('your_')
  );
}

/** Wraps a promise with a timeout so Firestore never hangs the UI */
function withTimeout<T>(promise: Promise<T>, ms = 5000): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error('Firestore timeout')), ms)
    ),
  ]);
}

// ─── Clients ───────────────────────────────────────────────────────────────

export async function getClients(): Promise<Client[]> {
  if (!isFirebaseConfigured()) return getMockClients();
  try {
    const q = query(collection(db, 'clients'), orderBy('createdAt', 'desc'));
    const snapshot = await withTimeout(getDocs(q));
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Client));
  } catch {
    return getMockClients();
  }
}

export async function addClient(client: Omit<Client, 'id'>): Promise<string> {
  const docRef = await addDoc(collection(db, 'clients'), {
    ...client,
    createdAt: Timestamp.now().toDate().toISOString(),
  });
  return docRef.id;
}

export async function updateClient(id: string, data: Partial<Client>): Promise<void> {
  await updateDoc(doc(db, 'clients', id), data as Record<string, unknown>);
}

export async function deleteClient(id: string): Promise<void> {
  await deleteDoc(doc(db, 'clients', id));
}

// ─── Invoices ──────────────────────────────────────────────────────────────

export async function getInvoices(): Promise<Invoice[]> {
  if (!isFirebaseConfigured()) return getMockInvoices();
  try {
    const q = query(collection(db, 'invoices'), orderBy('createdAt', 'desc'));
    const snapshot = await withTimeout(getDocs(q));
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Invoice));
  } catch {
    return getMockInvoices();
  }
}

export async function addInvoice(invoice: Omit<Invoice, 'id'>): Promise<string> {
  const docRef = await addDoc(collection(db, 'invoices'), {
    ...invoice,
    createdAt: Timestamp.now().toDate().toISOString(),
  });
  return docRef.id;
}

export async function updateInvoiceStatus(id: string, status: InvoiceStatus): Promise<void> {
  await updateDoc(doc(db, 'invoices', id), { status });
}

export async function deleteInvoice(id: string): Promise<void> {
  await deleteDoc(doc(db, 'invoices', id));
}

// ─── Transactions ──────────────────────────────────────────────────────────

export async function getTransactions(): Promise<Transaction[]> {
  if (!isFirebaseConfigured()) return getMockTransactions();
  try {
    const q = query(collection(db, 'transactions'), orderBy('date', 'desc'));
    const snapshot = await withTimeout(getDocs(q));
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Transaction));
  } catch {
    return getMockTransactions();
  }
}

export async function addTransaction(tx: Omit<Transaction, 'id'>): Promise<string> {
  const docRef = await addDoc(collection(db, 'transactions'), tx);
  return docRef.id;
}

export async function deleteTransaction(id: string): Promise<void> {
  await deleteDoc(doc(db, 'transactions', id));
}

// ─── Mock Data (fallback when Firebase not configured) ─────────────────────

function getMockClients(): Client[] {
  return [
    {
      id: '1',
      name: 'Arjun Sharma',
      email: 'arjun.sharma@techveda.in',
      phone: '+91 98765 43210',
      company: 'TechVeda Solutions Pvt. Ltd.',
      status: 'active',
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      notes: 'Enterprise client, monthly retainer — Mumbai HQ',
    },
    {
      id: '2',
      name: 'Meera Krishnamurthy',
      email: 'meera.k@designcraft.in',
      phone: '+91 87654 32109',
      company: 'DesignCraft Studio',
      status: 'active',
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      notes: 'UI/UX project — phase 2 pending, Bengaluru',
    },
    {
      id: '3',
      name: 'Rahul Gupta',
      email: 'rahul@startupnexus.co.in',
      phone: '+91 76543 21098',
      company: 'StartupNexus Pvt. Ltd.',
      status: 'lead',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      notes: 'Interested in full-stack development — Delhi NCR',
    },
    {
      id: '4',
      name: 'Kavitha Nair',
      email: 'kavitha.nair@retailmart.in',
      phone: '+91 65432 10987',
      company: 'RetailMart India',
      status: 'inactive',
      createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
      notes: 'Project completed Q3 — Kochi office',
    },
    {
      id: '5',
      name: 'Vikram Mehta',
      email: 'vikram@finedge.in',
      phone: '+91 54321 09876',
      company: 'FinEdge Technologies',
      status: 'active',
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      notes: 'AI & ML integration project — Pune',
    },
  ];
}

function getMockInvoices(): Invoice[] {
  return [
    {
      id: '1',
      clientId: '1',
      clientName: 'TechVeda Solutions Pvt. Ltd.',
      invoiceNumber: 'INV-2025-001',
      amount: 720000,
      status: 'paid',
      dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
      items: [
        { description: 'Web Development (160 hrs)', quantity: 160, rate: 3500, amount: 560000 },
        { description: 'UI Design Sprint', quantity: 1, rate: 160000, amount: 160000 },
      ],
    },
    {
      id: '2',
      clientId: '2',
      clientName: 'DesignCraft Studio',
      invoiceNumber: 'INV-2025-002',
      amount: 280000,
      status: 'pending',
      dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      items: [
        { description: 'Brand Identity Package', quantity: 1, rate: 280000, amount: 280000 },
      ],
    },
    {
      id: '3',
      clientId: '4',
      clientName: 'RetailMart India',
      invoiceNumber: 'INV-2025-003',
      amount: 150000,
      status: 'overdue',
      dueDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
      items: [
        { description: 'E-commerce Portal Setup', quantity: 1, rate: 150000, amount: 150000 },
      ],
    },
    {
      id: '4',
      clientId: '5',
      clientName: 'FinEdge Technologies',
      invoiceNumber: 'INV-2025-004',
      amount: 960000,
      status: 'pending',
      dueDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      items: [
        { description: 'ML Model Integration', quantity: 1, rate: 600000, amount: 600000 },
        { description: 'REST API Development', quantity: 1, rate: 360000, amount: 360000 },
      ],
    },
  ];
}

function getMockTransactions(): Transaction[] {
  return [
    {
      id: '1',
      type: 'income',
      category: 'Consulting',
      amount: 720000,
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'TechVeda Solutions - INV-2025-001',
      paymentMethod: 'NEFT',
    },
    {
      id: '2',
      type: 'expense',
      category: 'Software & Tools',
      amount: 24999,
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'Adobe Creative Cloud — Annual Plan',
      paymentMethod: 'Credit Card',
    },
    {
      id: '3',
      type: 'expense',
      category: 'Office & Admin',
      amount: 8500,
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'Office supplies & stationery — Mumbai Office',
      paymentMethod: 'UPI',
    },
    {
      id: '4',
      type: 'income',
      category: 'Project Work',
      amount: 140000,
      date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'DesignCraft Studio — Milestone payment',
      paymentMethod: 'UPI',
    },
    {
      id: '5',
      type: 'expense',
      category: 'Marketing',
      amount: 35000,
      date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'Google Ads & LinkedIn India Campaign',
      paymentMethod: 'Credit Card',
    },
    {
      id: '6',
      type: 'income',
      category: 'Consulting',
      amount: 300000,
      date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'FinEdge Technologies — Kickoff advance',
      paymentMethod: 'Bank Transfer',
    },
    {
      id: '7',
      type: 'expense',
      category: 'Professional Services',
      amount: 18000,
      date: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString(),
      description: 'Chartered Accountant — GST filing & Tax audit',
      paymentMethod: 'Bank Transfer',
    },
  ];
}
