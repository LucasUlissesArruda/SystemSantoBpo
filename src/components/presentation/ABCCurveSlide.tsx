import { useReport } from '../../context/ReportContext';
import { formatCurrency, formatMonth } from '../../utils/formatters';
import { UnorderedListOutlined } from '@ant-design/icons';
import { calculateFinancialSummary } from '../../utils/calculations';

export default function ABCCurveSlide() {
  const { state } = useReport();
  const { currentReport } = state;
  const summary = calculateFinancialSummary(currentReport);

  const allExpenses = [
    ...currentReport.expenses.fixas.map(e => ({ ...e, type: 'Fixa', color: '#00339F' })),
    ...currentReport.expenses.variaveis.map(e => ({ ...e, type: 'Variável', color: '#9D7E52' })),
    ...currentReport.expenses.pessoal.map(e => ({ ...e, type: 'Pessoal', color: '#A01033' })),
    ...currentReport.expenses.impostos.map(e => ({ ...e, type: 'Imposto', color: '#A1978F' })),
  ];

  const sortedExpenses = allExpenses.sort((a, b) => b.value - a.value).slice(0, 5);

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><UnorderedListOutlined /></div>
        <div className="slide-header-title">Curva ABC (Top 5 Despesas)</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
      </div>
      <div className="slide-body" style={{ justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: 700, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 24, fontSize: 16, color: '#A1978F' }}>
            Principais ralos financeiros deste período:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {sortedExpenses.map((expense, i) => {
              const percent = summary.totalExpenses > 0 ? (expense.value / summary.totalExpenses) * 100 : 0;
              return (
                <div key={expense.id} style={{ 
                  background: '#FAF8F5', 
                  borderRadius: 12, 
                  padding: '16px 24px', 
                  border: '1px solid rgba(79, 73, 82, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16
                }}>
                  <div style={{ 
                    width: 32, height: 32, borderRadius: '50%', background: expense.color, color: '#FFF', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14 
                  }}>
                    {i + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#4F4952' }}>{expense.description}</div>
                    <div style={{ fontSize: 12, color: expense.color, fontWeight: 600, textTransform: 'uppercase' }}>{expense.type}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: '#4F4952' }}>{formatCurrency(expense.value)}</div>
                    <div style={{ fontSize: 13, color: '#A1978F', fontWeight: 600 }}>{percent.toFixed(1)}% do Total</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
