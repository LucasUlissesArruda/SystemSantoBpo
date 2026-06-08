import { useReport } from '../../context/ReportContext';
import { generateClosingText } from '../../utils/textGenerator';

export default function ClosingSlide() {
  const { state } = useReport();
  const { company } = state;
  const closingText = generateClosingText(company.name);

  return (
    <div className="slide slide-closing">
      <div className="closing-title">Obrigado!</div>
      <div style={{ width: 60, height: 3, background: 'linear-gradient(90deg, #9D7E52, transparent)', marginBottom: 24 }} />
      <div className="closing-text">{closingText}</div>
      {company.contact && (
        <div className="closing-contact">
          {company.contact.email && (
            <div className="closing-contact-item">
              📧 <span>{company.contact.email}</span>
            </div>
          )}
          {company.contact.phone && (
            <div className="closing-contact-item">
              📞 <span>{company.contact.phone}</span>
            </div>
          )}
          {company.contact.address && (
            <div className="closing-contact-item">
              📍 <span>{company.contact.address}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
