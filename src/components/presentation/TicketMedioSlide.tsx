// ==========================================
// SLIDE 5: TICKET MÉDIO
// ==========================================

import { useReport } from '../../context/ReportContext';
import { formatCurrency, formatMonth, formatMonthShort } from '../../utils/formatters';
import { calculateGrowthMetrics } from '../../utils/calculations';
import { TagOutlined } from '@ant-design/icons';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function TicketMedioSlide() {
  const { state, getPreviousReport } = useReport();
  const { currentReport } = state;
  const previous = getPreviousReport();
  const growth = calculateGrowthMetrics(currentReport, previous);

  const currentTicket = currentReport.sales.quantity > 0
    ? currentReport.sales.totalValue / currentReport.sales.quantity
    : 0;

  const allReports = [...state.historicalReports, currentReport]
    .sort((a, b) => a.period.localeCompare(b.period));

  const chartData = allReports.map(r => ({
    name: formatMonthShort(r.period),
    ticket: r.sales.quantity > 0 ? r.sales.totalValue / r.sales.quantity : 0,
  }));

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><TagOutlined /></div>
        <div className="slide-header-title">Ticket Médio</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
      </div>
      <div className="slide-body">
        <div className="big-number-row">
          <div className="big-number-card highlight">
            <div className="big-number-label">Ticket Médio Atual</div>
            <div className="big-number-value">{formatCurrency(currentTicket)}</div>
            {previous && (
              <div className={`big-number-change ${growth.ticketMedioGrowth >= 0 ? 'positive' : 'negative'}`}>
                {growth.ticketMedioGrowth >= 0 ? '▲' : '▼'} {formatCurrency(Math.abs(growth.ticketMedioGrowth))}
                ({growth.ticketMedioGrowthPercent >= 0 ? '+' : ''}{growth.ticketMedioGrowthPercent.toFixed(1)}%)
              </div>
            )}
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: '#A1978F', textTransform: 'uppercase' as const, letterSpacing: 0.5, marginBottom: 8 }}>
            Evolução do Ticket Médio
          </div>
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={chartData} margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(79, 73, 82, 0.1)" />
              <XAxis dataKey="name" tick={{ fill: '#A1978F', fontSize: 12 }} />
              <YAxis
                tick={{ fill: '#A1978F', fontSize: 11 }}
                tickFormatter={(v: number) => `R$${v.toFixed(0)}`}
              />
              <Tooltip
                formatter={(value: any) => formatCurrency(Number(value))}
                contentStyle={{
                  background: '#4F4952',
                  border: 'none',
                  borderRadius: 8,
                  color: '#fff',
                  fontSize: 12,
                }}
              />
              <Line
                type="monotone"
                dataKey="ticket"
                stroke="#9D7E52"
                strokeWidth={3}
                dot={{ fill: '#9D7E52', r: 6, strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 8 }}
                name="Ticket Médio"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
