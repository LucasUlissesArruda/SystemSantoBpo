import { useState, useEffect } from 'react';
import {
  Form, Input, Button, Steps, Space, DatePicker, message,
  Divider, Row, Col, Upload, Alert, Popconfirm,
} from 'antd';
import {
  PlusOutlined, DeleteOutlined, BankOutlined, DollarOutlined,
  TeamOutlined, UploadOutlined, SaveOutlined, ExperimentOutlined,
  ClearOutlined,
} from '@ant-design/icons';
import { useReport } from '../../context/ReportContext';
import type { MonthlyReport, ReceivableItem, BankAccount, FutureExpense, CashFlowEntry } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import { SAMPLE_COMPANY, SAMPLE_CURRENT_REPORT, SAMPLE_PREVIOUS_REPORT } from '../../utils/sampleData';
import { maskCPFCNPJ, maskPhone, parseBRL, formatBRL } from '../../utils/masks';
import ExpenseListCard from './ExpenseListCard';
import MoneyInput from './MoneyInput';
import dayjs from 'dayjs';
import 'dayjs/locale/pt-br';



let idCounter = 0;
const newId = () => `item-${Date.now()}-${idCounter++}`;

export default function DataInputForm({ onComplete }: { onComplete?: () => void }) {
  const { state, setCompany, setCurrentReport, addHistoricalReport, resetState, setTemplate } = useReport();
  const [step, setStep] = useState(0);
  const [companyForm] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();

  // ---- Local state — strings para digitação fluida ----
  const [period, setPeriod] = useState(state.currentReport.period);
  const [salesQtyStr, setSalesQtyStr] = useState(state.currentReport.sales.quantity ? String(state.currentReport.sales.quantity) : '');
  const [salesValue, setSalesValue] = useState(state.currentReport.sales.totalValue || 0);
  const [receivables, setReceivables] = useState<ReceivableItem[]>(state.currentReport.receivables);
  const [fixas, setFixas] = useState(state.currentReport.expenses.fixas);
  const [variaveis, setVariaveis] = useState(state.currentReport.expenses.variaveis);
  const [pessoal, setPessoal] = useState(state.currentReport.expenses.pessoal);
  const [impostos, setImpostos] = useState(state.currentReport.expenses.impostos);
  const [banks, setBanks] = useState<BankAccount[]>(state.currentReport.bankAccounts);
  const [cashFlow, setCashFlow] = useState<CashFlowEntry[]>(state.currentReport.cashFlow);
  const [futureExpenses, setFutureExpenses] = useState<FutureExpense[]>(state.currentReport.futureExpenses);

  const [budgetRevenue, setBudgetRevenue] = useState(state.currentReport.budget?.revenue || 0);
  const [budgetExpenses, setBudgetExpenses] = useState(state.currentReport.budget?.expenses || 0);
  const [executiveSummary, setExecutiveSummary] = useState(state.currentReport.executiveSummary || '');

  // ---- Auto-Save & Real-time Preview ----
  useEffect(() => {
    const report: MonthlyReport = {
      id: `report-${period || 'draft'}`,
      period,
      sales: { quantity: parseInt(salesQtyStr, 10) || 0, totalValue: salesValue },
      receivables,
      expenses: { fixas, variaveis, pessoal, impostos },
      bankAccounts: banks,
      cashFlow,
      futureExpenses,
      budget: { revenue: budgetRevenue, expenses: budgetExpenses },
      executiveSummary,
    };
    setCurrentReport(report);
  }, [
    period, salesQtyStr, salesValue, receivables,
    fixas, variaveis, pessoal, impostos,
    banks, cashFlow, futureExpenses,
    budgetRevenue, budgetExpenses, executiveSummary,
    setCurrentReport
  ]);

  // ---- Helpers ----
  const addItem = <T extends { id: string }>(
    list: T[],
    setList: React.Dispatch<React.SetStateAction<T[]>>,
    template: Omit<T, 'id'>
  ) => {
    setList([...list, { id: newId(), ...template } as T]);
  };

  const removeItem = <T extends { id: string }>(
    list: T[],
    setList: React.Dispatch<React.SetStateAction<T[]>>,
    id: string
  ) => {
    setList(list.filter(i => i.id !== id));
  };

  const updateItem = <T extends { id: string }>(
    list: T[],
    setList: React.Dispatch<React.SetStateAction<T[]>>,
    id: string,
    field: keyof T,
    value: unknown
  ) => {
    setList(list.map(i => i.id === id ? { ...i, [field]: value } : i));
  };

  const sumItems = (items: { value: number }[]) =>
    items.reduce((a, b) => a + (b.value || 0), 0);

  // ---- Carregar dados de exemplo apenas da aba atual ----
  const loadCurrentStepSampleData = () => {
    if (step === 0) {
      setCompany(SAMPLE_COMPANY);
      companyForm.setFieldsValue(SAMPLE_COMPANY);
      messageApi.success('Exemplo de empresa carregado.');
    } else if (step === 1) {
      setPeriod(SAMPLE_CURRENT_REPORT.period);
      setSalesQtyStr(String(SAMPLE_CURRENT_REPORT.sales.quantity));
      setSalesValue(SAMPLE_CURRENT_REPORT.sales.totalValue);
      setReceivables([...SAMPLE_CURRENT_REPORT.receivables]);
      setBudgetRevenue(SAMPLE_CURRENT_REPORT.budget?.revenue || 0);
      setBudgetExpenses(SAMPLE_CURRENT_REPORT.budget?.expenses || 0);
      if (state.historicalReports.length === 0) {
        addHistoricalReport(SAMPLE_PREVIOUS_REPORT);
      }
      messageApi.success('Exemplo de vendas e recebimentos carregado.');
    } else if (step === 2) {
      setFixas([...SAMPLE_CURRENT_REPORT.expenses.fixas]);
      setVariaveis([...SAMPLE_CURRENT_REPORT.expenses.variaveis]);
      setPessoal([...SAMPLE_CURRENT_REPORT.expenses.pessoal]);
      setImpostos([...SAMPLE_CURRENT_REPORT.expenses.impostos]);
      messageApi.success('Exemplo de despesas carregado.');
    } else if (step === 3) {
      setBanks([...SAMPLE_CURRENT_REPORT.bankAccounts]);
      setCashFlow([...SAMPLE_CURRENT_REPORT.cashFlow]);
      setFutureExpenses([...SAMPLE_CURRENT_REPORT.futureExpenses]);
      messageApi.success('Exemplo de fluxo de caixa carregado.');
    } else if (step === 4) {
      setExecutiveSummary(SAMPLE_CURRENT_REPORT.executiveSummary || '');
      messageApi.success('Exemplo de parecer carregado.');
    }
  };

  // ---- Limpar apenas o step atual ----
  const clearCurrentStep = () => {
    if (step === 0) {
      companyForm.resetFields();
      setCompany({ name: '', cnpj: '', sector: '', contact: { phone: '', email: '', address: '' } });
      messageApi.info('Dados da empresa limpos.');
    } else if (step === 1) {
      setPeriod('');
      setSalesQtyStr('');
      setSalesValue(0);
      setReceivables([]);
      setBudgetRevenue(0);
      setBudgetExpenses(0);
      messageApi.info('Dados de vendas e recebimentos limpos.');
    } else if (step === 2) {
      setFixas([]);
      setVariaveis([]);
      setPessoal([]);
      setImpostos([]);
      messageApi.info('Despesas limpas.');
    } else if (step === 3) {
      setBanks([]);
      setCashFlow([]);
      setFutureExpenses([]);
      messageApi.info('Bancos e fluxo de caixa limpos.');
    } else if (step === 4) {
      setExecutiveSummary('');
      messageApi.info('Parecer limpo.');
    }

  };

  // ---- Limpar TUDO (todas as etapas) ----
  const clearAll = () => {
    resetState();
    companyForm.resetFields();
    setPeriod('');
    setSalesQtyStr('');
    setSalesValue(0);
    setReceivables([]);
    setFixas([]);
    setVariaveis([]);
    setPessoal([]);
    setImpostos([]);
    setBanks([]);
    setCashFlow([]);
    setFutureExpenses([]);
    setBudgetRevenue(0);
    setBudgetExpenses(0);
    setExecutiveSummary('');

    setStep(0);
    messageApi.info('Todos os dados foram limpos.');
  };



  // ---- Validação antes de salvar ----
  const validateData = (): string | null => {
    if (!state.company.name || state.company.name.trim().length === 0) {
      return 'Preencha o nome da empresa na aba "Empresa".';
    }
    if (!period || period.length === 0) {
      return 'Selecione o período (mês/ano) na aba "Vendas & Recebimentos".';
    }
    const qty = parseInt(salesQtyStr, 10) || 0;
    if (qty <= 0 && salesValue <= 0) {
      return 'Preencha pelo menos a quantidade ou valor das vendas.';
    }
    return null;
  };

  // ---- Save handler ----
  const handleSave = () => {
    const error = validateData();
    if (error) {
      messageApi.error(error);
      return;
    }

    const report: MonthlyReport = {
      id: `report-${period}`,
      period,
      sales: { quantity: parseInt(salesQtyStr, 10) || 0, totalValue: salesValue },
      receivables,
      expenses: { fixas, variaveis, pessoal, impostos },
      bankAccounts: banks,
      cashFlow,
      futureExpenses,
      budget: { revenue: budgetRevenue, expenses: budgetExpenses },
      executiveSummary,
    };
    setCurrentReport(report);
    addHistoricalReport(report);
    messageApi.success('Mês consolidado no histórico! Relatórios completos.');
    if (onComplete) onComplete();
  };

  // ---- Steps Content ----
  const steps = [
    {
      title: 'Empresa',
      content: (
        <div className="glass-card fade-in">
          <div className="glass-card-title">
            <div className="icon"><TeamOutlined /></div>
            Dados da Empresa
          </div>
          <Form form={companyForm} layout="vertical" initialValues={state.company} className="dark-form">
            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item label="Nome da Empresa" name="name" rules={[{ required: true, message: 'Campo obrigatório' }]}>
                  <Input placeholder="Digite o nome da empresa" onChange={e => setCompany({ ...state.company, name: e.target.value })} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item label="CNPJ ou CPF" name="cnpj">
                  <Input placeholder="00.000.000/0001-00" maxLength={18} onChange={e => {
                    const masked = maskCPFCNPJ(e.target.value);
                    companyForm.setFieldValue('cnpj', masked);
                    setCompany({ ...state.company, cnpj: masked });
                  }} />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col xs={24} sm={12} md={8}>
                <Form.Item label="Setor" name="sector">
                  <Input placeholder="Ex: Serviços, Comércio..." onChange={e => setCompany({ ...state.company, sector: e.target.value })} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Form.Item label="Telefone" name={['contact', 'phone']}>
                  <Input placeholder="(00) 00000-0000" maxLength={15} onChange={e => {
                    const masked = maskPhone(e.target.value);
                    companyForm.setFieldValue(['contact', 'phone'], masked);
                    setCompany({ ...state.company, contact: { ...state.company.contact, phone: masked } });
                  }} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={8}>
                <Form.Item label="E-mail" name={['contact', 'email']} rules={[{ type: 'email', message: 'E-mail inválido' }]}>
                  <Input placeholder="contato@empresa.com" onChange={e => setCompany({ ...state.company, contact: { ...state.company.contact, email: e.target.value } })} />
                </Form.Item>
              </Col>
            </Row>

          </Form>
        </div>
      ),
    },
    {
      title: 'Vendas & Recebimentos',
      content: (
        <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="glass-card">
            <div className="glass-card-title">
              <div className="icon"><DollarOutlined /></div>
              Vendas do Período
            </div>
            <div className="dark-form">
              <Row gutter={16}>
                <Col xs={24} sm={12} md={8}>
                  <div style={{ marginBottom: 8, color: 'var(--text-secondary)', fontSize: 13, fontWeight: 500 }}>Período *</div>
                  <DatePicker
                    picker="month"
                    value={period ? dayjs(period, 'YYYY-MM') : null}
                    onChange={(d) => d && setPeriod(d.format('YYYY-MM'))}
                    format="MMMM/YYYY"
                    placeholder="Selecione o mês"
                    style={{ width: '100%' }}
                  />
                  {period && (
                    <div style={{ marginTop: 6, fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>
                      {dayjs(period, 'YYYY-MM').locale('pt-br').format('MMMM [de] YYYY').replace(/^./, c => c.toUpperCase())}
                    </div>
                  )}
                </Col>
                <Col xs={24} sm={12} md={8}>
                  <div style={{ marginBottom: 8, color: 'var(--text-secondary)', fontSize: 13, fontWeight: 500 }}>Quantidade de Vendas *</div>
                  <Input
                    value={salesQtyStr}
                    placeholder="Ex: 341"
                    style={{ width: '100%' }}
                    onChange={e => {
                      const v = e.target.value.replace(/[^0-9]/g, '');
                      setSalesQtyStr(v);
                    }}
                  />
                </Col>
                <Col xs={24} sm={12} md={8}>
                  <div style={{ marginBottom: 8, color: 'var(--text-secondary)', fontSize: 13, fontWeight: 500 }}>Valor Total Vendido *</div>
                  <MoneyInput
                    value={salesValue}
                    onChange={v => setSalesValue(v)}
                    style={{ width: '100%' }}
                  />
                </Col>
              </Row>
              <Divider style={{ borderColor: 'rgba(255,255,255,0.05)' }} />
              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <div style={{ marginBottom: 8, color: 'var(--text-secondary)', fontSize: 13, fontWeight: 500 }}>Meta de Vendas (Orçamento)</div>
                  <MoneyInput
                    value={budgetRevenue}
                    onChange={v => setBudgetRevenue(v)}
                    style={{ width: '100%' }}
                  />
                </Col>
                <Col xs={24} sm={12}>
                  <div style={{ marginBottom: 8, color: 'var(--text-secondary)', fontSize: 13, fontWeight: 500 }}>Teto de Despesas (Orçamento)</div>
                  <MoneyInput
                    value={budgetExpenses}
                    onChange={v => setBudgetExpenses(v)}
                    style={{ width: '100%' }}
                  />
                </Col>
              </Row>
            </div>
          </div>

          <div className="glass-card">
            <div className="glass-card-title">
              <div className="icon"><BankOutlined /></div>
              Recebimentos
            </div>
            <div className="dark-form">
              {receivables.length === 0 && (
                <div style={{ color: 'var(--text-muted)', fontSize: 13, textAlign: 'center', padding: '12px 0' }}>
                  Nenhum recebimento cadastrado. Adicione abaixo.
                </div>
              )}
              {receivables.map(item => (
                <Row key={item.id} gutter={8} style={{ marginBottom: 8 }}>
                  <Col flex="1">
                    <Input value={item.description} placeholder="Ex: Serviços Prestados" onChange={e => updateItem(receivables, setReceivables, item.id, 'description', e.target.value)} />
                  </Col>
                  <Col flex="180px">
                    <MoneyInput
                      value={item.value}
                      style={{ width: '100%' }}
                      onChange={v => updateItem(receivables, setReceivables, item.id, 'value', v)}
                    />
                  </Col>
                  <Col>
                    <Button icon={<DeleteOutlined />} danger onClick={() => removeItem(receivables, setReceivables, item.id)} />
                  </Col>
                </Row>
              ))}
              <Button type="dashed" block icon={<PlusOutlined />} onClick={() => addItem(receivables, setReceivables, { description: '', value: 0 })} style={{ marginTop: 8 }}>
                Adicionar Recebimento
              </Button>
              {receivables.length > 0 && (
                <>
                  <Divider style={{ borderColor: 'var(--border)' }} />
                  <div style={{ textAlign: 'right', fontSize: 16, fontWeight: 700, color: 'var(--accent)' }}>
                    Total: {formatCurrency(sumItems(receivables))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Despesas',
      content: (
        <div className="fade-in dark-form" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <ExpenseListCard title="💼 Despesas Fixas" items={fixas} onChange={setFixas} color="#3B82F6" />
          <ExpenseListCard title="📊 Despesas Variáveis" items={variaveis} onChange={setVariaveis} color="#F59E0B" />
          <ExpenseListCard title="👥 Despesas com Pessoal" items={pessoal} onChange={setPessoal} color="#EF4444" />
          <ExpenseListCard title="🏛️ Impostos e Taxas" items={impostos} onChange={setImpostos} color="#8B5CF6" />
        </div>
      ),
    },
    {
      title: 'Bancos & Fluxo',
      content: (
        <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="glass-card">
            <div className="glass-card-title">
              <div className="icon"><BankOutlined /></div>
              Contas Bancárias
            </div>
            <div className="dark-form">
              {banks.length === 0 && (
                <div style={{ color: 'var(--text-muted)', fontSize: 13, textAlign: 'center', padding: '12px 0' }}>
                  Nenhuma conta cadastrada. Adicione abaixo.
                </div>
              )}
              {banks.map(bank => (
                <Row key={bank.id} gutter={8} style={{ marginBottom: 8 }}>
                  <Col flex="1">
                    <Input value={bank.bank} placeholder="Nome do banco" onChange={e => updateItem(banks, setBanks, bank.id, 'bank', e.target.value)} />
                  </Col>
                  <Col flex="150px">
                    <MoneyInput value={bank.entries} style={{ width: '100%' }} placeholder="Entradas" onChange={v => updateItem(banks, setBanks, bank.id, 'entries', v)} />
                  </Col>
                  <Col flex="150px">
                    <MoneyInput value={bank.exits} style={{ width: '100%' }} placeholder="Saídas" onChange={v => updateItem(banks, setBanks, bank.id, 'exits', v)} />
                  </Col>
                  <Col>
                    <Button icon={<DeleteOutlined />} danger onClick={() => removeItem(banks, setBanks, bank.id)} />
                  </Col>
                </Row>
              ))}
              <Button type="dashed" block icon={<PlusOutlined />} onClick={() => addItem(banks, setBanks, { bank: '', entries: 0, exits: 0 })} style={{ marginTop: 8 }}>
                Adicionar Conta
              </Button>
            </div>
          </div>

          <div className="glass-card">
            <div className="glass-card-title">Fluxo de Caixa Mensal</div>
            <div className="dark-form">
              {cashFlow.length === 0 && (
                <div style={{ color: 'var(--text-muted)', fontSize: 13, textAlign: 'center', padding: '12px 0' }}>
                  Nenhum registro. Adicione meses para montar o fluxo de caixa.
                </div>
              )}
              {cashFlow.map((cf, i) => (
                <Row key={i} gutter={8} style={{ marginBottom: 8 }}>
                  <Col flex="150px">
                    <DatePicker
                      picker="month"
                      value={cf.month ? dayjs(cf.month, 'YYYY-MM') : null}
                      format="MMMM/YYYY"
                      placeholder="Mês"
                      style={{ width: '100%' }}
                      onChange={d => {
                        const updated = [...cashFlow];
                        updated[i] = { ...cf, month: d ? d.format('YYYY-MM') : '' };
                        setCashFlow(updated);
                      }}
                    />
                  </Col>
                  <Col flex="1">
                    <MoneyInput value={cf.entries} style={{ width: '100%' }} placeholder="Entradas" onChange={v => {
                      const updated = [...cashFlow];
                      updated[i] = { ...cf, entries: v, balance: v - cf.exits };
                      setCashFlow(updated);
                    }} />
                  </Col>
                  <Col flex="1">
                    <MoneyInput value={cf.exits} style={{ width: '100%' }} placeholder="Saídas" onChange={v => {
                      const updated = [...cashFlow];
                      updated[i] = { ...cf, exits: v, balance: cf.entries - v };
                      setCashFlow(updated);
                    }} />
                  </Col>
                  <Col flex="120px">
                    <Input value={cf.balance ? formatCurrency(cf.balance) : 'R$ 0,00'} style={{ width: '100%' }} disabled />
                  </Col>
                  <Col>
                    <Button icon={<DeleteOutlined />} danger onClick={() => setCashFlow(cashFlow.filter((_, j) => j !== i))} />
                  </Col>
                </Row>
              ))}
              <Button type="dashed" block icon={<PlusOutlined />} onClick={() => setCashFlow([...cashFlow, { month: period || '', entries: 0, exits: 0, balance: 0 }])} style={{ marginTop: 8 }}>
                Adicionar Mês
              </Button>
            </div>
          </div>

          <div className="glass-card">
            <div className="glass-card-title">Despesas Futuras Previstas</div>
            <div className="dark-form">
              {futureExpenses.length === 0 && (
                <div style={{ color: 'var(--text-muted)', fontSize: 13, textAlign: 'center', padding: '12px 0' }}>
                  Nenhuma previsão cadastrada.
                </div>
              )}
              {futureExpenses.map(fe => (
                <Row key={fe.id} gutter={8} style={{ marginBottom: 8 }}>
                  <Col flex="1">
                    <Input value={fe.description} placeholder="Descrição" onChange={e => updateItem(futureExpenses, setFutureExpenses, fe.id, 'description', e.target.value)} />
                  </Col>
                  <Col flex="150px">
                    <MoneyInput value={fe.value} style={{ width: '100%' }} placeholder="Valor" onChange={v => updateItem(futureExpenses, setFutureExpenses, fe.id, 'value', v)} />
                  </Col>
                  <Col flex="160px">
                    <DatePicker
                      value={fe.dueDate ? dayjs(fe.dueDate, 'YYYY-MM-DD') : null}
                      format="DD/MM/YYYY"
                      placeholder="Data"
                      style={{ width: '100%' }}
                      onChange={d => updateItem(futureExpenses, setFutureExpenses, fe.id, 'dueDate', d ? d.format('YYYY-MM-DD') : '')}
                    />
                  </Col>
                  <Col>
                    <Button icon={<DeleteOutlined />} danger onClick={() => removeItem(futureExpenses, setFutureExpenses, fe.id)} />
                  </Col>
                </Row>
              ))}
              <Button type="dashed" block icon={<PlusOutlined />} onClick={() => addItem(futureExpenses, setFutureExpenses, { description: '', value: 0, dueDate: '' })} style={{ marginTop: 8 }}>
                Adicionar Previsão
              </Button>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Resumo & Parecer',
      content: (
        <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="glass-card">
            <div className="glass-card-title">
              <div className="icon"><ExperimentOutlined /></div>
              Parecer do Analista (Resumo Executivo)
            </div>
            <div className="dark-form">
              <div style={{ marginBottom: 8, color: 'var(--text-secondary)', fontSize: 13, fontWeight: 500 }}>
                Escreva o diagnóstico do mês, pontos de atenção e sugestões. Este texto aparecerá com destaque na apresentação.
              </div>
              <Input.TextArea
                rows={6}
                value={executiveSummary}
                onChange={e => setExecutiveSummary(e.target.value)}
                placeholder="Ex: Neste mês a empresa bateu a meta de vendas em 15%..."
                style={{ width: '100%', fontSize: 15 }}
              />
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div>
      {contextHolder}

      {/* Barra de ações rápidas */}
      <div style={{
        display: 'flex', justifyContent: 'flex-end', gap: 12, marginBottom: 20
      }}>
        <Button
          icon={<ExperimentOutlined />}
          onClick={loadCurrentStepSampleData}
          style={{
            background: 'rgba(59, 130, 246, 0.1)',
            borderColor: 'rgba(59, 130, 246, 0.3)',
            color: '#3B82F6',
            borderRadius: 10,
            height: 36,
            fontSize: 13,
          }}
        >
          Carregar Exemplo (Aba Atual)
        </Button>
        <Button
          icon={<ClearOutlined />}
          onClick={clearCurrentStep}
          style={{
            background: 'rgba(245, 158, 11, 0.1)',
            borderColor: 'rgba(245, 158, 11, 0.3)',
            color: '#F59E0B',
            borderRadius: 10,
            height: 36,
            fontSize: 13,
          }}
        >
          Limpar Etapa Atual
        </Button>
        <Popconfirm
          title="Limpar todos os dados?"
          description="Isso removerá dados de TODAS as etapas."
          onConfirm={clearAll}
          okText="Sim, limpar tudo"
          cancelText="Cancelar"
        >
          <Button
            icon={<ClearOutlined />}
            danger
            style={{
              borderRadius: 10,
              height: 36,
              fontSize: 13,
            }}
          >
            Limpar Tudo
          </Button>
        </Popconfirm>
      </div>

      {/* Alert quando vazio */}
      {!state.company.name && step === 0 && (
        <Alert
          message="Comece preenchendo os dados da empresa"
          description="Todos os campos estão vazios. Preencha as informações em cada aba para gerar a apresentação. Ou clique em 'Carregar Exemplo' para ver uma demonstração."
          type="info"
          showIcon
          style={{
            marginBottom: 20,
            background: 'rgba(59, 130, 246, 0.08)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            borderRadius: 12,
          }}
        />
      )}

      <div className="dark-form" style={{ marginBottom: 32 }}>
        <Steps current={step} onChange={setStep} items={steps.map(s => ({ title: s.title }))} />
      </div>

      <div style={{ marginBottom: 24 }}>
        {steps[step].content}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Space>
          {step > 0 && (
            <Button onClick={() => setStep(s => s - 1)} style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-secondary)', borderRadius: 10, height: 40 }}>
              Anterior
            </Button>
          )}
        </Space>
        <Space>
          <Button type="primary" icon={<SaveOutlined />} onClick={handleSave} style={{ background: 'linear-gradient(135deg, #00D4AA, #00A885)', border: 'none', fontWeight: 600, borderRadius: 10, height: 40 }}>
            Salvar e Atualizar Tudo
          </Button>
          {step < steps.length - 1 && (
            <Button onClick={() => setStep(s => s + 1)} style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-primary)', fontWeight: 600, borderRadius: 10, height: 40 }}>
              Próximo
            </Button>
          )}
        </Space>
      </div>
    </div>
  );
}
