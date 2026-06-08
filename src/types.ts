// ==========================================
// TIPOS PRINCIPAIS DO SISTEMA
// ==========================================

export interface CompanyData {
  name: string;
  cnpj?: string;
  sector?: string;
  logo?: string;
  contact?: {
    phone?: string;
    email?: string;
    address?: string;
  };
}

export interface ExpenseItem {
  id: string;
  description: string;
  value: number;
}

export interface ExpenseCategory {
  fixas: ExpenseItem[];
  variaveis: ExpenseItem[];
  pessoal: ExpenseItem[];
  impostos: ExpenseItem[];
}

export interface SalesData {
  quantity: number;
  totalValue: number;
  previousQuantity?: number;
  previousValue?: number;
}

export interface ReceivableItem {
  id: string;
  description: string;
  value: number;
}

export interface BankAccount {
  id: string;
  bank: string;
  entries: number;
  exits: number;
}

export interface FutureExpense {
  id: string;
  description: string;
  value: number;
  dueDate: string;
}

export interface MonthlyReport {
  id: string;
  period: string; // formato: "YYYY-MM"
  sales: SalesData;
  receivables: ReceivableItem[];
  expenses: ExpenseCategory;
  bankAccounts: BankAccount[];
  cashFlow: CashFlowEntry[];
  futureExpenses: FutureExpense[];
  customIndicators?: CustomIndicator[];
  budget?: {
    revenue: number;
    expenses: number;
  };
  executiveSummary?: string;
}

export interface CashFlowEntry {
  month: string;
  entries: number;
  exits: number;
  balance: number;
}

export interface CustomIndicator {
  id: string;
  name: string;
  value: number;
  unit: string;
  icon?: string;
}

export interface PresentationTemplate {
  id: string;
  name: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: string;
  customBackground?: string; // base64 da imagem de fundo interno
  customCoverBackground?: string; // base64 da imagem de fundo da capa
}

export interface ReportState {
  company: CompanyData;
  currentReport: MonthlyReport;
  historicalReports: MonthlyReport[];
  template: PresentationTemplate;
}

// Cálculos derivados
export interface FinancialSummary {
  totalReceived: number;
  totalExpenses: number;
  totalFixas: number;
  totalVariaveis: number;
  totalPessoal: number;
  totalImpostos: number;
  profit: number;
  profitMargin: number;
  ticketMedio: number;
  pessoalPercentage: number;
  breakEvenPoint: number;
  marginOfSafety: number;
  runwayMonths: number;
  totalBankBalance: number;
}

export interface GrowthMetrics {
  salesQuantityGrowth: number;
  salesValueGrowth: number;
  salesQuantityGrowthPercent: number;
  salesValueGrowthPercent: number;
  ticketMedioGrowth: number;
  ticketMedioGrowthPercent: number;
  receivedGrowthPercent: number;
  expensesGrowthPercent: number;
  profitGrowthPercent: number;
}
