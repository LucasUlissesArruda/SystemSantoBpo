// ==========================================
// SLIDE 3: ANÁLISE DE VENDAS (texto automático)
// ==========================================

import { useReport } from '../../context/ReportContext';
import { formatMonth } from '../../utils/formatters';
import { generateSalesAnalysis } from '../../utils/textGenerator';
import { FileTextOutlined } from '@ant-design/icons';

export default function SalesAnalysisSlide() {
  const { state, getPreviousReport } = useReport();
  const { currentReport } = state;
  const previous = getPreviousReport();
  const analysisText = generateSalesAnalysis(currentReport, previous);

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><FileTextOutlined /></div>
        <div className="slide-header-title">Análise de Vendas</div>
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
