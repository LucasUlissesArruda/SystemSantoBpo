// ==========================================
// CALCULADORA FINANCEIRA
// ==========================================

import type { MonthlyReport, FinancialSummary, GrowthMetrics, ExpenseItem } from '../types';

function sumItems(items: ExpenseItem[]): number {
  return items.reduce((acc, item) => acc + item.value, 0);
}

export function calculateFinancialSummary(report: MonthlyReport): FinancialSummary {
  const totalFixas = sumItems(report.expenses.fixas);
  const totalVariaveis = sumItems(report.expenses.variaveis);
  const totalPessoal = sumItems(report.expenses.pessoal);
  const totalImpostos = sumItems(report.expenses.impostos);
  const totalExpenses = totalFixas + totalVariaveis + totalPessoal + totalImpostos;
  const totalReceived = report.receivables.reduce((acc, r) => acc + r.value, 0);
  const profit = totalReceived - totalExpenses;
  const profitMargin = totalReceived > 0 ? (profit / totalReceived) * 100 : 0;
  const ticketMedio = report.sales.quantity > 0
    ? report.sales.totalValue / report.sales.quantity
    : 0;
  const pessoalPercentage = totalExpenses > 0 ? (totalPessoal / totalExpenses) * 100 : 0;

  // New BPO Metrics
  const revenue = report.sales.totalValue;
  const netRevenue = revenue - totalImpostos;
  const contributionMarginValue = netRevenue - totalVariaveis;
  const contributionMarginPercent = revenue > 0 ? contributionMarginValue / revenue : 0;
  
  const breakEvenPoint = contributionMarginPercent > 0 ? totalFixas / contributionMarginPercent : 0;
  const marginOfSafety = revenue > 0 ? ((revenue - breakEvenPoint) / revenue) * 100 : 0;

  // Runway
  const totalBankBalance = report.bankAccounts.reduce((acc, b) => acc + (b.entries - b.exits), 0);
  const burnRate = totalFixas + totalPessoal; // Fixed monthly burn
  const runwayMonths = burnRate > 0 ? totalBankBalance / burnRate : 999;

  return {
    totalReceived,
    totalExpenses,
    totalFixas,
    totalVariaveis,
    totalPessoal,
    totalImpostos,
    profit,
    profitMargin,
    ticketMedio,
    pessoalPercentage,
    breakEvenPoint,
    marginOfSafety,
    runwayMonths,
    totalBankBalance,
  };
}

export function calculateGrowthMetrics(
  current: MonthlyReport,
  previous: MonthlyReport | null
): GrowthMetrics {
  if (!previous) {
    return {
      salesQuantityGrowth: 0,
      salesValueGrowth: 0,
      salesQuantityGrowthPercent: 0,
      salesValueGrowthPercent: 0,
      ticketMedioGrowth: 0,
      ticketMedioGrowthPercent: 0,
      receivedGrowthPercent: 0,
      expensesGrowthPercent: 0,
      profitGrowthPercent: 0,
    };
  }

  const currentSummary = calculateFinancialSummary(current);
  const previousSummary = calculateFinancialSummary(previous);

  const currentTicket = current.sales.quantity > 0
    ? current.sales.totalValue / current.sales.quantity
    : 0;
  const previousTicket = previous.sales.quantity > 0
    ? previous.sales.totalValue / previous.sales.quantity
    : 0;

  const salesQuantityGrowth = current.sales.quantity - previous.sales.quantity;
  const salesValueGrowth = current.sales.totalValue - previous.sales.totalValue;

  return {
    salesQuantityGrowth,
    salesValueGrowth,
    salesQuantityGrowthPercent: previous.sales.quantity > 0
      ? (salesQuantityGrowth / previous.sales.quantity) * 100
      : 0,
    salesValueGrowthPercent: previous.sales.totalValue > 0
      ? (salesValueGrowth / previous.sales.totalValue) * 100
      : 0,
    ticketMedioGrowth: currentTicket - previousTicket,
    ticketMedioGrowthPercent: previousTicket > 0
      ? ((currentTicket - previousTicket) / previousTicket) * 100
      : 0,
    receivedGrowthPercent: previousSummary.totalReceived > 0 
      ? ((currentSummary.totalReceived - previousSummary.totalReceived) / previousSummary.totalReceived) * 100 
      : 0,
    expensesGrowthPercent: previousSummary.totalExpenses > 0 
      ? ((currentSummary.totalExpenses - previousSummary.totalExpenses) / previousSummary.totalExpenses) * 100 
      : 0,
    profitGrowthPercent: Math.abs(previousSummary.profit) > 0 
      ? ((currentSummary.profit - previousSummary.profit) / Math.abs(previousSummary.profit)) * 100 
      : 0,
  };
}
