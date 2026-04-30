import { useMemo, useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { MetricCard } from '@/components/MetricCard';
import { FilterBar } from '@/components/FilterBar';
import { useData } from '@/contexts/DataContext';
import { REGIONS } from '@/data/mockData';
import { Activity, AlertTriangle, BarChart3, DollarSign, Percent, PieChart as PieIcon } from 'lucide-react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function FinancialAnalytics() {
  const { monthlyData, revenueByRegion, revenueByProduct, expenseCategories } = useData();
  const [timePeriod, setTimePeriod] = useState('Last Year');
  const [region, setRegion] = useState('all');

  const currentProducts = useMemo(() => Array.from(new Set(revenueByProduct?.map((item) => item.product) || [])), [revenueByProduct]);
  const [product, setProduct] = useState('all');

  const filteredMonthly = useMemo(() => {
    let data = [...monthlyData];
    if (timePeriod === 'Last Quarter') data = data.slice(-3);
    else if (timePeriod === 'Last 30 Days') data = data.slice(-2);

    if (region !== 'all') {
      const idx = REGIONS.indexOf(region);
      const mult = 0.6 + idx * 0.1;
      data = data.map((item) => ({ ...item, revenue: Math.round(item.revenue * mult), expenses: Math.round(item.expenses * mult), cashFlow: Math.round(item.cashFlow * mult) }));
    }

    if (product !== 'all') {
      const idx = currentProducts.indexOf(product);
      const mult = 0.5 + idx * 0.12;
      data = data.map((item) => ({ ...item, revenue: Math.round(item.revenue * mult), expenses: Math.round(item.expenses * mult * 0.8), cashFlow: Math.round(item.cashFlow * mult * 0.85) }));
    }

    return data;
  }, [timePeriod, region, product, monthlyData, currentProducts]);

  const totalRevenue = filteredMonthly.reduce((sum, item) => sum + item.revenue, 0);
  const totalExpenses = filteredMonthly.reduce((sum, item) => sum + item.expenses, 0);
  const margin = totalRevenue > 0 ? ((totalRevenue - totalExpenses) / totalRevenue * 100).toFixed(1) : '0';
  const anomalies = filteredMonthly.filter((item) => item.expenses > item.revenue * 0.75).length;

  const fmt = (n: number) => {
    if (n >= 1e9) return `$${(n / 1e9).toFixed(1)}B`;
    if (n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`;
    return `$${(n / 1e3).toFixed(0)}K`;
  };

  const regionChartData = revenueByRegion?.map((item) => ({ ...item, shortRegion: item.region.length > 12 ? item.region.slice(0, 10) : item.region })) || [];
  const cashFlowData = filteredMonthly.map((item) => ({ month: item.month, cashFlow: item.cashFlow }));

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-20">
        <FilterBar
          timePeriod={timePeriod}
          onTimePeriodChange={setTimePeriod}
          region={region}
          onRegionChange={setRegion}
          product={product}
          onProductChange={setProduct}
          regions={REGIONS}
          products={currentProducts}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard title="Total Revenue" value={fmt(totalRevenue)} change="+12.5%" trend="up" icon={<DollarSign className="w-5 h-5 text-primary" />} />
          <MetricCard title="Total Expenses" value={fmt(totalExpenses)} change="+3.2%" trend="up" icon={<Activity className="w-5 h-5 text-destructive" />} />
          <MetricCard title="Profit Margin" value={`${margin}%`} change="+2.1%" trend="up" icon={<Percent className="w-5 h-5 text-success" />} />
          <MetricCard title="Expense Anomalies" value={String(anomalies)} change={anomalies > 0 ? 'Review' : 'None'} trend={anomalies > 0 ? 'down' : 'stable'} icon={<AlertTriangle className="w-5 h-5 text-yellow-500" />} />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="glass-card p-6 lg:col-span-7">
            <div className="mb-8 flex items-center gap-3">
              <BarChart3 className="w-5 h-5 text-primary" />
              <h3 className="text-sm font-black uppercase tracking-widest">Revenue by Region</h3>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={regionChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 18%)" vertical={false} />
                  <XAxis dataKey="shortRegion" tick={{ fill: 'hsl(215, 12%, 50%)', fontSize: 9 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'hsl(215, 12%, 50%)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={fmt} />
                  <Tooltip contentStyle={{ background: 'hsl(225, 20%, 12%)', border: 'none', borderRadius: 12 }} formatter={(value: number) => [fmt(value), 'Revenue']} />
                  <Bar dataKey="revenue" radius={[4, 4, 0, 0]} fill="hsl(185, 72%, 42%)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-6 lg:col-span-5">
            <div className="mb-8 flex items-center gap-3">
              <BarChart3 className="w-5 h-5 text-primary" />
              <h3 className="text-sm font-black uppercase tracking-widest">Revenue by Product</h3>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueByProduct} layout="vertical" margin={{ left: 20 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="product" type="category" tick={{ fill: 'white', fontSize: 9, fontWeight: 'bold' }} axisLine={false} width={90} />
                  <Tooltip contentStyle={{ background: 'hsl(225, 20%, 12%)', border: 'none' }} formatter={(value: number) => [fmt(value), 'Revenue']} />
                  <Bar dataKey="revenue" radius={[0, 4, 4, 0]} barSize={16}>
                    {revenueByProduct?.map((entry, i) => <Cell key={i} fill={`hsl(${14 + i * 20}, 100%, 50%)`} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-6 lg:col-span-7">
            <div className="mb-8 flex items-center gap-3">
              <Activity className="w-5 h-5 text-primary" />
              <h3 className="text-sm font-black uppercase tracking-widest">Cash Flow</h3>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={cashFlowData}>
                  <defs>
                    <linearGradient id="cashGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(160, 72%, 38%)" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="hsl(160, 72%, 38%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 18%)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: 'hsl(215, 12%, 50%)', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'hsl(215, 12%, 50%)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={fmt} />
                  <Tooltip contentStyle={{ background: 'hsl(225, 20%, 12%)', border: 'none', borderRadius: 12 }} formatter={(value: number) => [fmt(value), 'Cash Flow']} />
                  <Area type="monotone" dataKey="cashFlow" stroke="hsl(160, 72%, 38%)" fill="url(#cashGrad)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-6 lg:col-span-5">
            <div className="mb-8 flex items-center gap-3">
              <PieIcon className="w-5 h-5 text-primary" />
              <h3 className="text-sm font-black uppercase tracking-widest">Expense Breakdown</h3>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={expenseCategories} dataKey="amount" nameKey="category" cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={4}>
                    {expenseCategories?.map((entry: any, i: number) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'hsl(225, 20%, 12%)', border: 'none' }} formatter={(value: number) => [fmt(value), 'Expense']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-4">
              {expenseCategories?.map((item: any) => (
                <div key={item.category} className="flex items-center gap-1.5 text-[9px] font-black uppercase">
                  <div className="h-2 w-2 rounded-full" style={{ background: item.color }} />
                  <span className="text-muted-foreground">{item.category}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
