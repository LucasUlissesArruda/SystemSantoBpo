import { useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Button, Select, Space } from 'antd';
import { FilePdfOutlined, LeftOutlined, RightOutlined, ExpandOutlined } from '@ant-design/icons';
import { useReport } from '../../context/ReportContext';
import { TEMPLATES } from '../../utils/templateManager';
import CoverSlide from './CoverSlide';
import SalesSlide from './SalesSlide';
import SalesAnalysisSlide from './SalesAnalysisSlide';
import SalesComparisonSlide from './SalesComparisonSlide';
import TicketMedioSlide from './TicketMedioSlide';
import ReceivablesSlide from './ReceivablesSlide';
import ReceivablesAnalysisSlide from './ReceivablesAnalysisSlide';
import ExpensesSlide from './ExpensesSlide';
import ExpensesChartSlide from './ExpensesChartSlide';
import BankResultsSlide from './BankResultsSlide';
import CashFlowSlide from './CashFlowSlide';
import DRESlide from './DRESlide';
import BudgetSlide from './BudgetSlide';
import ABCCurveSlide from './ABCCurveSlide';
import AdvancedMetricsSlide from './AdvancedMetricsSlide';
import ExecutiveSummarySlide from './ExecutiveSummarySlide';
import FinancialSummarySlide from './FinancialSummarySlide';
import InsightsSlide from './InsightsSlide';
import FutureExpensesSlide from './FutureExpensesSlide';
import ClosingSlide from './ClosingSlide';

const SLIDES = [
  { id: 'cover', label: 'Capa', Component: CoverSlide },
  { id: 'sales', label: 'Vendas', Component: SalesSlide },
  { id: 'sales-analysis', label: 'Análise de Vendas', Component: SalesAnalysisSlide },
  { id: 'sales-comparison', label: 'Comparativo', Component: SalesComparisonSlide },
  { id: 'ticket', label: 'Ticket Médio', Component: TicketMedioSlide },
  { id: 'receivables', label: 'Recebimentos', Component: ReceivablesSlide },
  { id: 'receivables-analysis', label: 'Análise Recebimentos', Component: ReceivablesAnalysisSlide },
  { id: 'expenses', label: 'Despesas', Component: ExpensesSlide },
  { id: 'expenses-chart', label: 'Distribuição Despesas', Component: ExpensesChartSlide },
  { id: 'abc-curve', label: 'Curva ABC', Component: ABCCurveSlide },
  { id: 'bank', label: 'Resultado por Conta', Component: BankResultsSlide },
  { id: 'cashflow', label: 'Fluxo de Caixa', Component: CashFlowSlide },
  { id: 'dre', label: 'DRE - Demonstração do Resultado', Component: DRESlide },
  { id: 'budget', label: 'Orçado vs Realizado', Component: BudgetSlide },
  { id: 'advanced-metrics', label: 'Saúde Financeira', Component: AdvancedMetricsSlide },
  { id: 'summary', label: 'Resumo Financeiro', Component: FinancialSummarySlide },
  { id: 'executive', label: 'Resumo Executivo', Component: ExecutiveSummarySlide },
  { id: 'insights', label: 'Insights', Component: InsightsSlide },
  { id: 'future', label: 'Previsões', Component: FutureExpensesSlide },
  { id: 'closing', label: 'Encerramento', Component: ClosingSlide },
];

