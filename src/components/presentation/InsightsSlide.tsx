import { useReport } from '../../context/ReportContext';
import { formatMonth } from '../../utils/formatters';
import { generateInsights } from '../../utils/textGenerator';
import { BulbOutlined } from '@ant-design/icons';

export default function InsightsSlide() {
  const { state, getPreviousReport } = useReport();
  const { currentReport } = state;
  const previous = getPreviousReport();
  const insights = generateInsights(currentReport, previous);

  return (
    <div className="slide slide-standard">
      <div className="slide-header">
        <div className="slide-header-icon"><BulbOutlined /></div>
        <div className="slide-header-title">Informações Finais e Recomendações</div>
        <div className="slide-header-badge">{formatMonth(currentReport.period)}</div>
      </div>
      <div className="slide-body">
        <div className="slide-insights-list">
          {insights.slice(0, 4).map((insight, i) => (
            <div key={i} className={`slide-insight-item ${insight.type}`}>
              <div className="slide-insight-title">{insight.title}</div>
              <div className="slide-insight-content">{insight.content}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
