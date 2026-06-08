import { useReport } from '../../context/ReportContext';
import { formatCurrency, formatMonth } from '../../utils/formatters';
import { SafetyCertificateOutlined } from '@ant-design/icons';
import { calculateFinancialSummary } from '../../utils/calculations';

export default function AdvancedMetricsSlide() {
  const { state } = useReport();
  const { currentReport } = state;
  const summary = calculateFinancialSummary(currentReport);

  const isProfitable = summary.marginOfSafety >= 0;

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><SafetyCertificateOutlined /></div>
        <div className="slide-header-title">Saúde e Sobrevivência Financeira</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
      </div>
      <div className="slide-body" style={{ justifyContent: 'center' }}>
        
        <div style={{ display: 'flex', gap: 24, width: '100%', maxWidth: 800, margin: '0 auto' }}>
          
          {/* Break-even & Margin of Safety */}
          <div style={{ flex: 1, background: '#FAF8F5', borderRadius: 16, padding: 32, border: '1px solid rgba(79, 73, 82, 0.08)' }}>
            <div style={{ fontSize: 13, color: '#A1978F', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Ponto de Equilíbrio</div>
            <div style={{ fontSize: 32, fontWeight: 800, color: '#4F4952', marginBottom: 24 }}>
              {formatCurrency(summary.breakEvenPoint)}
            </div>
            
            <div style={{ fontSize: 13, color: '#A1978F', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Margem de Segurança</div>
            <div style={{ fontSize: 32, fontWeight: 800, color: isProfitable ? '#2D8B5F' : '#A01033', marginBottom: 8 }}>
              {summary.marginOfSafety.toFixed(1)}%
            </div>
            <div style={{ fontSize: 14, color: '#6B636B', lineHeight: 1.5 }}>
              {isProfitable 
                ? 'O faturamento atual está acima do ponto de equilíbrio. Há folga financeira para operar sem prejuízo.' 
                : 'Atenção: O faturamento atual está abaixo do necessário para cobrir os custos e despesas fixas.'}
            </div>
          </div>

          {/* Runway / Sobrevivência */}
          <div style={{ flex: 1, background: '#FAF8F5', borderRadius: 16, padding: 32, border: '1px solid rgba(79, 73, 82, 0.08)' }}>
            <div style={{ fontSize: 13, color: '#A1978F', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Pista de Sobrevivência (Runway)</div>
            <div style={{ fontSize: 32, fontWeight: 800, color: summary.runwayMonths >= 6 ? '#2D8B5F' : summary.runwayMonths >= 3 ? '#9D7E52' : '#A01033', marginBottom: 24 }}>
              {summary.runwayMonths === 999 ? 'N/A' : `${summary.runwayMonths.toFixed(1)} meses`}
            </div>

            <div style={{ fontSize: 13, color: '#A1978F', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Saldo em Caixa Atual</div>
            <div style={{ fontSize: 32, fontWeight: 800, color: '#00339F', marginBottom: 8 }}>
              {formatCurrency(summary.totalBankBalance)}
            </div>
            <div style={{ fontSize: 14, color: '#6B636B', lineHeight: 1.5 }}>
              Tempo que a empresa consegue se manter apenas pagando os custos fixos caso o faturamento fosse a zero hoje, usando o saldo atual.
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
