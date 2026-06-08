import { useReport } from '../../context/ReportContext';
import { formatCurrency, formatMonth, formatMonthShort } from '../../utils/formatters';
import { LineChartOutlined } from '@ant-design/icons';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function CashFlowSlide() {
  const { state } = useReport();
  const { currentReport } = state;

  const data = currentReport.cashFlow.map(cf => ({
    name: formatMonthShort(cf.month),
    Entradas: cf.entries,
    Saídas: cf.exits,
    Saldo: cf.balance,
  }));

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><LineChartOutlined /></div>
        <div className="slide-header-title">Fluxo de Caixa</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
      </div>
      <div className="slide-body">
        <div className="slide-chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(79, 73, 82, 0.1)" />
              <XAxis dataKey="name" tick={{ fill: '#A1978F', fontSize: 12 }} />
              <YAxis tick={{ fill: '#A1978F', fontSize: 11 }} tickFormatter={(v: number) => Math.abs(v) >= 1_000_000 ? `R$${(v / 1_000_000).toFixed(0)}M` : Math.abs(v) >= 1000 ? `R$${(v / 1000).toFixed(0)} Mil` : `R$${v}`} />
              <Tooltip formatter={(v: any) => formatCurrency(Number(v))} contentStyle={{ background: '#4F4952', border: 'none', borderRadius: 8, color: '#fff', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Entradas" fill="#2D8B5F" radius={[6, 6, 0, 0]} barSize={35} />
              <Bar dataKey="Saídas" fill="#A01033" radius={[6, 6, 0, 0]} barSize={35} />
              <Bar dataKey="Saldo" fill="#00339F" radius={[6, 6, 0, 0]} barSize={35} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
