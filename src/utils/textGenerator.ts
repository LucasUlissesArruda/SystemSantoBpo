// ==========================================
// MOTOR DE GERAÇÃO DE TEXTO INTELIGENTE
// ==========================================

import type { MonthlyReport, FinancialSummary, GrowthMetrics } from '../types';
import { formatCurrency, formatPercentageClean, formatMonth, formatNumber } from './formatters';
import { calculateFinancialSummary, calculateGrowthMetrics } from './calculations';

// ---- ANÁLISE DE VENDAS ----

export function generateSalesAnalysis(
  current: MonthlyReport,
  previous: MonthlyReport | null
): string {
  const growth = calculateGrowthMetrics(current, previous);
  const period = formatMonth(current.period);

  if (!previous) {
    return `No mês de ${period}, a empresa registrou ${formatNumber(current.sales.quantity)} vendas, ` +
      `totalizando ${formatCurrency(current.sales.totalValue)} em faturamento. ` +
      `Este é o primeiro período registrado no sistema, portanto não há comparativo disponível. ` +
      `Recomenda-se manter o acompanhamento mensal para construir uma base histórica sólida.`;
  }

  const prevPeriod = formatMonth(previous.period);
  const parts: string[] = [];

  parts.push(
    `No mês de ${period}, a empresa alcançou ${formatNumber(current.sales.quantity)} vendas, ` +
    `totalizando ${formatCurrency(current.sales.totalValue)} em faturamento.`
  );

  if (growth.salesQuantityGrowth > 0) {
    parts.push(
      `Em comparação com ${prevPeriod}, houve um crescimento de ` +
      `+${formatNumber(growth.salesQuantityGrowth)} vendas (+${growth.salesQuantityGrowthPercent.toFixed(1)}%) ` +
      `e aumento de ${formatCurrency(growth.salesValueGrowth)} no valor total (+${growth.salesValueGrowthPercent.toFixed(1)}%).`
    );
    if (growth.salesQuantityGrowthPercent > 30) {
      parts.push(`O crescimento expressivo acima de 30% indica forte aceleração comercial, o que exige atenção redobrada ao controle de custos para garantir que o aumento de receita se converta em lucro real.`);
    } else if (growth.salesQuantityGrowthPercent > 10) {
      parts.push(`O crescimento saudável indica boa performance da área comercial. É importante manter a consistência e monitorar se o ticket médio está se mantendo estável.`);
    }
  } else if (growth.salesQuantityGrowth < 0) {
    parts.push(
      `Em comparação com ${prevPeriod}, houve uma queda de ` +
      `${formatNumber(Math.abs(growth.salesQuantityGrowth))} vendas (${growth.salesQuantityGrowthPercent.toFixed(1)}%) ` +
      `e redução de ${formatCurrency(Math.abs(growth.salesValueGrowth))} no faturamento (${growth.salesValueGrowthPercent.toFixed(1)}%).`
    );
    if (growth.salesQuantityGrowthPercent < -20) {
      parts.push(`⚠️ A queda significativa requer atenção imediata. Recomenda-se revisar a estratégia comercial, analisar a concorrência e verificar se houve fatores sazonais ou externos que impactaram as vendas.`);
    } else {
      parts.push(`Oscilações moderadas são comuns, mas é importante monitorar a tendência nos próximos meses para identificar se é um padrão persistente.`);
    }
  } else {
    parts.push(`O volume de vendas manteve-se estável em relação ao mês anterior, indicando consistência na operação comercial.`);
  }

  return parts.join(' ');
}

// ---- ANÁLISE DO TICKET MÉDIO ----

