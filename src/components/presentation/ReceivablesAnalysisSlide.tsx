// ==========================================
// SLIDE 7: ANÁLISE DE RECEBIMENTOS
// ==========================================

import { useReport } from '../../context/ReportContext';
import { formatMonth } from '../../utils/formatters';
import { generateReceivablesAnalysis } from '../../utils/textGenerator';
import { AuditOutlined } from '@ant-design/icons';

export default function ReceivablesAnalysisSlide() {
  const { state } = useReport();
  const { currentReport } = state;
  const analysisText = generateReceivablesAnalysis(currentReport);

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><AuditOutlined /></div>
        <div className="slide-header-title">Análise de Recebimentos</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
      </div>
      <div className="slide-body" style={{ justifyContent: 'center' }}>
        <div className="slide-analysis-text">
          {analysisText}
        </div>
      </div>
    </div>
  );
}
