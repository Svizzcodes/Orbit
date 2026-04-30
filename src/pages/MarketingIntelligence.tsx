import { DashboardLayout } from '@/components/DashboardLayout';
import { useData } from '@/contexts/DataContext';
import { ArrowUpRight, CheckCircle2, Globe2, Image as ImageIcon, Rocket, Sparkles, Target, Users, XCircle, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MarketingIntelligence() {
  const { companyName, marketingIntelligence } = useData();

  if (!marketingIntelligence) {
    return (
      <DashboardLayout>
        <div className="flex h-64 items-center justify-center font-display text-muted-foreground animate-pulse">
          Initializing Intelligence Engine...
        </div>
      </DashboardLayout>
    );
  }

  const trends = marketingIntelligence.trends || [];
  const recommendations = marketingIntelligence.recommendations || [];
  const competitors = marketingIntelligence.competitors || [];
  const demographics = marketingIntelligence.demographics || [];
  const whatWorks = marketingIntelligence.whatWorks || [];
  const whatDoesnt = marketingIntelligence.whatDoesnt || [];
  const segments = marketingIntelligence.segments || [];
  const regions = marketingIntelligence.regions || [];
  const sentimentImpact = marketingIntelligence.sentimentImpact || [];
  const featuredTrends = trends.slice(0, 5);

  const resolvedTrendImage = (trend: any, index: number) => {
    if (companyName === 'Tesla' || marketingIntelligence.companyName === 'Tesla') {
      const teslaImages = [
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&q=80&w=1200',
      ];
      return teslaImages[index % teslaImages.length];
    }

    if (companyName === 'Amazon' || marketingIntelligence.companyName === 'Amazon') {
      const amazonImages = [
        'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&q=80&w=1200',
      ];
      return amazonImages[index % amazonImages.length];
    }

    if (companyName === 'Starbucks' || marketingIntelligence.companyName === 'Starbucks') {
      const starbucksImages = [
        'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=1200',
      ];
      return starbucksImages[index % starbucksImages.length];
    }

    return trend.image;
  };

  return (
    <DashboardLayout>
      <div className="relative select-none space-y-24 pb-28">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.14),transparent_38%),radial-gradient(circle_at_top_left,rgba(249,115,22,0.10),transparent_34%)]" />
        <div className="pointer-events-none absolute left-[8%] top-20 -z-10 h-24 w-24 rounded-full border border-white/6 bg-white/[0.02] blur-[1px]" />
        <div className="pointer-events-none absolute right-[12%] top-[18rem] -z-10 h-40 w-40 rounded-full border border-primary/10 bg-primary/[0.03] blur-2xl" />
        <div className="pointer-events-none absolute left-[42%] top-[34rem] -z-10 h-20 w-20 rounded-full border border-white/5 bg-white/[0.02]" />
        <div className="pointer-events-none absolute right-[24%] top-14 -z-10 h-16 w-16 rounded-full bg-primary/10 blur-xl" />
        <div className="pointer-events-none absolute left-[28%] top-[12rem] -z-10 h-px w-28 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="pointer-events-none absolute right-[8%] top-[48rem] -z-10 h-28 w-28 rounded-full border border-orange-400/8 bg-orange-400/[0.03] blur-xl" />
        <div className="pointer-events-none absolute left-[16%] top-[74rem] -z-10 h-px w-36 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />

        <div className="relative grid grid-cols-1 gap-14 xl:grid-cols-[minmax(0,1.1fr)_minmax(340px,0.86fr)] xl:gap-16">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 backdrop-blur-md"
            >
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Live Strategy Layer</span>
            </motion.div>

            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary/70">Marketing Intelligence</p>
              <h1 className="mt-3 text-5xl font-black uppercase tracking-tighter leading-[0.9] text-white md:text-7xl">
                BRAND
                <br />
                <span className="text-gradient-primary">MOMENTUM</span>
              </h1>
            </div>

            <p className="max-w-2xl text-lg font-medium leading-relaxed text-muted-foreground">
              Decoding growth patterns for <span className="font-bold text-white">{companyName || marketingIntelligence.companyName}</span> with company-specific audience signals, campaign formats, and competitive pressure mapping.
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {demographics.map((item: any, index: number) => (
                <motion.div
                  key={item.category}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-2xl border border-cyan-400/10 bg-gradient-to-br from-white/6 to-white/[0.03] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.18)]"
                >
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{item.category}</p>
                  <p className="mt-3 text-sm font-black text-white">{item.value}</p>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{item.insight}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-10 xl:pt-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="glass-card overflow-hidden border-cyan-400/10 p-0 shadow-[0_20px_70px_rgba(0,0,0,0.28)]"
            >
              <div className="flex items-center justify-between border-b border-white/5 bg-gradient-to-r from-cyan-500/8 via-transparent to-orange-400/8 px-5 py-4">
                <div className="flex items-center gap-3">
                  <ImageIcon className="h-5 w-5 text-primary" />
                  <div>
                    <h2 className="text-base font-black uppercase tracking-widest">Growth Campaign / Trend Suggestions</h2>
                    <p className="text-xs text-muted-foreground">Featured first so the page opens visually strong</p>
                  </div>
                </div>
                <span className="rounded-full bg-white/5 px-2 py-1 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Featured</span>
              </div>

              <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 2xl:grid-cols-3">
                {featuredTrends.map((trend: any, index: number) => (
                  <motion.div
                    key={trend.title}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 }}
                    className="group overflow-hidden rounded-2xl border border-white/6 bg-gradient-to-br from-white/7 to-white/[0.03] shadow-[0_12px_36px_rgba(0,0,0,0.2)]"
                  >
                    <div className="flex h-full flex-col">
                      <div className="relative h-28 overflow-hidden">
                        <img
                          src={resolvedTrendImage(trend, index)}
                          alt={trend.title}
                          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                      </div>
                      <div className="flex h-full flex-col space-y-3.5 p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-2">
                            <Zap className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <h3 className="text-sm font-black uppercase tracking-tight text-white">{trend.title}</h3>
                          </div>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-white/35 transition-colors group-hover:text-primary" />
                        </div>
                        <p className="text-[13px] leading-relaxed text-muted-foreground">{trend.description}</p>
                        <div className="mt-auto rounded-2xl bg-gradient-to-r from-cyan-500/10 to-orange-400/10 p-2.5 text-[9px] font-black uppercase leading-relaxed text-white/90">
                          {trend.suggestion}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card border-orange-400/10 p-6 shadow-[0_16px_42px_rgba(0,0,0,0.18)]"
            >
              <div className="mb-5 flex items-center gap-3">
                <Target className="h-5 w-5 text-orange-300" />
                <div>
                  <h2 className="text-sm font-black uppercase tracking-widest">Sentiment Impact Analysis</h2>
                  <p className="text-xs text-muted-foreground">How customer voice shifts campaign direction</p>
                </div>
              </div>
              <div className="space-y-5">
                {sentimentImpact.map((item: any) => (
                  <div key={item.title} className="rounded-2xl border border-orange-400/8 bg-gradient-to-br from-white/6 to-white/[0.03] p-4 shadow-[0_10px_28px_rgba(0,0,0,0.16)]">
                    <p className="text-sm font-bold text-white">{item.title}</p>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 xl:grid-cols-2">
          <div className="glass-card border-cyan-400/10 p-6 shadow-[0_16px_42px_rgba(0,0,0,0.16)]">
            <div className="mb-5 flex items-center gap-3">
              <Users className="h-5 w-5 text-cyan-300" />
              <div>
                <h2 className="text-sm font-black uppercase tracking-widest">Customer Segments</h2>
                <p className="text-xs text-muted-foreground">Who moves the business and why</p>
              </div>
            </div>
            <div className="space-y-5">
              {segments.map((segment: any) => (
                <div key={segment.name} className="rounded-2xl border border-cyan-400/8 bg-gradient-to-br from-white/6 to-white/[0.03] p-5 transition-all hover:border-primary/20">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-black text-white">{segment.name}</p>
                    <span className="rounded-full bg-primary/10 px-2 py-1 text-[10px] font-black uppercase tracking-wider text-primary">{segment.value}% share</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{segment.insight}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card border-orange-400/10 p-6 shadow-[0_16px_42px_rgba(0,0,0,0.16)]">
            <div className="mb-5 flex items-center gap-3">
              <Globe2 className="h-5 w-5 text-orange-300" />
              <div>
                <h2 className="text-sm font-black uppercase tracking-widest">Target Regions</h2>
                <p className="text-xs text-muted-foreground">Where momentum is strongest or weakest</p>
              </div>
            </div>
            <div className="space-y-5">
              {regions.map((region: any) => (
                <div key={region.name} className="rounded-2xl border border-orange-400/8 bg-gradient-to-br from-white/6 to-white/[0.03] p-5 transition-all hover:border-primary/20">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-black text-white">{region.name}</p>
                    <span className={`w-fit rounded-full px-2 py-1 text-[10px] font-black uppercase tracking-wider ${region.trend === 'up' ? 'bg-success/10 text-success' : region.trend === 'down' ? 'bg-destructive/10 text-destructive' : 'bg-white/10 text-muted-foreground'}`}>
                      {region.trend}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{region.rationale}</p>
                  <p className="mt-2 text-xs font-black text-white/80">Sentiment: {region.sentiment}%</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 xl:grid-cols-2">
          <div className="space-y-8">
            <div className="flex items-center gap-3 px-2">
              <Rocket className="h-5 w-5 text-cyan-300" />
              <h2 className="text-3xl font-black uppercase tracking-tighter">AI <span className="text-primary">Recommendations</span></h2>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {recommendations.map((item: any) => (
                <motion.div
                  key={`${item.strategy}-${item.region}`}
                  whileHover={{ y: -5 }}
                  className="rounded-3xl border border-cyan-400/8 bg-gradient-to-br from-cyan-500/[0.08] to-white/[0.03] p-6 transition-all hover:border-primary/30 shadow-[0_14px_40px_rgba(0,0,0,0.16)]"
                >
                  <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Rocket className="h-4 w-4" />
                  </div>
                  <p className="text-xs font-bold leading-relaxed text-white">{item.strategy}</p>
                  <p className="mt-3 text-[11px] font-black uppercase tracking-wider text-primary/80">{item.region}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-3 px-2">
              <Target className="h-5 w-5 text-orange-300" />
              <h2 className="text-3xl font-black uppercase tracking-tighter">Competitive <span className="text-primary">Radar</span></h2>
            </div>
            <div className="grid grid-cols-1 gap-5">
              {competitors.map((competitor: any) => (
                <div key={competitor.name} className="glass-card relative overflow-hidden border-orange-400/10 p-6 transition-all hover:border-primary/20 shadow-[0_14px_40px_rgba(0,0,0,0.18)]">
                  <div className="absolute -right-4 -top-4 opacity-5">
                    <Globe2 className="h-24 w-24" />
                  </div>
                  <h3 className="mb-4 text-xl font-black uppercase tracking-tight text-white">{competitor.name}</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-widest text-success">Strength</p>
                      <p className="mt-1 text-xs font-bold text-white/80">{competitor.strength}</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-widest text-destructive">Weakness</p>
                      <p className="mt-1 text-xs font-bold text-white/80">{competitor.weakness}</p>
                    </div>
                    <div className="border-t border-white/5 pt-3">
                      <p className="text-[9px] font-black uppercase tracking-widest text-primary">Strategy Gap</p>
                      <p className="mt-1 text-[11px] italic leading-relaxed text-white/65">{competitor.gap}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 xl:grid-cols-2">
          <div className="glass-card border-success/10 bg-success/[0.02] p-8 shadow-[0_16px_42px_rgba(0,0,0,0.16)]">
            <div className="mb-8 flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6 text-success" />
              <div>
                <h2 className="text-xl font-black uppercase tracking-tight">DOs</h2>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">What works and should be doubled down on</p>
              </div>
            </div>
            <div className="space-y-5">
              {whatWorks.map((item: any) => (
                <div key={item.item} className="group flex flex-col gap-2 rounded-2xl border border-white/5 bg-white/5 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs font-black uppercase text-white">{item.item}</span>
                  <span className="rounded-full bg-success/10 px-3 py-1 text-[10px] font-black uppercase text-success transition-colors group-hover:bg-success/20">{item.impact}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card border-destructive/10 bg-destructive/[0.02] p-8 shadow-[0_16px_42px_rgba(0,0,0,0.16)]">
            <div className="mb-8 flex items-center gap-3">
              <XCircle className="h-6 w-6 text-destructive" />
              <div>
                <h2 className="text-xl font-black uppercase tracking-tight">DON&apos;Ts</h2>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">What doesn&apos;t work and should be avoided or fixed</p>
              </div>
            </div>
            <div className="space-y-5">
              {whatDoesnt.map((item: any) => (
                <div key={item.item} className="group flex flex-col gap-2 rounded-2xl border border-white/5 bg-white/5 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs font-black uppercase text-white">{item.item}</span>
                  <span className="rounded-full bg-destructive/10 px-3 py-1 text-[10px] font-black uppercase text-destructive transition-colors group-hover:bg-destructive/20">{item.impact}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
