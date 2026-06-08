// ==========================================
// SLIDE 8: DESPESAS (4 categorias)
// ==========================================

import { useReport } from '../../context/ReportContext';
import { formatCurrency, formatCurrencyCompact, formatMonth } from '../../utils/formatters';
import { calculateFinancialSummary } from '../../utils/calculations';
import { WalletOutlined } from '@ant-design/icons';
import type { ExpenseItem } from '../../types';

function ExpenseCategory({ title, items, total, color }: {
  title: string;
  items: ExpenseItem[];
  total: number;
  color: string;
}) {
  return (
    <div className="slide-expense-category">
      <div className="slide-expense-category-header">
        <div className="slide-expense-category-title" style={{ color }}>{title}</div>
        <div className="slide-expense-category-total">{formatCurrencyCompact(total)}</div>
      </div>
      {items.map(item => (
        <div key={item.id} className="slide-expense-item">
          <span className="slide-expense-item-desc">{item.description}</span>
          <span className="slide-expense-item-value">{formatCurrency(item.value)}</span>
        </div>
      ))}
    </div>
  );
}

export default function ExpensesSlide() {
  const { state } = useReport();
  const { currentReport } = state;
  const summary = calculateFinancialSummary(currentReport);

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><WalletOutlined /></div>
        <div className="slide-header-title">Despesas do Período</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)} • Total: {formatCurrencyCompact(summary.totalExpenses)}</div>
      </div>
      <div className="slide-body">
        <div className="slide-expense-grid">
          <ExpenseCategory
            title="Despesas Fixas"
            items={currentReport.expenses.fixas}
            total={summary.totalFixas}
            color="#00339F"
          />
          <ExpenseCategory
            title="Despesas Variáveis"
            items={currentReport.expenses.variaveis}
            total={summary.totalVariaveis}
            color="#9D7E52"
          />
          <ExpenseCategory
            title="Despesas com Pessoal"
            items={currentReport.expenses.pessoal}
            total={summary.totalPessoal}
            color="#A01033"
          />
          <ExpenseCategory
            title="Impostos e Taxas"
            items={currentReport.expenses.impostos}
            total={summary.totalImpostos}
            color="#A1978F"
          />
        </div>
      </div>
    </div>
  );
}
