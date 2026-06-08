import { useReport } from '../../context/ReportContext';
import { formatCurrency, formatMonth } from '../../utils/formatters';
import { PieChartOutlined, DashboardOutlined } from '@ant-design/icons';
import { calculateFinancialSummary } from '../../utils/calculations';

export default function BudgetSlide() {
  const { state } = useReport();
  const { currentReport } = state;
  const summary = calculateFinancialSummary(currentReport);
  
  const budget = currentReport.budget;
  const hasBudget = budget && (budget.revenue > 0 || budget.expenses > 0);

  if (!hasBudget) {
    return (
      <div className="slide slide-standard">
        <div className="slide-header">
          <div className="slide-header-icon"><DashboardOutlined /></div>
          <div className="slide-header-title">Orçado vs Realizado</div>
          <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
        </div>
        <div className="slide-body" style={{ justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ color: '#A1978F', fontSize: 18 }}>Nenhum orçamento cadastrado para este mês.</div>
        </div>
      </div>
    );
  }

  const revenuePercent = budget.revenue > 0 ? (currentReport.sales.totalValue / budget.revenue) * 100 : 0;
  const expensesPercent = budget.expenses > 0 ? (summary.totalExpenses / budget.expenses) * 100 : 0;

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><DashboardOutlined /></div>
        <div className="slide-header-title">Orçamento vs Realizado</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
      </div>
      <div className="slide-body" style={{ justifyContent: 'center' }}>
        <div style={{ display: 'flex', gap: 32, width: '100%', maxWidth: 800, margin: '0 auto' }}>
          
          {/* Revenue Budget */}
          <div style={{ flex: 1, background: '#FAF8F5', borderRadius: 16, padding: 24, border: '1px solid rgba(79, 73, 82, 0.08)' }}>
            <div style={{ fontSize: 14, color: '#A1978F', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>Meta de Receita</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 16, color: '#4F4952' }}>Realizado: <strong>{formatCurrency(currentReport.sales.totalValue)}</strong></span>
              <span style={{ fontSize: 16, color: '#A1978F' }}>Meta: {formatCurrency(budget.revenue)}</span>
            </div>
            <div style={{ width: '100%', height: 16, background: 'rgba(79, 73, 82, 0.1)', borderRadius: 8, overflow: 'hidden' }}>
              <div style={{ width: `${Math.min(revenuePercent, 100)}%`, height: '100%', background: revenuePercent >= 100 ? '#2D8B5F' : '#00339F', borderRadius: 8 }} />
            </div>
            <div style={{ marginTop: 12, fontSize: 24, fontWeight: 800, color: revenuePercent >= 100 ? '#2D8B5F' : '#4F4952', textAlign: 'center' }}>
              {revenuePercent.toFixed(1)}% Atingido
            </div>
            {revenuePercent >= 100 && <div style={{ textAlign: 'center', color: '#2D8B5F', fontSize: 13, marginTop: 4, fontWeight: 600 }}>Parabéns! Meta superada.</div>}
          </div>

          {/* Expenses Budget */}
          <div style={{ flex: 1, background: '#FAF8F5', borderRadius: 16, padding: 24, border: '1px solid rgba(79, 73, 82, 0.08)' }}>
            <div style={{ fontSize: 14, color: '#A1978F', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>Teto de Despesas</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 16, color: '#4F4952' }}>Realizado: <strong>{formatCurrency(summary.totalExpenses)}</strong></span>
              <span style={{ fontSize: 16, color: '#A1978F' }}>Teto: {formatCurrency(budget.expenses)}</span>
            </div>
            <div style={{ width: '100%', height: 16, background: 'rgba(79, 73, 82, 0.1)', borderRadius: 8, overflow: 'hidden' }}>
              <div style={{ width: `${Math.min(expensesPercent, 100)}%`, height: '100%', background: expensesPercent > 100 ? '#A01033' : '#9D7E52', borderRadius: 8 }} />
            </div>
            <div style={{ marginTop: 12, fontSize: 24, fontWeight: 800, color: expensesPercent > 100 ? '#A01033' : '#4F4952', textAlign: 'center' }}>
              {expensesPercent.toFixed(1)}% Consumido
            </div>
            {expensesPercent > 100 && <div style={{ textAlign: 'center', color: '#A01033', fontSize: 13, marginTop: 4, fontWeight: 600 }}>Atenção: Teto de gastos ultrapassado.</div>}
          </div>

        </div>
      </div>
    </div>
  );
}
