// ==========================================
// SLIDE: DRE (Demonstração do Resultado do Exercício)
// ==========================================

import { useReport } from '../../context/ReportContext';
import { formatCurrency, formatPercentageClean, formatMonth } from '../../utils/formatters';
import { calculateFinancialSummary } from '../../utils/calculations';
import { FundProjectionScreenOutlined } from '@ant-design/icons';

export default function DRESlide() {
  const { state } = useReport();
  const { currentReport } = state;
  const summary = calculateFinancialSummary(currentReport);

  const receitaBruta = currentReport.sales.totalValue;
  const deducoes = summary.totalImpostos;
  const receitaLiquida = receitaBruta - deducoes;
  const custosVariaveis = summary.totalVariaveis;
  const margemContribuicao = receitaLiquida - custosVariaveis;
  const despesasFixas = summary.totalFixas;
  const despesasPessoal = summary.totalPessoal;
  const resultadoOperacional = margemContribuicao - despesasFixas - despesasPessoal;

  const getPercentage = (value: number) => {
    if (receitaBruta === 0) return '0%';
    return formatPercentageClean((value / receitaBruta) * 100, 1);
  };

  const DREItem = ({ label, value, isTotal = false, isNegative = false, color = '#4F4952' }: any) => (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: isTotal ? '14px 24px' : '10px 24px',
      borderBottom: isTotal ? 'none' : '1px solid rgba(79, 73, 82, 0.08)',
      background: isTotal ? (value >= 0 && label.includes('Resultado') ? 'rgba(45, 139, 95, 0.1)' : value < 0 && label.includes('Resultado') ? 'rgba(160, 16, 51, 0.1)' : 'rgba(157, 126, 82, 0.08)') : 'transparent',
      borderRadius: isTotal ? '8px' : '0',
      fontWeight: isTotal ? 700 : 500,
      color: isTotal && label.includes('Resultado') ? (value >= 0 ? '#2D8B5F' : '#A01033') : color,
      marginBottom: isTotal ? '8px' : '0'
    }}>
      <div style={{ flex: 2, display: 'flex', alignItems: 'center', gap: 8 }}>
        {isNegative && <span style={{ color: '#A01033', fontWeight: 800 }}>(-)</span>}
        {label}
      </div>
      <div style={{ flex: 1, textAlign: 'right', fontSize: isTotal ? 16 : 15 }}>
        {formatCurrency(value)}
      </div>
      <div style={{ width: 80, textAlign: 'right', color: '#A1978F', fontSize: 13, fontWeight: 500 }}>
        {getPercentage(value)}
      </div>
    </div>
  );

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><FundProjectionScreenOutlined /></div>
        <div className="slide-header-title">DRE - Demonstração do Resultado</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
      </div>
      <div className="slide-body" style={{ justifyContent: 'center' }}>
        
        <div style={{ 
          background: '#FAF8F5', 
          border: '1px solid rgba(79, 73, 82, 0.08)',
          borderRadius: 16,
          padding: '24px',
          width: '100%',
          maxWidth: 800,
          margin: '0 auto',
          boxShadow: '0 4px 24px rgba(79, 73, 82, 0.04)'
        }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 24px 12px', color: '#A1978F', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, borderBottom: '2px solid rgba(79, 73, 82, 0.08)', marginBottom: 8 }}>
            <div style={{ flex: 2 }}>Descrição</div>
            <div style={{ flex: 1, textAlign: 'right' }}>Valor (R$)</div>
            <div style={{ width: 80, textAlign: 'right' }}>AV %</div>
          </div>

          <DREItem label="Receita Bruta (Faturamento)" value={receitaBruta} isTotal={true} />
          <DREItem label="Impostos e Deduções" value={deducoes} isNegative={true} />
          
          <DREItem label="(=) Receita Líquida" value={receitaLiquida} isTotal={true} />
          <DREItem label="Custos e Despesas Variáveis" value={custosVariaveis} isNegative={true} />
          
          <DREItem label="(=) Margem de Contribuição" value={margemContribuicao} isTotal={true} />
          <DREItem label="Despesas Fixas" value={despesasFixas} isNegative={true} />
          <DREItem label="Despesas com Pessoal" value={despesasPessoal} isNegative={true} />
          
          <div style={{ marginTop: 16 }}>
            <DREItem label="(=) Resultado Operacional (Lucro/Prejuízo)" value={resultadoOperacional} isTotal={true} />
          </div>

        </div>

      </div>
    </div>
  );
}
