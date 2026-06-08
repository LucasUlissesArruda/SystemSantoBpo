import { useReport } from '../../context/ReportContext';
import { formatCurrency, formatMonth, formatPercentageClean } from '../../utils/formatters';
import { calculateFinancialSummary } from '../../utils/calculations';
import { PieChartOutlined } from '@ant-design/icons';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#00339F', '#9D7E52', '#A01033', '#A1978F'];

export default function ExpensesChartSlide() {
  const { state } = useReport();
  const { currentReport } = state;
  const summary = calculateFinancialSummary(currentReport);

  const data = [
    { name: 'Fixas', value: summary.totalFixas },
    { name: 'Variáveis', value: summary.totalVariaveis },
    { name: 'Pessoal', value: summary.totalPessoal },
    { name: 'Impostos', value: summary.totalImpostos },
  ].filter(d => d.value > 0);

  const renderLabel = ({ name, percent }: any) =>
    `${name}: ${formatPercentageClean(percent * 100, 0)}`;

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><PieChartOutlined /></div>
        <div className="slide-header-title">Distribuição de Despesas</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
      </div>
      <div className="slide-body">
        <div style={{ display: 'flex', flex: 1 }}>
          <div style={{ flex: 1 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} cx="50%" cy="50%" outerRadius={130} innerRadius={60} dataKey="value" label={renderLabel}>
                  {data.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip formatter={(v: any) => formatCurrency(Number(v))} contentStyle={{ background: '#4F4952', border: 'none', borderRadius: 8, color: '#fff', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ width: 200, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12 }}>
            {data.map((d, i) => (
              <div key={d.name} style={{ padding: '10px 14px', borderRadius: 8, background: '#FAF8F5', border: '1px solid rgba(79, 73, 82, 0.08)', borderLeft: `4px solid ${COLORS[i]}` }}>
                <div style={{ fontSize: 11, color: '#A1978F', fontWeight: 600 }}>{d.name}</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#4F4952' }}>{formatCurrency(d.value)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
