// ==========================================
// SLIDE 6: RECEBIMENTOS
// ==========================================

import { useReport } from '../../context/ReportContext';
import { formatCurrency, formatCurrencyCompact, formatMonth } from '../../utils/formatters';
import { calculateFinancialSummary } from '../../utils/calculations';
import { BankOutlined } from '@ant-design/icons';

export default function ReceivablesSlide() {
  const { state } = useReport();
  const { currentReport } = state;
  const summary = calculateFinancialSummary(currentReport);

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><BankOutlined /></div>
        <div className="slide-header-title">Recebimentos</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
      </div>
      <div className="slide-body">
        <div className="big-number-row">
          <div className="big-number-card highlight">
            <div className="big-number-label">Total Recebido</div>
            <div className="big-number-value">{formatCurrencyCompact(summary.totalReceived)}</div>
          </div>
        </div>

        <div className="slide-receivables-list">
          {currentReport.receivables.map(item => (
            <div key={item.id} className="slide-receivable-item">
              <span className="slide-receivable-desc">{item.description}</span>
              <span className={`slide-receivable-value ${item.value < 0 ? 'value-negative' : ''}`}>
                {formatCurrency(item.value)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
