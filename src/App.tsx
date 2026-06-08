import { useState } from 'react';
import { ConfigProvider, theme, Result, Button } from 'antd';
import ptBR from 'antd/locale/pt_BR';
import {
  EditOutlined, BarChartOutlined, PlayCircleOutlined,
  FileAddOutlined,
} from '@ant-design/icons';
import { ReportProvider, useReport, isReportReady } from './context/ReportContext';
import DataInputForm from './components/inputs/DataInputForm';
import DashboardView from './components/dashboard/DashboardView';
import PresentationViewer from './components/presentation/PresentationViewer';
import './index.css';
import './styles/presentation.css';

type Page = 'input' | 'dashboard' | 'presentation';

function EmptyState({ onGoToInput }: { onGoToInput: () => void }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <Result
        icon={<FileAddOutlined style={{ color: 'var(--accent)', fontSize: 64 }} />}
        title={<span style={{ color: 'var(--text-primary)', fontSize: 22 }}>Nenhum dado preenchido</span>}
        subTitle={
          <span style={{ color: 'var(--text-secondary)', fontSize: 15 }}>
            Preencha os dados financeiros na aba "Dados" para visualizar o dashboard e gerar a apresentação.
          </span>
        }
        extra={
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={onGoToInput}
            style={{
              background: 'linear-gradient(135deg, #9D7E52, #B8944F)',
              border: 'none',
              fontWeight: 600,
              borderRadius: 10,
              height: 44,
              fontSize: 15,
              padding: '0 32px',
              color: '#FFFFFF',
            }}
          >
            Preencher Dados
          </Button>
        }
        style={{
          background: 'var(--bg-card)',
          borderRadius: 16,
          border: '1px solid var(--border)',
          padding: '48px',
          maxWidth: 520,
        }}
      />
    </div>
  );
}

function AppContent() {
  const [page, setPage] = useState<Page>('input');
  const { state } = useReport();
  const hasData = isReportReady(state);

  const navItems: { key: Page; label: string; icon: React.ReactNode }[] = [
    { key: 'input', label: 'Dados', icon: <EditOutlined /> },
    { key: 'dashboard', label: 'Dashboard', icon: <BarChartOutlined /> },
    { key: 'presentation', label: 'Apresentação', icon: <PlayCircleOutlined /> },
  ];

  return (
    <div className="app-layout">
      {/* Header */}
      <header className="app-header">
        <div className="app-logo">
          <div className="app-logo-icon">S</div>
          <div className="app-logo-text">
            Santo<span>BPO</span>
          </div>
        </div>
        <nav className="app-nav">
          {navItems.map(item => (
            <button
              key={item.key}
              className={`app-nav-btn ${page === item.key ? 'active' : ''}`}
              onClick={() => setPage(item.key)}
            >
              {item.icon}
              {item.label}
              {!hasData && item.key !== 'input' && (
                <span style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: 'var(--text-muted)', display: 'inline-block',
                  marginLeft: 4,
                }} />
              )}
            </button>
          ))}
        </nav>
      </header>

      {/* Content */}
      <main className="app-content">
        {page === 'input' && (
          <div>
            <div className="page-header">
              <h1 className="page-title">Inserir Dados</h1>
              <p className="page-subtitle">
                Preencha os dados financeiros para gerar a apresentação automaticamente
              </p>
            </div>
            <DataInputForm onComplete={() => setPage('presentation')} />
          </div>
        )}

        {page === 'dashboard' && (
          <div>
            <div className="page-header">
              <h1 className="page-title">Dashboard</h1>
              <p className="page-subtitle">
                Visão geral dos indicadores financeiros e gráficos comparativos
              </p>
            </div>
            {hasData ? <DashboardView /> : <EmptyState onGoToInput={() => setPage('input')} />}
          </div>
        )}

        {page === 'presentation' && (
          <div>
            <div className="page-header">
              <h1 className="page-title">Apresentação</h1>
              <p className="page-subtitle">
                Visualize e exporte a apresentação de resultados em PDF
              </p>
            </div>
            {hasData ? <PresentationViewer /> : <EmptyState onGoToInput={() => setPage('input')} />}
          </div>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ConfigProvider
      locale={ptBR}
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#9D7E52',
          fontFamily: "'Inter', sans-serif",
          borderRadius: 10,
          colorBgContainer: '#FFFFFF',
          colorBgElevated: '#FAF8F5',
          colorBorder: 'rgba(79, 73, 82, 0.12)',
          colorText: '#4F4952',
          colorTextSecondary: '#A1978F',
        },
      }}
    >
      <ReportProvider>
        <AppContent />
      </ReportProvider>
    </ConfigProvider>
  );
}