export function generateTicketMedioAnalysis(
  current: MonthlyReport,
  previous: MonthlyReport | null
): string {
  const currentTicket = current.sales.quantity > 0
    ? current.sales.totalValue / current.sales.quantity
    : 0;
  const period = formatMonth(current.period);

  if (!previous) {
    return `O ticket médio no mês de ${period} foi de ${formatCurrency(currentTicket)}. ` +
      `Acompanhar a evolução deste indicador é fundamental para entender o comportamento de compra dos clientes.`;
  }

  const previousTicket = previous.sales.quantity > 0
    ? previous.sales.totalValue / previous.sales.quantity
    : 0;
  const growth = calculateGrowthMetrics(current, previous);

  if (growth.ticketMedioGrowth > 0) {
    return `O ticket médio subiu para ${formatCurrency(currentTicket)}, representando um aumento de ` +
      `${formatCurrency(growth.ticketMedioGrowth)} (+${growth.ticketMedioGrowthPercent.toFixed(1)}%) em relação ao mês anterior (${formatCurrency(previousTicket)}). ` +
      `Isso pode indicar que os clientes estão optando por produtos/serviços de maior valor agregado ou que houve reajuste de preços.`;
  } else if (growth.ticketMedioGrowth < 0) {
    return `O ticket médio caiu para ${formatCurrency(currentTicket)}, uma redução de ` +
      `${formatCurrency(Math.abs(growth.ticketMedioGrowth))} (${growth.ticketMedioGrowthPercent.toFixed(1)}%) em relação ao mês anterior (${formatCurrency(previousTicket)}). ` +
      `É importante avaliar se a queda reflete mudança no mix de produtos, aumento de descontos ou alteração no perfil de clientes.`;
  }

  return `O ticket médio manteve-se estável em ${formatCurrency(currentTicket)}, sem variações significativas em relação ao período anterior.`;
}

// ---- ANÁLISE DE RECEBIMENTOS ----

export function generateReceivablesAnalysis(
  current: MonthlyReport
): string {
  const summary = calculateFinancialSummary(current);
  const period = formatMonth(current.period);
  const parts: string[] = [];

  parts.push(
    `O total de recebimentos em ${period} foi de ${formatCurrency(summary.totalReceived)}.`
  );

  const diff = summary.totalReceived - current.sales.totalValue;
  if (Math.abs(diff) > 100) {
    if (diff > 0) {
      parts.push(
        `O valor recebido foi ${formatCurrency(diff)} superior ao faturado no mês, ` +
        `o que indica entrada de valores de períodos anteriores (ex: recebimento de cartão de crédito, ` +
        `boletos em atraso ou parcelas de vendas passadas).`
      );
    } else {
      parts.push(
        `O valor recebido foi ${formatCurrency(Math.abs(diff))} inferior ao faturado, ` +
        `o que é esperado quando há vendas parceladas ou a prazo. ` +
        `É importante acompanhar se os recebíveis estão sendo convertidos em caixa nos períodos seguintes.`
      );
    }
  } else {
    parts.push(`Os recebimentos ficaram alinhados com o faturamento do período, indicando boa gestão de recebíveis.`);
  }

  if (current.receivables.length > 1) {
    const sorted = [...current.receivables].sort((a, b) => b.value - a.value);
    const top = sorted[0];
    parts.push(
      `A principal fonte de recebimento foi "${top.description}" com ${formatCurrency(top.value)}, ` +
      `representando ${formatPercentageClean((top.value / summary.totalReceived) * 100)} do total.`
    );
  }

  return parts.join(' ');
}

// ---- INSIGHTS E RECOMENDAÇÕES (SEÇÃO CRÍTICA) ----

