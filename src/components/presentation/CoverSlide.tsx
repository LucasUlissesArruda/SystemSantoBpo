// ==========================================
// SLIDE 1: CAPA
// ==========================================

import { useReport } from '../../context/ReportContext';
import { formatMonthYear } from '../../utils/formatters';

export default function CoverSlide() {
  const { state } = useReport();
  const { company, currentReport } = state;

  const initials = company.name
    .split(' ')
    .map(w => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="slide slide-cover">
      <div className="company-logo">
        {company.logo ? (
          <img src={company.logo} alt={company.name} style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 16 }} />
        ) : (
          initials
        )}
      </div>
      <div className="cover-title">{company.name}</div>
      <div className="cover-line" />
      <div className="cover-subtitle">Relatório de Resultados</div>
      <div className="cover-period">{formatMonthYear(currentReport.period)}</div>
    </div>
  );
}