export default function PresentationViewer() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single');
  const printRef = useRef<HTMLDivElement>(null);
  const { state, setTemplate } = useReport();
  const hasCustomBg = !!state.template.customBackground || !!state.template.customCoverBackground;

  const handlePrint = useReactToPrint({ contentRef: printRef });

  const prev = () => setCurrentSlide(i => Math.max(0, i - 1));
  const next = () => setCurrentSlide(i => Math.min(SLIDES.length - 1, i + 1));

  return (
    <div>
      {/* Estilos dinâmicos do Template */}
      <style>
        {`
          :root {
            --t-primary: ${state.template.primaryColor};
            --t-secondary: ${state.template.secondaryColor};
            --t-accent: ${state.template.accentColor};
            --t-bg: ${state.template.backgroundColor};
            --t-text: ${state.template.textColor};
          }

          /* --- APLICAÇÃO GERAL DE CORES DO TEMA --- */
          .slide, .slide-standard, .slide-cover, .slide-closing {
            background-color: var(--t-bg) !important;
            color: var(--t-text) !important;
          }
          
          /* Headers e capas recebem os gradientes primários */
          .slide-header, .slide-cover, .slide-closing {
            background: linear-gradient(135deg, var(--t-primary) 0%, var(--t-secondary) 100%) !important;
          }
          
          /* Forçar cor do texto */
          .slide-cover .cover-title,
          .slide-header-title,
          .big-number-value,
          .slide-expense-category-total,
          .slide-receivable-value,
          .slide-future-value,
          .summary-card-value,
          .slide-bank-table tfoot td,
          .slide-closing .closing-title,
          .slide-chart-cell-title,
          .slide-expense-category-title,
          .slide-bank-table tbody td,
          .slide-analysis-text {
            color: var(--t-text) !important;
          }

          /* Textos secundários */
          .slide-cover .cover-subtitle,
          .slide-expense-item-desc,
          .slide-future-desc,
          .slide-receivable-desc,
          .slide-closing .closing-text,
          .big-number-label,
          .summary-card-label {
            color: var(--t-text) !important;
            opacity: 0.7 !important;
          }

          /* Insights mantêm fundo claro */
          .slide-insight-title {
            color: #4F4952 !important;
          }
          .slide-insight-content {
            color: #6B636B !important;
          }

          /* Headers: SEMPRE branco sobre primário */
          .slide-cover .cover-title,
          .slide-header-title,
          .slide-closing .closing-title {
            color: #FFFFFF !important;
          }
          .slide-cover .cover-subtitle,
          .slide-closing .closing-text {
            color: rgba(255,255,255,0.75) !important;
          }

          /* Destaques (Accent = Dourado) */
          .slide-cover .cover-period,
          .slide-cover .company-logo,
          .slide-header-icon,
          .big-number-change.positive,
          .value-positive,
          .summary-card-value.profit {
            color: var(--t-accent) !important;
            border-color: var(--t-accent) !important;
          }
          .slide-cover .cover-line,
          .slide-closing .closing-line {
            background: linear-gradient(90deg, var(--t-accent), transparent) !important;
          }
          .slide-cover .cover-period,
          .slide-closing .closing-period {
            background: rgba(0,0,0,0.1) !important;
          }

          /* Tabelas */
          .slide-bank-table thead th {
            background: var(--t-primary) !important;
            color: #FFFFFF !important;
          }

          /* Cards (Tema Claro/Escuro) */
          .big-number-card, .slide-analysis-text, .slide-expense-category, .slide-receivable-item, .slide-future-item, .slide-summary-card {
            background: ${state.template.textColor === '#FFFFFF' ? 'rgba(255,255,255,0.05)' : '#FAF8F5'} !important;
            border-color: ${state.template.textColor === '#FFFFFF' ? 'rgba(255,255,255,0.1)' : 'rgba(79,73,82,0.08)'} !important;
          }
          .slide-analysis-text {
            border-left-color: var(--t-accent) !important;
          }
          .big-number-card.highlight, .slide-summary-card.profit {
            background: ${state.template.textColor === '#FFFFFF' ? 'rgba(255,255,255,0.1)' : 'var(--t-primary)'} !important;
          }
          .big-number-card.highlight .big-number-label,
          .big-number-card.highlight .big-number-value,
          .slide-summary-card.profit .summary-card-label,
          .slide-summary-card.profit .summary-card-value {
             color: ${state.template.textColor === '#FFFFFF' ? 'var(--t-text)' : '#FFFFFF'} !important;
          }
          .big-number-card.highlight .big-number-value,
          .slide-summary-card.profit .summary-card-value {
             color: ${state.template.textColor === '#FFFFFF' ? 'var(--t-accent)' : '#E6C8A1'} !important;
          }

          /* --- OVERRIDES QUANDO TEM CUSTOM BACKGROUND --- */
          ${hasCustomBg ? `
            .slide, .slide-standard, .slide-cover, .slide-closing, .slide-header {
              background-color: transparent !important;
              background-image: ${state.template.customBackground ? `url(${state.template.customBackground})` : 'none'} !important;
              background-size: cover !important;
              background-position: center !important;
              background-repeat: no-repeat !important;
            }
            .slide.slide-cover, .slide.slide-closing {
              background-image: ${state.template.customCoverBackground ? `url(${state.template.customCoverBackground})` : (state.template.customBackground ? `url(${state.template.customBackground})` : 'none')} !important;
            }
            
            .slide-header {
              background: rgba(0,0,0,0.05) !important;
              border-bottom: 1px solid rgba(0,0,0,0.1) !important;
            }
            .big-number-card, .slide-analysis-text, .slide-expense-category, .slide-receivable-item, .slide-future-item {
              background: rgba(0,0,0,0.02) !important;
              backdrop-filter: blur(2px) !important;
              border: 1px solid rgba(0,0,0,0.05) !important;
            }
            .big-number-card.highlight {
              background: rgba(0,0,0,0.05) !important;
            }
            .slide-bank-table thead th {
              background: rgba(0,0,0,0.1) !important;
              color: var(--t-text) !important;
            }

            .slide-cover .cover-title,
            .slide-header-title,
            .slide-closing .closing-title {
              color: var(--t-text) !important;
            }
            .slide-cover .cover-subtitle,
            .slide-closing .closing-text {
              color: var(--t-text) !important;
              opacity: 0.8 !important;
            }
          ` : ''}
        `}
      </style>

      {/* Toolbar */}
      <div className="presentation-toolbar no-print">
        <Space>
          <Select
            defaultValue="brand-corporativo"
            style={{ width: 200 }}
            onChange={(id) => {
              const t = TEMPLATES.find(t => t.id === id);
              if (t) setTemplate(t);
            }}
            options={TEMPLATES.map(t => ({ label: t.name, value: t.id }))}
          />
          <Button
            icon={<ExpandOutlined />}
            onClick={() => setViewMode(v => v === 'single' ? 'all' : 'single')}
          >
            {viewMode === 'single' ? 'Ver Todos' : 'Slide Único'}
          </Button>
        </Space>
        <Button
          type="primary"
          icon={<FilePdfOutlined />}
          onClick={() => handlePrint()}
          style={{
            background: 'linear-gradient(135deg, #9D7E52 0%, #B8944F 100%)',
            border: 'none',
            fontWeight: 600,
            height: 40,
            borderRadius: 10,
            color: '#FFFFFF',
          }}
        >
          Exportar PDF
        </Button>
      </div>

      {/* Navigation (single mode) */}
      {viewMode === 'single' && (
        <div className="slide-navigation no-print">
          <button className="slide-nav-btn" onClick={prev} disabled={currentSlide === 0}>
            <LeftOutlined />
          </button>
          <div className="slide-nav-counter">
            {currentSlide + 1} / {SLIDES.length}
          </div>
          <button className="slide-nav-btn" onClick={next} disabled={currentSlide === SLIDES.length - 1}>
            <RightOutlined />
          </button>
          <Select
            value={currentSlide}
            onChange={setCurrentSlide}
            style={{ width: 200, marginLeft: 16 }}
            options={SLIDES.map((s, i) => ({ label: `${i + 1}. ${s.label}`, value: i }))}
          />
        </div>
      )}

      {/* Single slide view */}
      {viewMode === 'single' && (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 40px' }}>
          {(() => {
            const { Component } = SLIDES[currentSlide];
            return <Component />;
          })()}
        </div>
      )}

      {/* All slides (printable) */}
      <div
        ref={printRef}
        className="presentation-wrapper"
        style={viewMode === 'single' ? { position: 'absolute', left: '-9999px', top: 0 } : {}}
      >
        {SLIDES.map(({ id, Component }) => (
          <Component key={id} />
        ))}
      </div>
    </div>
  );
}
