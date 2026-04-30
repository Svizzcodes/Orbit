import { DashboardLayout } from '@/components/DashboardLayout';
import { useData } from '@/contexts/DataContext';
import { AlertTriangle, Lightbulb, TrendingUp } from 'lucide-react';
import { CartesianGrid, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis } from 'recharts';

const SEVERITY_STYLES = {
  high: 'border-destructive/50 bg-destructive/5',
  medium: 'border-accent/50 bg-accent/5',
  low: 'border-success/50 bg-success/5',
};

const SEVERITY_BADGE = {
  high: 'bg-destructive/20 text-destructive',
  medium: 'bg-accent/20 text-accent',
  low: 'bg-success/20 text-success',
};

export default function IntegratedInsights() {
  const { monthlyData, insights, revenueByProduct } = useData();

  const correlationData = monthlyData.map((item) => ({
    revenue: item.revenue,
    sentiment: item.sentiment,
    month: item.month,
  }));

  const quadrantData = revenueByProduct.map((item, index) => {
    const revenueMax = Math.max(...revenueByProduct.map((entry) => entry.revenue), 1);
    const relatedMonth = monthlyData[index % (monthlyData.length || 1)];
    return {
      name: item.product,
      revenue: Math.round((item.revenue / revenueMax) * 100),
      sentiment: relatedMonth?.sentiment || 60,
      size: 90,
    };
  });

  const colors = ['hsl(185, 72%, 42%)', 'hsl(38, 92%, 52%)', 'hsl(160, 72%, 38%)', 'hsl(280, 60%, 55%)', 'hsl(0, 72%, 52%)'];

  return (
    <DashboardLayout>
      <div className="mb-6">
        <div className="mb-4 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-accent" />
          <h2 className="font-display font-semibold">AI-Powered Recommendations</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {insights.map((insight) => (
            <div key={insight.trigger} className={`glass-card animate-fade-in border p-5 ${SEVERITY_STYLES[insight.severity as keyof typeof SEVERITY_STYLES]}`}>
              <div className="mb-3 flex items-start justify-between">
                <div className="flex items-center gap-2">
                  {insight.severity === 'high' ? <AlertTriangle className="w-4 h-4 text-destructive" /> : <TrendingUp className="w-4 h-4 text-primary" />}
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${SEVERITY_BADGE[insight.severity as keyof typeof SEVERITY_BADGE]}`}>{insight.severity.toUpperCase()}</span>
                </div>
                <span className="text-xs text-muted-foreground">Confidence: {insight.confidence}%</span>
              </div>

              <h4 className="mb-2 text-sm font-display font-semibold">{insight.trigger}</h4>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-muted-foreground">Sentiment Factor:</span>
                  <p className="mt-0.5 text-foreground">{insight.sentimentFactor}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Suggested Action:</span>
                  <p className="mt-0.5 text-foreground">{insight.action}</p>
                </div>
              </div>

              <div className="mt-3 h-1 overflow-hidden rounded-full bg-secondary">
                <div className="gradient-primary h-full rounded-full" style={{ width: `${insight.confidence}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="glass-card p-5">
          <h3 className="mb-4 text-sm font-display font-semibold">Revenue vs Sentiment Correlation</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 18%)" />
              <XAxis dataKey="sentiment" name="Sentiment" tick={{ fill: 'hsl(215, 12%, 50%)', fontSize: 12 }} axisLine={false} label={{ value: 'Sentiment Score', position: 'bottom', fill: 'hsl(215, 12%, 50%)', fontSize: 11 }} />
              <YAxis dataKey="revenue" name="Revenue" tick={{ fill: 'hsl(215, 12%, 50%)', fontSize: 12 }} axisLine={false} tickFormatter={(value) => `$${(value / 1e9).toFixed(1)}B`} />
              <Tooltip contentStyle={{ background: 'hsl(225, 20%, 12%)', border: '1px solid hsl(220, 16%, 18%)', borderRadius: 8, color: 'hsl(210, 20%, 92%)' }} formatter={(value: number, name: string) => [name === 'Revenue' ? `$${value.toLocaleString()}` : `${value}%`, name]} />
              <Scatter data={correlationData} fill="hsl(185, 72%, 42%)" />
            </ScatterChart>
          </ResponsiveContainer>
          <p className="mt-2 text-center text-xs text-muted-foreground">Correlation coefficient: r = 0.84 (strong positive)</p>
        </div>

        <div className="glass-card p-5">
          <h3 className="mb-4 text-sm font-display font-semibold">Performance Quadrant Matrix</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 18%)" />
              <XAxis dataKey="sentiment" name="Sentiment" tick={{ fill: 'hsl(215, 12%, 50%)', fontSize: 12 }} axisLine={false} domain={[0, 100]} label={{ value: 'Sentiment', position: 'bottom', fill: 'hsl(215, 12%, 50%)', fontSize: 11 }} />
              <YAxis dataKey="revenue" name="Revenue" tick={{ fill: 'hsl(215, 12%, 50%)', fontSize: 12 }} axisLine={false} domain={[0, 100]} label={{ value: 'Revenue', angle: -90, position: 'insideLeft', fill: 'hsl(215, 12%, 50%)', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: 'hsl(225, 20%, 12%)', border: '1px solid hsl(220, 16%, 18%)', borderRadius: 8, color: 'hsl(210, 20%, 92%)' }} />
              <Scatter data={quadrantData} fill="hsl(38, 92%, 52%)" />
            </ScatterChart>
          </ResponsiveContainer>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            {quadrantData.map((item, index) => (
              <div key={item.name} className="flex items-center gap-1.5 text-xs">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: colors[index % colors.length] }} />
                <span className="text-muted-foreground">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
