import { ReportState } from '../types';
import { calculateFinancialSummary } from './calculations';

export function downloadCSV(state: ReportState) {
  const reports = [...state.historicalReports];
  
  const currentPeriod = state.currentReport.period;
  if (currentPeriod && !reports.some(r => r.period === currentPeriod)) {
    reports.push(state.currentReport);
  }
  
  reports.sort((a, b) => a.period.localeCompare(b.period));
  
  if (reports.length === 0) return;

  const lines: string[] = [];
  
  // CABEÇALHO GERAL
  lines.push('Relatório Financeiro BPO');
  lines.push(`Empresa;${state.company.name || 'Não informada'}`);
  lines.push(`CNPJ;${state.company.cnpj || 'Não informado'}`);
  lines.push('');
  
  // RESUMO DOS MESES
  lines.push('--- RESUMO GERAL ---');
  lines.push('Período;Faturamento Bruto;Qtd Vendas;Ticket Médio;Total Despesas;Lucro Líquido;Margem de Lucro (%)');
  
  reports.forEach(r => {
    const summary = calculateFinancialSummary(r);
    lines.push([
      r.period,
      summary.totalReceived.toFixed(2).replace('.', ','),
      r.sales.quantity,
      summary.ticketMedio.toFixed(2).replace('.', ','),
      summary.totalExpenses.toFixed(2).replace('.', ','),
      summary.profit.toFixed(2).replace('.', ','),
      summary.profitMargin.toFixed(2).replace('.', ',')
    ].join(';'));
  });
  
  lines.push('');
  
  // DESPESAS DETALHADAS
  lines.push('--- DESPESAS DETALHADAS ---');
  lines.push('Período;Categoria;Descrição;Valor');
  
  reports.forEach(r => {
    const pushExpenses = (list: {id: string, description: string, value: number}[], categoryName: string) => {
      list.forEach(item => {
        if (item.value > 0) {
          lines.push(`${r.period};${categoryName};${item.description};${item.value.toFixed(2).replace('.', ',')}`);
        }
      });
    };
    
    pushExpenses(r.expenses.fixas, 'Fixa');
    pushExpenses(r.expenses.variaveis, 'Variável');
    pushExpenses(r.expenses.pessoal, 'Pessoal');
    pushExpenses(r.expenses.impostos, 'Impostos');
  });

  lines.push('');
  
  // DADOS BANCÁRIOS
  lines.push('--- MOVIMENTAÇÃO BANCÁRIA ---');
  lines.push('Período;Banco;Entradas;Saídas;Resultado');
  
  reports.forEach(r => {
    r.bankAccounts.forEach(b => {
      lines.push([
        r.period,
        b.bank,
        b.entries.toFixed(2).replace('.', ','),
        b.exits.toFixed(2).replace('.', ','),
        (b.entries - b.exits).toFixed(2).replace('.', ',')
      ].join(';'));
    });
  });

  const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + lines.join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `BPO_Export_${state.company.name || 'Empresa'}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
