import { useReport } from '../../context/ReportContext';
import { formatCurrency, formatMonth } from '../../utils/formatters';
import { CalendarOutlined } from '@ant-design/icons';

export default function FutureExpensesSlide() {
  const { state } = useReport();
  const { currentReport } = state;
  const total = currentReport.futureExpenses.reduce((a, b) => a + b.value, 0);

  const formatDate = (d: string) => {
    const [y, m, day] = d.split('-');
    return `${day}/${m}/${y}`;
  };

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><CalendarOutlined /></div>
        <div className="slide-header-title">Previsões</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
      </div>
      <div className="slide-body">
        <div className="big-number-row">
          <div className="big-number-card highlight">
            <div className="big-number-label">Total Previsto</div>
            <div className="big-number-value">{formatCurrency(total)}</div>
          </div>
        </div>
        <div className="slide-future-list">
          {currentReport.futureExpenses.map(item => (
            <div key={item.id} className="slide-future-item">
              <div>
                <div className="slide-future-desc">{item.description}</div>
                <div className="slide-future-date">Vencimento: {formatDate(item.dueDate)}</div>
              </div>
              <div className="slide-future-value">{formatCurrency(item.value)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
