import { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { generatePdfReport } from '@/utils/generatePdfReport';
import { Download, FileText, Globe2, Heart, Lightbulb, Loader2, Shield, Tags } from 'lucide-react';

export default function Reports() {
  const { user } = useAuth();
  const {
    companyName,
    monthlyData,
    expenseCategories,
    sentimentOverview,
    insights,
    liveSignals,
    regionalInsights,
    marketingIntelligence,
    revenueByProduct,
    topComplaints,
  } = useData();
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const totalRev = monthlyData.reduce((sum, item) => sum + item.revenue, 0);
  const totalExp = monthlyData.reduce((sum, item) => sum + item.expenses, 0);

  const downloadReport = () => {
    setGenerating(true);
    setTimeout(() => {
      generatePdfReport({
        companyName: companyName || user?.companyName || 'Company',
        monthlyData,
        expenseCategories,
        sentimentOverview,
        insights,
        liveSignals,
        regionalInsights,
        marketingIntelligence,
        revenueByProduct,
        topComplaints,
      });
      setGenerating(false);
      setGenerated(true);
    }, 500);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          <h2 className="font-display text-lg font-semibold">Generate Professional Report</h2>
        </div>

        <div className="glass-card p-6">
          <h3 className="mb-4 text-sm font-semibold">Report Contents</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { icon: Tags, label: 'Financial Mix', desc: 'Correct product categories, margins, and expense allocation' },
              { icon: Heart, label: 'Sentiment Intelligence', desc: 'Overall breakdown, live signals, complaints, and regional explanation' },
              { icon: Globe2, label: 'Marketing Intelligence', desc: 'Trends, target regions, competitor analysis, and customer segments' },
              { icon: Lightbulb, label: 'AI Recommendations', desc: 'Company-specific actions tied to sentiment and business context' },
              { icon: Shield, label: 'Consistency', desc: 'Matches the corrected dashboard structure and content' },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3 rounded-lg bg-secondary/30 p-3">
                <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="mb-4 text-sm font-semibold">Report Preview</h3>
          <div className="grid grid-cols-1 gap-4 text-xs md:grid-cols-3">
            <div className="rounded-2xl bg-secondary/40 p-4">
              <p className="text-muted-foreground">Financial</p>
              <p className="mt-2">Revenue: ${totalRev.toLocaleString()}</p>
              <p>Expenses: ${totalExp.toLocaleString()}</p>
              <p>Top category: {revenueByProduct[0]?.product || 'N/A'}</p>
            </div>
            <div className="rounded-2xl bg-secondary/40 p-4">
              <p className="text-muted-foreground">Sentiment</p>
              <p className="mt-2">Overall: {sentimentOverview.overall}%</p>
              <p>Positive: {sentimentOverview.positive}%</p>
              <p>Top complaint: {topComplaints[0]?.keyword || 'N/A'}</p>
            </div>
            <div className="rounded-2xl bg-secondary/40 p-4">
              <p className="text-muted-foreground">Marketing</p>
              <p className="mt-2">Trend cards: {marketingIntelligence?.trends?.length || 0}</p>
              <p>Recommendations: {marketingIntelligence?.recommendations?.length || 0}</p>
              <p>Competitors: {marketingIntelligence?.competitors?.length || 0}</p>
            </div>
          </div>
        </div>

        <button
          onClick={downloadReport}
          disabled={generating}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-lg gradient-primary font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {generating ? <><Loader2 className="h-5 w-5 animate-spin" /> Generating PDF...</> : <><Download className="h-5 w-5" /> Download Professional PDF Report</>}
        </button>

        {generated && <p className="text-center text-xs text-success">PDF report generated with company-specific financial, sentiment, and marketing content.</p>}
      </div>
    </DashboardLayout>
  );
}
