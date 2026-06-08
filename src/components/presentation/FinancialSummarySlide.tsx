import { useReport } from '../../context/ReportContext';
import { formatCurrency, formatCurrencyCompact, formatMonth, formatPercentage } from '../../utils/formatters';
import { calculateFinancialSummary, calculateGrowthMetrics } from '../../utils/calculations';
import { TrophyOutlined, CaretUpOutlined, CaretDownOutlined } from '@ant-design/icons';

export default function FinancialSummarySlide() {
  const { state, getPreviousReport } = useReport();
  const { currentReport } = state;
  const previousReport = getPreviousReport();
  
  const summary = calculateFinancialSummary(currentReport);
  const growth = calculateGrowthMetrics(currentReport, previousReport);

  const GrowthBadge = ({ percent, invertColors = false }: { percent: number, invertColors?: boolean }) => {
    if (!previousReport || percent === 0) return null;
    const isPositive = percent > 0;
    const isGood = invertColors ? !isPositive : isPositive;
    return (
      <div style={{ 
        display: 'inline-flex', alignItems: 'center', gap: 4, 
        fontSize: 13, fontWeight: 700, 
        color: isGood ? '#2D8B5F' : '#A01033',
        marginTop: 4,
        background: isGood ? 'rgba(45, 139, 95, 0.1)' : 'rgba(160, 16, 51, 0.1)',
        padding: '2px 8px', borderRadius: 12
      }}>
        {isPositive ? <CaretUpOutlined /> : <CaretDownOutlined />}
        {formatPercentage(Math.abs(percent))} vs mês ant.
      </div>
    );
  };

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><TrophyOutlined /></div>
        <div className="slide-header-title">Resumo do Mês</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
      </div>
      <div className="slide-body" style={{ justifyContent: 'center' }}>
        <div className="slide-summary-cards">
          <div className="slide-summary-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="summary-card-label">Recebemos</div>
            <div className="summary-card-value" style={{ color: '#2D8B5F' }}>{formatCurrencyCompact(summary.totalReceived)}</div>
            <GrowthBadge percent={growth.receivedGrowthPercent} />
          </div>
          <div className="slide-summary-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="summary-card-label">Pagamos</div>
            <div className="summary-card-value" style={{ color: '#A01033' }}>{formatCurrencyCompact(summary.totalExpenses)}</div>
            <GrowthBadge percent={growth.expensesGrowthPercent} invertColors={true} />
          </div>
          <div className="slide-summary-card profit" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="summary-card-label">{summary.profit >= 0 ? 'Lucro' : 'Prejuízo'}</div>
            <div className="summary-card-value">{formatCurrencyCompact(Math.abs(summary.profit))}</div>
            <GrowthBadge percent={growth.profitGrowthPercent} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 16, marginTop: 24 }}>
          <div style={{ flex: 1, padding: '16px 20px', background: '#FAF8F5', borderRadius: 12, border: '1px solid rgba(79, 73, 82, 0.08)' }}>
            <div style={{ fontSize: 11, color: '#A1978F', fontWeight: 600, textTransform: 'uppercase' as const, letterSpacing: 1, marginBottom: 6 }}>Margem de Lucro</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: summary.profitMargin >= 10 ? '#2D8B5F' : summary.profitMargin >= 0 ? '#D4940A' : '#A01033' }}>
              {summary.profitMargin.toFixed(1)}%
            </div>
          </div>
          <div style={{ flex: 1, padding: '16px 20px', background: '#FAF8F5', borderRadius: 12, border: '1px solid rgba(79, 73, 82, 0.08)' }}>
            <div style={{ fontSize: 11, color: '#A1978F', fontWeight: 600, textTransform: 'uppercase' as const, letterSpacing: 1, marginBottom: 6 }}>Ticket Médio</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#4F4952' }}>
              {formatCurrency(summary.ticketMedio)}
            </div>
          </div>
          <div style={{ flex: 1, padding: '16px 20px', background: '#FAF8F5', borderRadius: 12, border: '1px solid rgba(79, 73, 82, 0.08)' }}>
            <div style={{ fontSize: 11, color: '#A1978F', fontWeight: 600, textTransform: 'uppercase' as const, letterSpacing: 1, marginBottom: 6 }}>Custo Pessoal</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: summary.pessoalPercentage > 50 ? '#A01033' : '#4F4952' }}>
              {summary.pessoalPercentage.toFixed(1)}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
