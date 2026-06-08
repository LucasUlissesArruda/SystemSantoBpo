import { useReport } from '../../context/ReportContext';
import { formatCurrency, formatMonth } from '../../utils/formatters';
import { FundOutlined } from '@ant-design/icons';

export default function BankResultsSlide() {
  const { state } = useReport();
  const { currentReport } = state;
  const totals = currentReport.bankAccounts.reduce(
    (acc, b) => ({ entries: acc.entries + b.entries, exits: acc.exits + b.exits }),
    { entries: 0, exits: 0 }
  );

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><FundOutlined /></div>
        <div className="slide-header-title">Resultado Financeiro por Conta</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
      </div>
      <div className="slide-body" style={{ justifyContent: 'center' }}>
        <div style={{ width: '100%', overflowX: 'auto' }}>
          <table className="slide-bank-table">
            <thead>
              <tr>
                <th>Banco</th>
                <th>Entradas</th>
                <th>Saídas</th>
                <th>Resultado</th>
              </tr>
            </thead>
            <tbody>
              {currentReport.bankAccounts.map(b => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 600 }}>{b.bank}</td>
                  <td className="value-positive">{formatCurrency(b.entries)}</td>
                  <td className="value-negative">{formatCurrency(b.exits)}</td>
                  <td style={{ fontWeight: 700, color: b.entries - b.exits >= 0 ? '#2D8B5F' : '#A01033' }}>
                    {formatCurrency(b.entries - b.exits)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td>TOTAL</td>
                <td>{formatCurrency(totals.entries)}</td>
                <td>{formatCurrency(totals.exits)}</td>
                <td style={{ color: totals.entries - totals.exits >= 0 ? '#2D8B5F' : '#A01033' }}>
                  {formatCurrency(totals.entries - totals.exits)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
