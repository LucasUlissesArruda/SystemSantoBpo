// ==========================================
// SLIDE 4: COMPARATIVO DE VENDAS (gráfico)
// ==========================================

import { useReport } from '../../context/ReportContext';
import { formatMonth, formatMonthShort } from '../../utils/formatters';
import { BarChartOutlined } from '@ant-design/icons';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer
} from 'recharts';

export default function SalesComparisonSlide() {
  const { state, getPreviousReport } = useReport();
  const { currentReport } = state;
  const previous = getPreviousReport();

  const chartData = [];
  if (previous) {
    chartData.push({
      name: formatMonthShort(previous.period),
      Quantidade: previous.sales.quantity,
      Faturamento: previous.sales.totalValue,
    });
  }
  chartData.push({
    name: formatMonthShort(currentReport.period),
    Quantidade: currentReport.sales.quantity,
    Faturamento: currentReport.sales.totalValue,
  });

  // Add historical data
  const allReports = [...state.historicalReports, currentReport]
    .sort((a, b) => a.period.localeCompare(b.period));
  
  const fullData = allReports.map(r => ({
    name: formatMonthShort(r.period),
    Quantidade: r.sales.quantity,
    Faturamento: r.sales.totalValue,
  }));

  const data = fullData.length > 1 ? fullData : chartData;

  const formatValue = (value: number) => {
    if (Math.abs(value) >= 1_000_000) return `R$${(value / 1_000_000).toFixed(0)}M`;
    if (Math.abs(value) >= 1000) return `R$${(value / 1000).toFixed(0)} Mil`;
    return `R$${value}`;
  };

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><BarChartOutlined /></div>
        <div className="slide-header-title">Comparativo de Vendas</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
      </div>
      <div className="slide-body">
        <div className="slide-chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(79, 73, 82, 0.1)" />
              <XAxis dataKey="name" tick={{ fill: '#A1978F', fontSize: 12 }} />
              <YAxis
                yAxisId="qty"
                orientation="left"
                tick={{ fill: '#A1978F', fontSize: 11 }}
                label={{ value: 'Qtd', angle: -90, position: 'insideLeft', fill: '#A1978F', fontSize: 11 }}
              />
              <YAxis
                yAxisId="val"
                orientation="right"
                tick={{ fill: '#A1978F', fontSize: 11 }}
                tickFormatter={formatValue}
              />
              <Tooltip
                formatter={(value: any, name: any) =>
                  name === 'Faturamento' ? `R$ ${Number(value).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : value
                }
                contentStyle={{
                  background: '#4F4952',
                  border: 'none',
                  borderRadius: 8,
                  color: '#fff',
                  fontSize: 12,
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar yAxisId="qty" dataKey="Quantidade" fill="#9D7E52" radius={[6, 6, 0, 0]} barSize={40} />
              <Bar yAxisId="val" dataKey="Faturamento" fill="#00339F" radius={[6, 6, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
