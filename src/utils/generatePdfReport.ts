import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { MonthlyRow } from '@/contexts/DataContext';

interface ReportData {
  companyName: string;
  monthlyData: MonthlyRow[];
  expenseCategories: { category: string; amount: number }[];
  sentimentOverview: { overall: number; positive: number; neutral: number; negative: number };
  insights: { trigger: string; sentimentFactor: string; action: string; confidence: number; severity: string }[];
  liveSignals?: { positive: any[]; negative: any[] };
  regionalInsights?: any[];
  marketingIntelligence?: any;
  revenueByProduct?: { product: string; revenue: number }[];
  topComplaints?: { keyword: string; count: number; trend: string }[];
}

function addWatermark(doc: jsPDF) {
  const pageCount = doc.getNumberOfPages();
  for (let page = 1; page <= pageCount; page += 1) {
    doc.setPage(page);
    doc.saveGraphicsState();
    (doc as any).setGState(new (doc as any).GState({ opacity: 0.05 }));
    doc.setFontSize(60);
    doc.setTextColor(100, 100, 100);
    const width = doc.internal.pageSize.getWidth();
    const height = doc.internal.pageSize.getHeight();
    doc.text('Senfy AI', width / 2, height / 2, { align: 'center', angle: 45 });
    doc.restoreGraphicsState();
  }
}

