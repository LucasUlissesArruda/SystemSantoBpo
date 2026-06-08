import { useReport } from '../../context/ReportContext';
import { calculateFinancialSummary, calculateGrowthMetrics } from '../../utils/calculations';
import { formatCurrency, formatCurrencyCompact, formatPercentage, formatNumber, formatMonthShort } from '../../utils/formatters';
import { downloadCSV } from '../../utils/csvExport';
import { Button, Empty } from 'antd';
import {
  DollarOutlined, ShoppingCartOutlined, RiseOutlined, FallOutlined,
  PercentageOutlined, TeamOutlined, DownloadOutlined
} from '@ant-design/icons';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';

const COLORS = ['#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6', '#10B981'];

export default function DashboardView() {
  const { state, getPreviousReport } = useReport();
  const { currentReport } = state;

  const previous = getPreviousReport();
  const summary = calculateFinancialSummary(currentReport);
  const growth = calculateGrowthMetrics(currentReport, previous);

  const allReports = [...state.historicalReports, currentReport]
    .sort((a, b) => a.period.localeCompare(b.period));

  const revenueData = allReports.map(r => ({
    name: formatMonthShort(r.period),
    Faturamento: r.sales.totalValue,
  }));

  const comparisonData = allReports.map(r => {
    const s = calculateFinancialSummary(r);
    return {
      name: formatMonthShort(r.period),
      Receita: s.totalReceived,
      Despesas: s.totalExpenses,
      Lucro: s.profit,
    };
  });

  const expenseData = [
    { name: 'Fixas', value: summary.totalFixas },
    { name: 'Variáveis', value: summary.totalVariaveis },
    { name: 'Pessoal', value: summary.totalPessoal },
    { name: 'Impostos', value: summary.totalImpostos },
  ].filter(d => d.value > 0);

  const kpis = [
    {
      label: 'Receita Total',
      value: formatCurrencyCompact(summary.totalReceived),
      icon: <DollarOutlined />,
      color: 'green',
      change: previous ? formatPercentage(growth.salesValueGrowthPercent) : null,
      positive: growth.salesValueGrowthPercent >= 0,
    },
    {
      label: 'Vendas',
      value: formatNumber(currentReport.sales.quantity),
      icon: <ShoppingCartOutlined />,
      color: 'blue',
      change: previous ? `${growth.salesQuantityGrowth >= 0 ? '+' : ''}${growth.salesQuantityGrowth}` : null,
      positive: growth.salesQuantityGrowth >= 0,
    },
    {
      label: 'Lucro',
      value: formatCurrencyCompact(summary.profit),
      icon: summary.profit >= 0 ? <RiseOutlined /> : <FallOutlined />,
      color: summary.profit >= 0 ? 'green' : 'red',
      change: `Margem ${summary.profitMargin.toFixed(1)}%`,
      positive: summary.profit >= 0,
    },
    {
      label: 'Ticket Médio',
      value: formatCurrencyCompact(summary.ticketMedio),
      icon: <PercentageOutlined />,
      color: 'purple',
      change: previous ? formatPercentage(growth.ticketMedioGrowthPercent) : null,
      positive: growth.ticketMedioGrowthPercent >= 0,
    },
    {
      label: 'Despesas Totais',
      value: formatCurrencyCompact(summary.totalExpenses),
      icon: <DollarOutlined />,
      color: 'red',
      change: null,
      positive: false,
    },
    {
      label: 'Custo Pessoal',
      value: `${summary.pessoalPercentage.toFixed(1)}%`,
      icon: <TeamOutlined />,
      color: summary.pessoalPercentage > 50 ? 'red' : 'yellow',
      change: summary.pessoalPercentage > 50 ? 'Acima do ideal' : 'Dentro do ideal',
      positive: summary.pessoalPercentage <= 50,
    },
  ];

  return (
    <div className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
        <Button 
          icon={<DownloadOutlined />} 
          onClick={() => downloadCSV(state)}
          style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-primary)', borderRadius: 8 }}
        >
          Exportar Dados (CSV)
        </Button>
      </div>

      {/* KPIs */}
      <div className="kpi-grid">
        {kpis.map(kpi => (
          <div key={kpi.label} className="kpi-card">
            <div className={`kpi-icon ${kpi.color}`}>{kpi.icon}</div>
            <div className="kpi-label">{kpi.label}</div>
            <div className="kpi-value">{kpi.value}</div>
            {kpi.change && (
              <div className={`kpi-change ${kpi.positive ? 'positive' : 'negative'}`}>
                {kpi.positive ? '▲' : '▼'} {kpi.change}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <div className="chart-container">
          <div className="chart-title">📈 Evolução do Faturamento</div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="name" tick={{ fill: '#94A3B8', fontSize: 12 }} />
              <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} tickFormatter={(v: number) => Math.abs(v) >= 1_000_000 ? `R$${(v / 1_000_000).toFixed(0)}M` : Math.abs(v) >= 1000 ? `R$${(v / 1000).toFixed(0)} Mil` : `R$${v}`} />
              <Tooltip formatter={(v: any) => formatCurrency(Number(v))} contentStyle={{ background: '#1B2A4A', border: 'none', borderRadius: 8, color: '#fff' }} />
              <Line type="monotone" dataKey="Faturamento" stroke="#00D4AA" strokeWidth={3} dot={{ fill: '#00D4AA', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <div className="chart-title">📊 Receita vs Despesas vs Lucro</div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="name" tick={{ fill: '#94A3B8', fontSize: 12 }} />
              <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} tickFormatter={(v: number) => Math.abs(v) >= 1_000_000 ? `R$${(v / 1_000_000).toFixed(0)}M` : Math.abs(v) >= 1000 ? `R$${(v / 1000).toFixed(0)} Mil` : `R$${v}`} />
              <Tooltip formatter={(v: any) => formatCurrency(Number(v))} contentStyle={{ background: '#1B2A4A', border: 'none', borderRadius: 8, color: '#fff' }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Receita" fill="#10B981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Despesas" fill="#EF4444" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Lucro" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <div className="chart-title">🍩 Distribuição de Despesas</div>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={expenseData} cx="50%" cy="50%" outerRadius={100} innerRadius={50} dataKey="value"
                label={({ name, percent }: any) => `${name}: ${(percent * 100).toFixed(0)}%`}>
                {expenseData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip formatter={(v: any) => formatCurrency(Number(v))} contentStyle={{ background: '#1B2A4A', border: 'none', borderRadius: 8, color: '#fff' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <div className="chart-title">💰 Fluxo de Caixa</div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={currentReport.cashFlow.map(cf => ({
              name: formatMonthShort(cf.month),
              Entradas: cf.entries,
              Saídas: cf.exits,
              Saldo: cf.balance,
            }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="name" tick={{ fill: '#94A3B8', fontSize: 12 }} />
              <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} tickFormatter={(v: number) => Math.abs(v) >= 1_000_000 ? `R$${(v / 1_000_000).toFixed(0)}M` : Math.abs(v) >= 1000 ? `R$${(v / 1000).toFixed(0)} Mil` : `R$${v}`} />
              <Tooltip formatter={(v: any) => formatCurrency(Number(v))} contentStyle={{ background: '#1B2A4A', border: 'none', borderRadius: 8, color: '#fff' }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Entradas" fill="#10B981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Saídas" fill="#EF4444" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Saldo" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
