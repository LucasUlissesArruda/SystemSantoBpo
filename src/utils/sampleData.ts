// ==========================================
// DADOS DE EXEMPLO PARA DEMONSTRAÇÃO
// ==========================================

import type { MonthlyReport, CompanyData } from '../types';

export const SAMPLE_COMPANY: CompanyData = {
  name: 'Santo BPO Soluções',
  cnpj: '12.345.678/0001-90',
  sector: 'Serviços Financeiros',
  contact: {
    phone: '(11) 98765-4321',
    email: 'contato@santobpo.com.br',
    address: 'São Paulo, SP',
  },
};

export const SAMPLE_PREVIOUS_REPORT: MonthlyReport = {
  id: 'report-2026-03',
  period: '2026-03',
  sales: {
    quantity: 191,
    totalValue: 36193.23,
  },
  receivables: [
    { id: 'r1', description: 'Serviços Prestados', value: 52800.00 },
    { id: 'r2', description: 'Recebimento Cartão (mês anterior)', value: 8200.00 },
    { id: 'r3', description: 'Devoluções/Estornos', value: -1450.00 },
  ],
  expenses: {
    fixas: [
      { id: 'f1', description: 'Aluguel', value: 4500.00 },
      { id: 'f2', description: 'Internet/Telefone', value: 450.00 },
      { id: 'f3', description: 'Software/Assinaturas', value: 1200.00 },
      { id: 'f4', description: 'Seguro', value: 380.00 },
      { id: 'f5', description: 'Contador', value: 950.00 },
    ],
    variaveis: [
      { id: 'v1', description: 'Material de Escritório', value: 320.00 },
      { id: 'v2', description: 'Transporte', value: 890.00 },
      { id: 'v3', description: 'Marketing', value: 2100.00 },
      { id: 'v4', description: 'Manutenção', value: 450.00 },
    ],
    pessoal: [
      { id: 'p1', description: 'Salários', value: 28500.00 },
      { id: 'p2', description: 'FGTS', value: 2280.00 },
      { id: 'p3', description: 'INSS', value: 3135.00 },
      { id: 'p4', description: 'Vale Transporte', value: 1800.00 },
      { id: 'p5', description: 'Vale Alimentação', value: 3200.00 },
    ],
    impostos: [
      { id: 'i1', description: 'Simples Nacional', value: 3250.00 },
      { id: 'i2', description: 'ISS', value: 980.00 },
      { id: 'i3', description: 'Taxas Bancárias', value: 340.00 },
    ],
  },
  bankAccounts: [
    { id: 'b1', bank: 'Banco do Brasil', entries: 32000.00, exits: 28500.00 },
    { id: 'b2', bank: 'Itaú', entries: 18200.00, exits: 16800.00 },
    { id: 'b3', bank: 'Nubank', entries: 9350.00, exits: 8925.00 },
  ],
  cashFlow: [
    { month: '2026-01', entries: 48000, exits: 45200, balance: 2800 },
    { month: '2026-02', entries: 52300, exits: 50100, balance: 2200 },
    { month: '2026-03', entries: 59550, exits: 54225, balance: 5325 },
  ],
  futureExpenses: [
    { id: 'fe1', description: 'Renovação Software', value: 3600.00, dueDate: '2026-05-15' },
    { id: 'fe2', description: '13º Salário (provisão)', value: 4750.00, dueDate: '2026-11-30' },
  ],
};

export const SAMPLE_CURRENT_REPORT: MonthlyReport = {
  id: 'report-2026-04',
  period: '2026-04',
  sales: {
    quantity: 341,
    totalValue: 48871.09,
  },
  receivables: [
    { id: 'r1', description: 'Serviços Prestados', value: 56200.00 },
    { id: 'r2', description: 'Recebimento Cartão (mês anterior)', value: 12800.00 },
    { id: 'r3', description: 'Devoluções/Estornos', value: -1538.90 },
    { id: 'r4', description: 'Outros recebimentos', value: 4500.00 },
  ],
  expenses: {
    fixas: [
      { id: 'f1', description: 'Aluguel', value: 4500.00 },
      { id: 'f2', description: 'Internet/Telefone', value: 480.00 },
      { id: 'f3', description: 'Software/Assinaturas', value: 1350.00 },
      { id: 'f4', description: 'Seguro', value: 380.00 },
      { id: 'f5', description: 'Contador', value: 950.00 },
      { id: 'f6', description: 'Limpeza', value: 600.00 },
    ],
    variaveis: [
      { id: 'v1', description: 'Material de Escritório', value: 280.00 },
      { id: 'v2', description: 'Transporte/Combustível', value: 1120.00 },
      { id: 'v3', description: 'Marketing Digital', value: 3200.00 },
      { id: 'v4', description: 'Manutenção Equipamentos', value: 680.00 },
      { id: 'v5', description: 'Alimentação/Eventos', value: 450.00 },
    ],
    pessoal: [
      { id: 'p1', description: 'Salários', value: 32000.00 },
      { id: 'p2', description: 'FGTS', value: 2560.00 },
      { id: 'p3', description: 'INSS', value: 3520.00 },
      { id: 'p4', description: 'Vale Transporte', value: 2100.00 },
      { id: 'p5', description: 'Vale Alimentação', value: 3600.00 },
      { id: 'p6', description: 'Plano de Saúde', value: 4800.00 },
    ],
    impostos: [
      { id: 'i1', description: 'Simples Nacional', value: 3890.00 },
      { id: 'i2', description: 'ISS', value: 1150.00 },
      { id: 'i3', description: 'Taxas Bancárias', value: 420.00 },
      { id: 'i4', description: 'IRPJ Estimado', value: 1480.00 },
    ],
  },
  bankAccounts: [
    { id: 'b1', bank: 'Banco do Brasil', entries: 35200.00, exits: 32100.00 },
    { id: 'b2', bank: 'Itaú', entries: 22300.00, exits: 20800.00 },
    { id: 'b3', bank: 'Nubank', entries: 12461.10, exits: 11630.00 },
    { id: 'b4', bank: 'Caixa', entries: 2000.00, exits: 1000.00 },
  ],
  cashFlow: [
    { month: '2026-01', entries: 48000, exits: 45200, balance: 2800 },
    { month: '2026-02', entries: 52300, exits: 50100, balance: 2200 },
    { month: '2026-03', entries: 59550, exits: 54225, balance: 5325 },
    { month: '2026-04', entries: 71961, exits: 70529, balance: 1432 },
  ],
  futureExpenses: [
    { id: 'fe1', description: 'Renovação Software CRM', value: 3600.00, dueDate: '2026-05-15' },
    { id: 'fe2', description: '13º Salário (provisão mensal)', value: 5333.00, dueDate: '2026-11-30' },
    { id: 'fe3', description: 'Reajuste Aluguel (previsto)', value: 4950.00, dueDate: '2026-06-01' },
    { id: 'fe4', description: 'Manutenção Preventiva TI', value: 2200.00, dueDate: '2026-05-20' },
  ],
  budget: {
    revenue: 80000.00, // Meta de Receita Bruta
    expenses: 65000.00, // Teto de Despesas Totais
  },
  executiveSummary: "Neste mês, a empresa superou a meta de receita em 14%, garantindo um excelente fôlego de caixa. Observamos, porém, uma leve elevação nas despesas variáveis devido a campanhas de marketing não orçadas. Sugerimos controlar essa rubrica nos próximos 30 dias para não sacrificar a margem de contribuição. De forma geral, a liquidez e a saúde financeira seguem fortes e recomendadas para a manutenção do crescimento planejado."
};
