import { useState, useMemo } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { MetricCard } from '@/components/MetricCard';
import { FilterBar } from '@/components/FilterBar';
import { DataUpload } from '@/components/DataUpload';
import { useData } from '@/contexts/DataContext';
import { DollarSign, TrendingDown, BarChart3, Activity, Heart, Shield, TrendingUp, ArrowUpRight } from 'lucide-react';
import { PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, LineChart, Line } from 'recharts';
import { motion } from 'framer-motion';

export default function Overview() {
  const { monthlyData, expenseCategories, sentimentOverview } = useData();
  const [timePeriod, setTimePeriod] = useState('Last Year');

  const filteredData = useMemo(() => {
    if (timePeriod === 'Last 7 Days') return monthlyData.slice(-1);
    if (timePeriod === 'Last 30 Days') return monthlyData.slice(-2);
    if (timePeriod === 'Last Quarter') return monthlyData.slice(-3);
    return monthlyData;
  }, [timePeriod, monthlyData]);

  const totalRevenue = filteredData.reduce((s, d) => s + d.revenue, 0);
  const totalExpenses = filteredData.reduce((s, d) => s + d.expenses, 0);
  const netProfit = totalRevenue - totalExpenses;
  const cashFlow = filteredData.reduce((s, d) => s + d.cashFlow, 0);

  const fmt = (n: number) => {
    if (n >= 1e9) return `$${(n / 1e9).toFixed(1)}B`;
    if (n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`;
    return `$${(n / 1e3).toFixed(0)}K`;
  };

  return (
    <DashboardLayout>
      <div className="select-none space-y-8 pb-20">
        
        {/* --- DYNAMIC HEADER --- */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
           <div>
              <h2 className="text-3xl font-black tracking-tighter uppercase text-white">System <span className="text-primary">Overview</span></h2>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Intelligence Node: Active</p>
           </div>
           <div className="flex items-center gap-3">
              <DataUpload />
           </div>
        </div>

        <FilterBar timePeriod={timePeriod} onTimePeriodChange={setTimePeriod} />

        {/* --- KPI HUB --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <MetricCard title="Gross Revenue" value={fmt(totalRevenue)} change="+12.5%" trend="up" icon={<DollarSign className="w-5 h-5 text-primary" />} />
          <MetricCard title="Burn Rate" value={fmt(totalExpenses)} change="+3.2%" trend="up" icon={<TrendingDown className="w-5 h-5 text-destructive" />} />
          <MetricCard title="Net Yield" value={fmt(netProfit)} change="+18.4%" trend="up" icon={<BarChart3 className="w-5 h-5 text-success" />} />
          <MetricCard title="Liquidity" value={fmt(cashFlow)} change="-2.1%" trend="down" icon={<Activity className="w-5 h-5 text-yellow-500" />} />
          <MetricCard title="Affinity" value={`${sentimentOverview?.overall || 0}%`} change="+5pts" trend="up" icon={<Heart className="w-5 h-5 text-primary" />} />
          <MetricCard title="Risk Rating" value="Minimal" change="Secure" trend="stable" icon={<Shield className="w-5 h-5 text-primary" />} />
        </div>

        {/* --- CORE VISUALS --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Revenue Trajectory */}
          <div className="lg:col-span-8 glass-card p-6">
            <div className="flex items-center justify-between mb-8">
               <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h3 className="text-sm font-black uppercase tracking-widest">Revenue Trajectory</h3>
               </div>
               <button className="text-[10px] font-black uppercase text-primary flex items-center gap-1 hover:underline">
                  Deep Audit <ArrowUpRight className="w-3 h-3" />
               </button>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={filteredData}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(14, 100%, 50%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(14, 100%, 50%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 18%)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: 'hsl(215, 12%, 50%)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'hsl(215, 12%, 50%)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={fmt} />
                  <Tooltip contentStyle={{ background: 'hsl(225, 20%, 12%)', border: 'none', borderRadius: 12 }} formatter={(v: number) => [fmt(v), 'Revenue']} />
                  <Area type="monotone" dataKey="revenue" stroke="hsl(14, 100%, 50%)" fill="url(#revGrad)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Allocation */}
          <div className="lg:col-span-4 glass-card p-6">
            <h3 className="text-sm font-black uppercase tracking-widest mb-8 text-primary/80">Resource Allocation</h3>
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={expenseCategories} dataKey="amount" nameKey="category" cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={4}>
                    {expenseCategories.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'hsl(225, 20%, 12%)', border: 'none', borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-6">
              {expenseCategories.map(c => (
                <div key={c.category} className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/5">
                  <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: c.color }} />
                  <span className="text-[10px] font-black uppercase text-muted-foreground truncate">{c.category}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sentiment Pulse */}
          <div className="lg:col-span-12 glass-card p-6">
            <div className="flex items-center gap-3 mb-8">
               <Heart className="w-5 h-5 text-primary" />
               <h3 className="text-sm font-black uppercase tracking-widest">Sentiment Pulse Evolution</h3>
            </div>
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={filteredData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 18%)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: 'hsl(215, 12%, 50%)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'hsl(215, 12%, 50%)', fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={{ background: 'hsl(225, 20%, 12%)', border: 'none', borderRadius: 12 }} />
                  <Line type="monotone" dataKey="sentiment" stroke="hsl(14, 100%, 50%)" strokeWidth={3} dot={{ r: 4, fill: 'hsl(14, 100%, 50%)', strokeWidth: 2, stroke: '#fff' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