export function generateInsights(
  current: MonthlyReport,
  previous: MonthlyReport | null
): { title: string; content: string; type: 'danger' | 'warning' | 'success' | 'info' }[] {
  const summary = calculateFinancialSummary(current);
  const insights: { title: string; content: string; type: 'danger' | 'warning' | 'success' | 'info' }[] = [];

  // 1. Análise de custo com pessoal
  if (summary.pessoalPercentage > 60) {
    insights.push({
      title: '⚠️ Custo com Pessoal Muito Elevado',
      content: `O custo com pessoal representa ${formatPercentageClean(summary.pessoalPercentage)} do total de despesas. ` +
        `O ideal para a maioria dos setores é que este custo não ultrapasse 40-50% das despesas totais. ` +
        `Com ${formatPercentageClean(summary.pessoalPercentage)}, a empresa está significativamente acima do recomendado. ` +
        `Recomenda-se revisar a estrutura de pessoal, avaliar possibilidades de automação de processos e ` +
        `considerar se a equipe está dimensionada adequadamente para o volume atual de operação.`,
      type: 'danger',
    });
  } else if (summary.pessoalPercentage > 40) {
    insights.push({
      title: '📊 Custo com Pessoal Requer Atenção',
      content: `O custo com pessoal está em ${formatPercentageClean(summary.pessoalPercentage)} das despesas totais. ` +
        `Embora dentro de uma faixa aceitável, recomenda-se monitorar para evitar que ultrapasse 50%. ` +
        `Avalie a produtividade da equipe e o retorno sobre investimento em capital humano.`,
      type: 'warning',
    });
  } else {
    insights.push({
      title: '✅ Custo com Pessoal Adequado',
      content: `O custo com pessoal de ${formatPercentageClean(summary.pessoalPercentage)} está dentro da faixa ideal, ` +
        `indicando boa eficiência na gestão de pessoas em relação ao porte da operação.`,
      type: 'success',
    });
  }

  // 2. Margem de lucro
  if (summary.profitMargin < 0) {
    insights.push({
      title: '🔴 Prejuízo no Período',
      content: `A empresa registrou prejuízo de ${formatCurrency(Math.abs(summary.profit))} no período, ` +
        `com margem negativa de ${formatPercentageClean(summary.profitMargin)}. ` +
        `É urgente revisar a estrutura de custos e identificar despesas que podem ser reduzidas ou eliminadas. ` +
        `Recomenda-se realizar uma análise detalhada de cada categoria de despesa e estabelecer metas de corte.`,
      type: 'danger',
    });
  } else if (summary.profitMargin < 5) {
    insights.push({
      title: '⚠️ Margem de Lucro Muito Estreita',
      content: `A margem de lucro de ${formatPercentageClean(summary.profitMargin)} é muito baixa, ` +
        `deixando a empresa vulnerável a qualquer oscilação nos custos ou receitas. ` +
        `Idealmente, a margem deveria estar acima de 10% para garantir sustentabilidade. ` +
        `Considere estratégias de aumento de preço, redução de custos variáveis ou renegociação com fornecedores.`,
      type: 'warning',
    });
  } else if (summary.profitMargin >= 15) {
    insights.push({
      title: '✅ Margem de Lucro Saudável',
      content: `A margem de lucro de ${formatPercentageClean(summary.profitMargin)} indica boa saúde financeira. ` +
        `Considere destinar parte do lucro para reserva de emergência (3-6 meses de operação) ` +
        `e investimentos em crescimento.`,
      type: 'success',
    });
  } else {
    insights.push({
      title: '📊 Margem de Lucro Moderada',
      content: `A margem de lucro de ${formatPercentageClean(summary.profitMargin)} está em faixa moderada. ` +
        `Busque otimizações incrementais para alcançar o patamar ideal acima de 15%.`,
      type: 'info',
    });
  }

  // 3. Despesas fixas vs variáveis
  const fixasPercent = summary.totalExpenses > 0
    ? (summary.totalFixas / summary.totalExpenses) * 100
    : 0;
  if (fixasPercent > 60) {
    insights.push({
      title: '📌 Estrutura de Custos Rígida',
      content: `As despesas fixas representam ${formatPercentageClean(fixasPercent)} do total de despesas. ` +
        `Uma estrutura muito rígida reduz a capacidade de adaptação em momentos de baixa receita. ` +
        `Avalie quais custos fixos poderiam ser convertidos em variáveis (ex: terceirização, coworking vs aluguel).`,
      type: 'warning',
    });
  }

  // 4. Impostos
  const impostosPercent = summary.totalReceived > 0
    ? (summary.totalImpostos / summary.totalReceived) * 100
    : 0;
  if (impostosPercent > 15) {
    insights.push({
      title: '💰 Carga Tributária Elevada',
      content: `Os impostos e taxas consomem ${formatPercentageClean(impostosPercent)} do faturamento total. ` +
        `Recomenda-se uma revisão tributária com um contador especializado para avaliar se o regime tributário ` +
        `atual (Simples, Lucro Presumido, Lucro Real) é o mais adequado para o perfil da empresa.`,
      type: 'warning',
    });
  }

  // 5. Crescimento
  if (previous) {
    const growth = calculateGrowthMetrics(current, previous);
    if (growth.salesValueGrowthPercent > 20) {
      insights.push({
        title: '🚀 Crescimento Acelerado',
        content: `O faturamento cresceu ${growth.salesValueGrowthPercent.toFixed(1)}% em relação ao mês anterior. ` +
          `É fundamental que esse crescimento seja acompanhado de controle rigoroso de caixa, ` +
          `pois crescimento rápido frequentemente gera necessidade de capital de giro adicional. ` +
          `Certifique-se de que a estrutura operacional suporta o novo patamar de demanda.`,
        type: 'success',
      });
    } else if (growth.salesValueGrowthPercent < -15) {
      insights.push({
        title: '📉 Queda Significativa no Faturamento',
        content: `O faturamento caiu ${Math.abs(growth.salesValueGrowthPercent).toFixed(1)}% em relação ao mês anterior. ` +
          `Recomenda-se analisar as causas: sazonalidade, perda de clientes, mudanças de mercado ou ` +
          `problemas operacionais. Ações corretivas devem ser priorizadas.`,
        type: 'danger',
      });
    }
  }

  // 6. Concentração de recebimentos
  if (current.receivables.length > 0) {
    const totalRec = current.receivables.reduce((a, b) => a + b.value, 0);
    const sorted = [...current.receivables].sort((a, b) => b.value - a.value);
    const topPercent = (sorted[0].value / totalRec) * 100;
    if (topPercent > 70 && current.receivables.length > 1) {
      insights.push({
        title: '⚠️ Concentração de Receita',
        content: `${formatPercentageClean(topPercent)} da receita vem de uma única fonte ("${sorted[0].description}"). ` +
          `Alta concentração representa risco operacional significativo. Diversificar as fontes de receita ` +
          `é fundamental para a sustentabilidade do negócio.`,
        type: 'warning',
      });
    }
  }

  return insights;
}

