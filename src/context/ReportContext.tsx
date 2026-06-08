// ==========================================
// CONTEXT PROVIDER - ESTADO GLOBAL
// ==========================================

import React, { createContext, useContext, useReducer, useCallback, type ReactNode } from 'react';
import dayjs from 'dayjs';
import type { CompanyData, MonthlyReport, PresentationTemplate, ReportState } from '../types';
import { DEFAULT_TEMPLATE } from '../utils/templateManager';

const STORAGE_KEY = 'report_state';

// ---- Estado vazio padrão ----
const EMPTY_COMPANY: CompanyData = {
  name: '',
  cnpj: '',
  sector: '',
  contact: {
    phone: '',
    email: '',
    address: '',
  },
};

const EMPTY_REPORT: MonthlyReport = {
  id: '',
  period: '',
  sales: { quantity: 0, totalValue: 0 },
  receivables: [],
  expenses: {
    fixas: [],
    variaveis: [],
    pessoal: [],
    impostos: [],
  },
  bankAccounts: [],
  cashFlow: [],
  futureExpenses: [],
};

function getEmptyState(): ReportState {
  return {
    company: EMPTY_COMPANY,
    currentReport: EMPTY_REPORT,
    historicalReports: [],
    template: DEFAULT_TEMPLATE,
  };
}

// ---- Actions ----
type Action =
  | { type: 'SET_COMPANY'; payload: CompanyData }
  | { type: 'SET_CURRENT_REPORT'; payload: MonthlyReport }
  | { type: 'ADD_HISTORICAL_REPORT'; payload: MonthlyReport }
  | { type: 'REMOVE_HISTORICAL_REPORT'; payload: string }
  | { type: 'SET_TEMPLATE'; payload: PresentationTemplate }
  | { type: 'LOAD_STATE'; payload: ReportState }
  | { type: 'RESET' };

function getInitialState(): ReportState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {
    // ignore
  }
  // Começa VAZIO — nenhum dado pré-preenchido
  return getEmptyState();
}

function reducer(state: ReportState, action: Action): ReportState {
  let newState: ReportState;
  switch (action.type) {
    case 'SET_COMPANY':
      newState = { ...state, company: action.payload };
      break;
    case 'SET_CURRENT_REPORT':
      newState = { ...state, currentReport: action.payload };
      break;
    case 'ADD_HISTORICAL_REPORT':
      newState = {
        ...state,
        historicalReports: [
          ...state.historicalReports.filter(r => r.id !== action.payload.id),
          action.payload,
        ].sort((a, b) => a.period.localeCompare(b.period)),
      };
      break;
    case 'REMOVE_HISTORICAL_REPORT':
      newState = {
        ...state,
        historicalReports: state.historicalReports.filter(r => r.id !== action.payload),
      };
      break;
    case 'SET_TEMPLATE':
      newState = { ...state, template: action.payload };
      break;
    case 'LOAD_STATE':
      newState = action.payload;
      break;
    case 'RESET':
      localStorage.removeItem(STORAGE_KEY);
      newState = getEmptyState();
      break;
    default:
      return state;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  } catch {
    // ignore
  }
  return newState;
}

// ---- Verificação se há dados preenchidos ----
export function isReportReady(state: ReportState): boolean {
  return (
    state.company.name.trim().length > 0 &&
    state.currentReport.period.length > 0 &&
    state.currentReport.sales.quantity > 0
  );
}

// ---- Context ----
interface ReportContextType {
  state: ReportState;
  setCompany: (company: CompanyData) => void;
  setCurrentReport: (report: MonthlyReport) => void;
  addHistoricalReport: (report: MonthlyReport) => void;
  removeHistoricalReport: (id: string) => void;
  setTemplate: (template: PresentationTemplate) => void;
  getPreviousReport: () => MonthlyReport | null;
  resetState: () => void;
}

const ReportContext = createContext<ReportContextType | null>(null);

export function ReportProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, getInitialState);

  const setCompany = useCallback((company: CompanyData) => {
    dispatch({ type: 'SET_COMPANY', payload: company });
  }, []);

  const setCurrentReport = useCallback((report: MonthlyReport) => {
    dispatch({ type: 'SET_CURRENT_REPORT', payload: report });
  }, []);

  const addHistoricalReport = useCallback((report: MonthlyReport) => {
    dispatch({ type: 'ADD_HISTORICAL_REPORT', payload: report });
  }, []);

  const removeHistoricalReport = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_HISTORICAL_REPORT', payload: id });
  }, []);

  const setTemplate = useCallback((template: PresentationTemplate) => {
    dispatch({ type: 'SET_TEMPLATE', payload: template });
  }, []);

  const getPreviousReport = useCallback((): MonthlyReport | null => {
    const currentPeriod = state.currentReport.period;
    if (!currentPeriod) return null;
    const previousPeriod = dayjs(currentPeriod, 'YYYY-MM').subtract(1, 'month').format('YYYY-MM');
    return state.historicalReports.find(r => r.period === previousPeriod) || null;
  }, [state.historicalReports, state.currentReport.period]);

  const resetState = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  return React.createElement(
    ReportContext.Provider,
    {
      value: {
        state,
        setCompany,
        setCurrentReport,
        addHistoricalReport,
        removeHistoricalReport,
        setTemplate,
        getPreviousReport,
        resetState,
      },
    },
    children
  );
}

export function useReport(): ReportContextType {
  const context = useContext(ReportContext);
  if (!context) {
    throw new Error('useReport must be used within a ReportProvider');
  }
  return context;
}
