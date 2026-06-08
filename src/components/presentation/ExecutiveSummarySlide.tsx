import { useReport } from '../../context/ReportContext';
import { formatMonth } from '../../utils/formatters';
import { ExperimentOutlined } from '@ant-design/icons';

export default function ExecutiveSummarySlide() {
  const { state } = useReport();
  const { currentReport, company } = state;
  const summaryText = currentReport.executiveSummary;

  if (!summaryText) return null;

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><ExperimentOutlined /></div>
        <div className="slide-header-title">Resumo Executivo BPO</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
      </div>
      <div className="slide-body" style={{ justifyContent: 'center' }}>
        <div style={{ 
          background: '#FFFFFF', 
          borderRadius: 16, 
          padding: 40, 
          boxShadow: '0 8px 32px rgba(79, 73, 82, 0.08)',
          border: '1px solid rgba(157, 126, 82, 0.2)',
          width: '100%', 
          maxWidth: 800, 
          margin: '0 auto',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decoração sutil */}
          <div style={{ position: 'absolute', top: 0, left: 0, width: 6, height: '100%', background: 'linear-gradient(180deg, #9D7E52, #E6C8A1)' }} />
          
          <div style={{ fontSize: 18, lineHeight: 1.8, color: '#4F4952', whiteSpace: 'pre-line', textAlign: 'justify' }}>
            {summaryText}
          </div>
          
          <div style={{ marginTop: 40, paddingTop: 24, borderTop: '1px solid rgba(79, 73, 82, 0.1)', display: 'flex', alignItems: 'center', gap: 16 }}>
            {company.logo ? (
              <img src={company.logo} alt="Logo" style={{ height: 40, objectFit: 'contain' }} />
            ) : (
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#4F4952', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
                {company.name.charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#4F4952' }}>Equipe de BPO Financeiro</div>
              <div style={{ fontSize: 13, color: '#A1978F' }}>Análise elaborada para {company.name}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
