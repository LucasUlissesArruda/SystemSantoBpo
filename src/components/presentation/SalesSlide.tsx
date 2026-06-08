// ==========================================
// SLIDE 2: VENDAS
// ==========================================

import { useReport } from '../../context/ReportContext';
import { formatCurrency, formatCurrencyCompact, formatNumber, formatMonth } from '../../utils/formatters';
import { calculateGrowthMetrics } from '../../utils/calculations';
import { DollarOutlined, ShoppingCartOutlined, RiseOutlined } from '@ant-design/icons';

export default function SalesSlide() {
  const { state, getPreviousReport } = useReport();
  const { currentReport } = state;
  const previous = getPreviousReport();
  const growth = calculateGrowthMetrics(currentReport, previous);

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><ShoppingCartOutlined /></div>
        <div className="slide-header-title">Vendas do Período</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
      </div>
      <div className="slide-body">
        <div className="big-number-row">
          <div className="big-number-card">
            <div className="big-number-label">Quantidade de Vendas</div>
            <div className="big-number-value">{formatNumber(currentReport.sales.quantity)}</div>
            {previous && (
              <div className={`big-number-change ${growth.salesQuantityGrowth >= 0 ? 'positive' : 'negative'}`}>
                {growth.salesQuantityGrowth >= 0 ? '▲' : '▼'} {formatNumber(Math.abs(growth.salesQuantityGrowth))} vendas
                ({growth.salesQuantityGrowthPercent >= 0 ? '+' : ''}{growth.salesQuantityGrowthPercent.toFixed(1)}%)
              </div>
            )}
          </div>
          <div className="big-number-card highlight">
            <div className="big-number-label">Valor Total Vendido</div>
            <div className="big-number-value">{formatCurrencyCompact(currentReport.sales.totalValue)}</div>
            {previous && (
              <div className={`big-number-change ${growth.salesValueGrowth >= 0 ? 'positive' : 'negative'}`}>
                {growth.salesValueGrowth >= 0 ? '▲' : '▼'} {formatCurrencyCompact(Math.abs(growth.salesValueGrowth))}
                ({growth.salesValueGrowthPercent >= 0 ? '+' : ''}{growth.salesValueGrowthPercent.toFixed(1)}%)
              </div>
            )}
          </div>
        </div>

        {previous && (
          <div style={{
            display: 'flex', gap: 16,
            background: '#FAF8F5', borderRadius: 12, padding: 16,
            border: '1px solid rgba(79, 73, 82, 0.08)', marginTop: 'auto'
          }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: 'rgba(45, 139, 95, 0.1)', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                color: '#2D8B5F', fontSize: 18
              }}>
                <RiseOutlined />
              </div>
              <div>
                <div style={{ fontSize: 11, color: '#A1978F', fontWeight: 600, textTransform: 'uppercase' as const, letterSpacing: 0.5 }}>
                  Mês Anterior
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#4F4952' }}>
                  {formatNumber(previous.sales.quantity)} vendas • {formatCurrency(previous.sales.totalValue)}
                </div>
              </div>
            </div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: 'rgba(157, 126, 82, 0.1)', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                color: '#9D7E52', fontSize: 18
              }}>
                <DollarOutlined />
              </div>
              <div>
                <div style={{ fontSize: 11, color: '#A1978F', fontWeight: 600, textTransform: 'uppercase' as const, letterSpacing: 0.5 }}>
                  Ticket Médio Atual
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#4F4952' }}>
                  {formatCurrency(currentReport.sales.totalValue / currentReport.sales.quantity)}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
