export type ClientStatus = 'active' | 'inactive' | 'lead';
export type InvoiceStatus = 'paid' | 'pending' | 'overdue';
export type TransactionType = 'income' | 'expense';

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: ClientStatus;
  createdAt: string;
  notes: string;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface Invoice {
  id: string;
  clientId: string;
  clientName: string;
  invoiceNumber: string;
  amount: number;
  status: InvoiceStatus;
  dueDate: string;
  createdAt: string;
  items: InvoiceItem[];
}

export interface Transaction {
  id: string;
  type: TransactionType;
  category: string;
  amount: number;
  date: string;
  description: string;
  paymentMethod: string;
}

export interface DashboardMetrics {
  totalRevenue: number;
  pendingInvoices: number;
  totalExpenses: number;
  netProfit: number;
  activeClients: number;
  overdueInvoices: number;
}