export function generatePdfReport(data: ReportData): void {
  try {
    const doc = new jsPDF('p', 'mm', 'a4');
    const width = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 16;
    const contentWidth = width - margin * 2;
    const now = new Date();
    let y = 18;

    const totalRevenue = data.monthlyData.reduce((sum, item) => sum + item.revenue, 0);
    const totalExpenses = data.monthlyData.reduce((sum, item) => sum + item.expenses, 0);
    const netProfit = totalRevenue - totalExpenses;
    const netMargin = totalRevenue > 0 ? ((netProfit / totalRevenue) * 100).toFixed(1) : '0.0';

    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, width, pageHeight, 'F');
    doc.setTextColor(56, 189, 186);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(28);
    doc.text('Senfy AI', width / 2, 46, { align: 'center' });
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.text('Business Intelligence Report', width / 2, 60, { align: 'center' });
    doc.setTextColor(148, 163, 184);
    doc.setFontSize(13);
    doc.text(`Prepared for ${data.companyName}`, width / 2, 76, { align: 'center' });
    doc.text(now.toLocaleDateString(), width / 2, 84, { align: 'center' });

    doc.addPage();
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('Executive Summary', margin, y);
    y += 10;

    const summaryCards = [
      { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}` },
      { label: 'Net Profit', value: `$${netProfit.toLocaleString()}` },
      { label: 'Net Margin', value: `${netMargin}%` },
      { label: 'Overall Sentiment', value: `${data.sentimentOverview.overall}%` },
    ];
    const cardWidth = (contentWidth - 9) / 2;
    summaryCards.forEach((card, index) => {
      const x = margin + (index % 2) * (cardWidth + 9);
      const row = Math.floor(index / 2);
      const cardY = y + row * 24;
      doc.setFillColor(248, 250, 252);
      doc.roundedRect(x, cardY, cardWidth, 18, 3, 3, 'F');
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(card.label, x + 4, cardY + 6);
      doc.setFontSize(13);
      doc.setTextColor(15, 23, 42);
      doc.text(card.value, x + 4, cardY + 13);
    });
    y += 54;

    autoTable(doc, {
      startY: y,
      head: [['Month', 'Revenue', 'Expenses', 'Profit', 'Sentiment']],
      body: data.monthlyData.map((row) => [
        row.month,
        `$${row.revenue.toLocaleString()}`,
        `$${row.expenses.toLocaleString()}`,
        `$${row.profit.toLocaleString()}`,
        `${row.sentiment}%`,
      ]),
      theme: 'grid',
      headStyles: { fillColor: [56, 189, 186], textColor: [255, 255, 255], fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      margin: { left: margin, right: margin },
    });
    y = (doc as any).lastAutoTable.finalY + 10;

    autoTable(doc, {
      startY: y,
      head: [['Revenue by Product', 'Revenue']],
      body: (data.revenueByProduct || []).map((item) => [item.product, `$${item.revenue.toLocaleString()}`]),
      theme: 'striped',
      headStyles: { fillColor: [71, 85, 105], textColor: [255, 255, 255] },
      margin: { left: margin, right: margin },
    });

    doc.addPage();
    y = 18;
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('Sentiment Intelligence', margin, y);
    y += 10;

    autoTable(doc, {
      startY: y,
      head: [['Metric', 'Value']],
      body: [
        ['Overall', `${data.sentimentOverview.overall}%`],
        ['Positive', `${data.sentimentOverview.positive}%`],
        ['Neutral', `${data.sentimentOverview.neutral}%`],
        ['Negative', `${data.sentimentOverview.negative}%`],
      ],
      theme: 'striped',
      headStyles: { fillColor: [34, 197, 94], textColor: [255, 255, 255] },
      margin: { left: margin, right: margin },
    });
    y = (doc as any).lastAutoTable.finalY + 8;

    autoTable(doc, {
      startY: y,
      head: [['Positive Signals', 'Agreement']],
      body: (data.liveSignals?.positive || []).slice(0, 5).map((item) => [item.text, `${item.agreement}%`]),
      theme: 'grid',
      headStyles: { fillColor: [22, 163, 74], textColor: [255, 255, 255] },
      margin: { left: margin, right: margin },
    });
    y = (doc as any).lastAutoTable.finalY + 8;

    autoTable(doc, {
      startY: y,
      head: [['Negative Signals', 'Agreement']],
      body: (data.liveSignals?.negative || []).slice(0, 5).map((item) => [item.text, `${item.agreement}%`]),
      theme: 'grid',
      headStyles: { fillColor: [220, 38, 38], textColor: [255, 255, 255] },
      margin: { left: margin, right: margin },
    });
    y = (doc as any).lastAutoTable.finalY + 8;

    autoTable(doc, {
      startY: y,
      head: [['Top Complaint', 'Count', 'Trend']],
      body: (data.topComplaints || []).slice(0, 5).map((item) => [item.keyword, String(item.count), item.trend]),
      theme: 'striped',
      headStyles: { fillColor: [71, 85, 105], textColor: [255, 255, 255] },
      margin: { left: margin, right: margin },
    });

    doc.addPage();
    y = 18;
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('Regional and Marketing Intelligence', margin, y);
    y += 10;

    autoTable(doc, {
      startY: y,
      head: [['Region', 'Status', 'Reason']],
      body: (data.regionalInsights || []).map((item) => [item.region, item.status, item.reason || item.insight]),
      theme: 'striped',
      headStyles: { fillColor: [71, 85, 105], textColor: [255, 255, 255] },
      margin: { left: margin, right: margin },
    });
    y = (doc as any).lastAutoTable.finalY + 8;

    autoTable(doc, {
      startY: y,
      head: [['Recommendation', 'Region']],
      body: (data.marketingIntelligence?.recommendations || []).slice(0, 8).map((item: any) => [item.strategy, item.region]),
      theme: 'grid',
      headStyles: { fillColor: [56, 189, 186], textColor: [255, 255, 255] },
      margin: { left: margin, right: margin },
    });
    y = (doc as any).lastAutoTable.finalY + 8;

    autoTable(doc, {
      startY: y,
      head: [['Competitor', 'Strength', 'Weakness', 'Gap']],
      body: (data.marketingIntelligence?.competitors || []).map((item: any) => [item.name, item.strength, item.weakness, item.gap]),
      theme: 'striped',
      headStyles: { fillColor: [71, 85, 105], textColor: [255, 255, 255] },
      margin: { left: margin, right: margin },
    });

    doc.addPage();
    y = 18;
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('AI Strategic Recommendations', margin, y);
    y += 12;

    data.insights.forEach((insight) => {
      if (y > 250) {
        doc.addPage();
        y = 18;
      }
      doc.setFillColor(248, 250, 252);
      doc.roundedRect(margin, y, contentWidth, 28, 3, 3, 'F');
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.setFont('helvetica', 'bold');
      doc.text(insight.trigger, margin + 4, y + 7);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 116, 139);
      const factorLines = doc.splitTextToSize(insight.sentimentFactor, contentWidth - 8);
      doc.text(factorLines, margin + 4, y + 13);
      const actionLines = doc.splitTextToSize(`Action: ${insight.action}`, contentWidth - 8);
      doc.setTextColor(20, 184, 166);
      doc.text(actionLines, margin + 4, y + 20);
      y += 34;
    });

    const pageCount = doc.getNumberOfPages();
    for (let page = 1; page <= pageCount; page += 1) {
      doc.setPage(page);
      doc.setFontSize(8);
      doc.setTextColor(148, 163, 184);
      doc.text(`${data.companyName} | Senfy AI`, margin, pageHeight - 8);
      doc.text(`Page ${page} of ${pageCount}`, width - margin, pageHeight - 8, { align: 'right' });
    }

    addWatermark(doc);
    doc.setProperties({
      title: `${data.companyName} - Senfy AI Report`,
      author: 'Senfy AI',
      creator: 'Senfy AI',
      subject: 'Company-specific intelligence report',
    });
    doc.save(`senfy-ai-report-${data.companyName.toLowerCase()}-${now.toISOString().split('T')[0]}.pdf`);
  } catch (error) {
    console.error('CRITICAL PDF ENGINE FAILURE:', error);
  }
}
