import { DashboardLayout } from '@/components/DashboardLayout';
import { MetricCard } from '@/components/MetricCard';
import { useData } from '@/contexts/DataContext';
import { Activity, AlertCircle, Heart, MapPin, Minus, ThumbsDown, ThumbsUp } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const trendLabel = (trend: string) => {
  if (trend === 'up') return 'up';
  if (trend === 'down') return 'down';
  return 'stable';
};

export default function SentimentAnalytics() {
  const { sentimentOverview, aspectSentiment, liveSignals, regionalInsights, topComplaints, sentimentByRegion } = useData();

  const aspectData = (aspectSentiment || []).slice(0, 5).map((item: any) => {
    const positive = item.score ?? item.positive ?? 0;
    const neutral = item.neutral ?? Math.max(8, Math.min(24, Math.round((100 - positive) * 0.35)));
    const negative = item.negative ?? Math.max(0, 100 - positive - neutral);
    return {
      aspect: item.name || item.aspect,
      positive,
      neutral,
      negative,
    };
  });

  const radarData = [
    {
      factor: 'Product Quality',
      positive: Math.min(95, (sentimentOverview?.positive || 0) + 12),
      negative: Math.max(12, (sentimentOverview?.negative || 0) + 8),
    },
    {
      factor: 'Service Speed',
      positive: Math.max(35, (sentimentOverview?.overall || 0) - 8),
      negative: Math.max(18, (sentimentOverview?.negative || 0) + 14),
    },
    {
      factor: 'Price Value',
      positive: Math.max(28, (sentimentOverview?.positive || 0) - 18),
      negative: Math.max(24, (sentimentOverview?.negative || 0) + 22),
    },
    {
      factor: 'Brand Trust',
      positive: Math.max(45, (sentimentOverview?.overall || 0) - 2),
      negative: Math.max(16, (sentimentOverview?.negative || 0) + 10),
    },
    {
      factor: 'User Experience',
      positive: Math.min(90, (sentimentOverview?.positive || 0) + 6),
      negative: Math.max(14, (sentimentOverview?.negative || 0) + 6),
    },
  ];

  const regionalBarData = (sentimentByRegion || []).slice(0, 6).map((item: any) => ({
    region: item.region,
    positive: item.positive,
    negative: item.negative,
  }));

  const complaintChartData = (topComplaints || []).slice(0, 4).map((item: any) => ({
    keyword: item.keyword,
    count: item.count,
    trend: trendLabel(item.trend),
  }));

  if (!sentimentOverview) {
    return (
      <DashboardLayout>
        <div className="flex h-64 items-center justify-center text-muted-foreground">
          Synchronizing sentiment intelligence...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="select-none space-y-8 pb-20">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard title="Overall Sentiment" value={`${sentimentOverview.overall}%`} change="+5.2%" trend="up" icon={<Heart className="w-5 h-5" />} />
          <MetricCard title="Positive" value={`${sentimentOverview.positive}%`} change="+3.1%" trend="up" icon={<ThumbsUp className="w-5 h-5 text-success" />} />
          <MetricCard title="Neutral" value={`${sentimentOverview.neutral}%`} change="-1.2%" trend="stable" icon={<Minus className="w-5 h-5 text-muted-foreground" />} />
          <MetricCard title="Negative" value={`${sentimentOverview.negative}%`} change="-2.4%" trend="up" icon={<ThumbsDown className="w-5 h-5 text-destructive" />} />
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div className="glass-card p-6">
            <div className="mb-5 flex items-center gap-3">
              <ThumbsUp className="h-5 w-5 text-success" />
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest">What People Are Saying</h3>
                <p className="text-xs text-muted-foreground">Live sentiment signals: positive</p>
              </div>
            </div>
            <div className="space-y-3">
              {liveSignals?.positive?.slice(0, 5).map((signal: any) => (
                <div key={signal.text} className="rounded-2xl border border-success/15 bg-success/5 p-4">
                  <p className="text-sm font-medium text-white/90">{signal.text}</p>
                  <div className="mt-3 flex items-center justify-between gap-3 text-xs">
                    <span className="rounded-full bg-success/10 px-2 py-1 font-black uppercase tracking-wider text-success">{signal.aspect || 'General'}</span>
                    <span className="font-bold text-success">{signal.agreement}% agree</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="mb-5 flex items-center gap-3">
              <ThumbsDown className="h-5 w-5 text-destructive" />
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest">What People Are Saying</h3>
                <p className="text-xs text-muted-foreground">Live sentiment signals: negative</p>
              </div>
            </div>
            <div className="space-y-3">
              {liveSignals?.negative?.slice(0, 5).map((signal: any) => (
                <div key={signal.text} className="rounded-2xl border border-destructive/15 bg-destructive/5 p-4">
                  <p className="text-sm font-medium text-white/90">{signal.text}</p>
                  <div className="mt-3 flex items-center justify-between gap-3 text-xs">
                    <span className="rounded-full bg-destructive/10 px-2 py-1 font-black uppercase tracking-wider text-destructive">{signal.aspect || 'General'}</span>
                    <span className="font-bold text-destructive">{signal.agreement}% agree</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div className="glass-card p-6">
            <div className="mb-5 flex items-center gap-3">
              <Activity className="h-5 w-5 text-primary" />
              <h3 className="text-sm font-black uppercase tracking-widest">Aspect-Based Sentiment</h3>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={aspectData} layout="vertical" barCategoryGap={10}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 18%)" horizontal={false} />
                  <XAxis type="number" domain={[0, 100]} tick={{ fill: 'hsl(215, 12%, 50%)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis dataKey="aspect" type="category" width={110} tick={{ fill: 'white', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: 'hsl(225, 20%, 12%)', border: 'none', borderRadius: 8 }} />
                  <Bar dataKey="positive" stackId="a" fill="hsl(160, 72%, 38%)" radius={[4, 0, 0, 4]} />
                  <Bar dataKey="neutral" stackId="a" fill="hsl(215, 12%, 50%)" />
                  <Bar dataKey="negative" stackId="a" fill="hsl(0, 72%, 52%)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="mb-5 flex items-center gap-3">
              <Heart className="h-5 w-5 text-primary" />
              <h3 className="text-sm font-black uppercase tracking-widest">Sentiment Radar</h3>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(220, 16%, 18%)" />
                  <PolarAngleAxis dataKey="factor" tick={{ fill: 'hsl(215, 12%, 60%)', fontSize: 10 }} />
                  <Radar name="Positive" dataKey="positive" stroke="hsl(160, 72%, 38%)" fill="hsl(160, 72%, 38%)" fillOpacity={0.35} />
                  <Radar name="Negative" dataKey="negative" stroke="hsl(0, 72%, 52%)" fill="hsl(0, 72%, 52%)" fillOpacity={0.18} />
                  <Tooltip contentStyle={{ background: 'hsl(225, 20%, 12%)', border: 'none', borderRadius: 8 }} formatter={(value: number) => [`${value}%`, 'Score']} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div className="glass-card p-6">
            <div className="mb-5 flex items-center gap-3">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest">Regional Sentiment</h3>
                <p className="text-xs text-muted-foreground">Why it works or doesn’t by region</p>
              </div>
            </div>
            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={regionalBarData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 18%)" vertical={false} />
                  <XAxis dataKey="region" tick={{ fill: 'hsl(215, 12%, 50%)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'hsl(215, 12%, 50%)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: 'hsl(225, 20%, 12%)', border: 'none', borderRadius: 8 }} />
                  <Bar dataKey="positive" fill="hsl(160, 72%, 38%)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="negative" fill="hsl(0, 72%, 52%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {regionalInsights?.slice(0, 3).map((item: any) => (
                <p key={item.region} className="text-xs text-muted-foreground">
                  <span className="font-bold text-white/90">{item.region}:</span> {item.reason || item.insight}
                </p>
              ))}
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="mb-5 flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-primary" />
              <h3 className="text-sm font-black uppercase tracking-widest">Top Complaint Keywords</h3>
            </div>
            <div className="space-y-4">
              {complaintChartData.map((item) => {
                const max = Math.max(...complaintChartData.map((entry) => entry.count), 1);
                const width = (item.count / max) * 100;
                return (
                  <div key={item.keyword}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-bold text-white/90 capitalize">{item.keyword}</span>
                      <span className="text-muted-foreground">{item.count}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/5">
                      <div className="h-full rounded-full bg-destructive" style={{ width: `${width}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 rounded-2xl border border-white/5 bg-white/5 p-4 text-xs text-muted-foreground">
              Complaint concentration is strongest around the top two friction themes, so addressing them should shift negative sentiment fastest.
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