// ---- RESUMO EXECUTIVO ----

export function generateExecutiveSummary(
  current: MonthlyReport,
  previous: MonthlyReport | null
): string {
  const summary = calculateFinancialSummary(current);
  const period = formatMonth(current.period);
  const parts: string[] = [];

  parts.push(
    `Em ${period}, a empresa registrou ${formatNumber(current.sales.quantity)} vendas ` +
    `com faturamento de ${formatCurrency(current.sales.totalValue)}.`
  );

  parts.push(
    `O total de recebimentos foi de ${formatCurrency(summary.totalReceived)}, ` +
    `contra despesas totais de ${formatCurrency(summary.totalExpenses)}, ` +
    `resultando em ${summary.profit >= 0 ? 'lucro' : 'prejuízo'} de ${formatCurrency(Math.abs(summary.profit))}.`
  );

  if (previous) {
    const growth = calculateGrowthMetrics(current, previous);
    if (growth.salesValueGrowth > 0) {
      parts.push(`O faturamento cresceu ${growth.salesValueGrowthPercent.toFixed(1)}% em relação ao período anterior.`);
    } else if (growth.salesValueGrowth < 0) {
      parts.push(`O faturamento recuou ${Math.abs(growth.salesValueGrowthPercent).toFixed(1)}% em relação ao período anterior.`);
    }
  }

  return parts.join(' ');
}

// ---- TEXTO DE ENCERRAMENTO ----

export function generateClosingText(companyName: string): string {
  return `Este relatório foi elaborado com base nos dados financeiros fornecidos por ${companyName}. ` +
    `As análises e recomendações apresentadas têm caráter consultivo e visam contribuir para a tomada de decisão estratégica.\n\n` +
    `Recomendamos a revisão mensal dos indicadores para acompanhamento da evolução financeira da empresa. ` +
    `Estamos à disposição para esclarecimentos e para apoiar na implementação das ações sugeridas.\n\n` +
    `A melhoria contínua dos processos financeiros é fundamental para o crescimento sustentável do negócio. ` +
    `Conte conosco nessa jornada.`;
}
