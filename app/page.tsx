'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { 
  Users, 
  CalendarCheck, 
  Zap, 
  Plus, 
  MoreHorizontal, 
  User as UserIcon,
  Sparkles
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  ResponsiveContainer, 
  Tooltip, 
  Cell
} from 'recharts';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { useLanguage } from '@/app/contexts/language-context';
import { useSupabase } from '@/app/contexts/supabase-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const chartData7Days = [
  { name: 'MON', value: 40 },
  { name: 'TUE', value: 55 },
  { name: 'WED', value: 45 },
  { name: 'THU', value: 70 },
  { name: 'FRI', value: 60 },
  { name: 'SAT', value: 85, highlight: true },
  { name: 'SUN', value: 75 },
];

const chartData30Days = [
  { name: 'WK 1', value: 240 },
  { name: 'WK 2', value: 355 },
  { name: 'WK 3', value: 245 },
  { name: 'WK 4', value: 470, highlight: true },
];

const hotLeads = [
  { name: 'Sarah Jenkins', role: 'VP Operations @ MetalFlow', score: 98, time: '2 mins ago', info: 'Opened email 3x' },
  { name: 'Marcus Chen', role: 'Director of Plant @ ChemCorp', score: 92, time: '15 mins ago', info: 'Clicked Demo link' },
  { name: 'Elena Rodriguez', role: 'Founder @ AutoParts Ind', score: 89, time: '1 hour ago', info: 'Replied to sequence' },
];

const campaigns = [
  { name: 'Q3 Enterprise Outreach', status: 'Active', leads: 450, open: '64.2%', reply: '12.5%' },
  { name: 'Industrial Tier 1 Partners', status: 'Active', leads: 215, open: '58.8%', reply: '8.2%' },
];

export default function Dashboard() {
  const { t, language } = useLanguage();
  const { user, loading } = useSupabase();
  const router = useRouter();
  const [timeRange, setTimeRange] = useState<'7' | '30'>('7');

  useEffect(() => {
    console.log('Dashboard: Auth State Observed', { user: !!user, loading });
    if (!loading && !user) {
      console.log('Dashboard: User not authenticated, redirecting to login');
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-bg-main">
        <Navbar />
        <main className="flex-1 mt-20 pb-8 pt-12 px-10 max-w-7xl mx-auto w-full">
          <div className="space-y-8">
            <div className="space-y-4">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-20 w-3/4" />
            </div>
            <div className="grid grid-cols-4 gap-0 border border-bg-tertiary">
              {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-48 rounded-none border-r border-bg-tertiary" />)}
            </div>
            <div className="grid grid-cols-12 gap-0 border border-bg-tertiary">
              <div className="col-span-8 p-10 border-r border-bg-tertiary">
                <Skeleton className="h-64 w-full" />
              </div>
              <div className="col-span-4 p-10">
                <Skeleton className="h-full w-full" />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!user) {
    return null; // The useEffect handles redirect
  }
  
  const currentChartData = timeRange === '7' ? chartData7Days : chartData30Days;

  return (
    <div className="flex flex-col min-h-screen bg-bg-main">
      <Navbar />
      
      <main className="flex-1 mt-20 pb-20 md:pb-8 pt-6 md:pt-12 px-6 md:px-10 max-w-7xl mx-auto w-full">
        <header className="mb-8 md:mb-12 border-b border-bg-tertiary pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="uppercase tracking-[0.2em] text-[10px] font-bold text-brand-blue mb-3 block">{t('dashboard.journal')}</span>
            <h1 className="text-4xl md:text-5xl font-sans font-black tracking-tight text-text-primary">
              {t('dashboard.title')}
              <span className="block text-brand-blue">{t('dashboard.subtitle')}</span>
            </h1>
          </div>
          <p className="text-xs md:text-sm font-sans text-text-secondary max-w-xs md:text-right">
            {t('dashboard.metrics_subtitle')}
          </p>
        </header>

        {/* AI Actionable Insight */}
        <div className="mb-12 p-6 bg-brand-blue text-white rounded-2xl flex flex-col md:flex-row items-center gap-6 shadow-lg shadow-brand-blue/20">
          <div className="h-12 w-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
            <Sparkles size={24} />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-lg font-bold tracking-tight">Próximo Passo Recomendado por IA</h3>
            <p className="text-sm opacity-90 mt-1">A Sarah Jenkins da MetalFlow abriu sua proposta 3 vezes na última hora. Recomendamos enviar o link do catálogo técnico para fechamento agora.</p>
          </div>
          <button className="px-6 py-3 bg-white text-brand-blue rounded-xl font-black text-xs uppercase tracking-widest hover:bg-bg-tertiary transition-all">
            Enviar agora
          </button>
        </div>

        {/* Top Metrics Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-b border-bg-tertiary bg-white">
          <MetricCard 
            title={t('dashboard.total_leads')} 
            value="1,284" 
            change="+12%" 
            icon={<Users size={16} />} 
          />
          <MetricCard 
            title={t('dashboard.meetings')} 
            value="42" 
            change="+4%" 
            className="sm:border-l border-bg-tertiary"
            icon={<CalendarCheck size={16} />} 
          />
          <MetricCard 
            title={t('dashboard.campaigns')} 
            value="8" 
            change="Optimal" 
            className="sm:border-l border-bg-tertiary"
            icon={<Zap size={16} />} 
          />
          <div className="border-t sm:border-t-0 sm:border-l border-bg-tertiary p-8 flex flex-col items-center justify-center text-center bg-bg-secondary/20">
            <div className="relative w-20 h-20 flex items-center justify-center mb-4">
              <svg className="w-full h-full transform -rotate-90">
                <circle 
                  cx="40" cy="40" r="38" 
                  fill="transparent" 
                  stroke="var(--color-bg-tertiary)" 
                  strokeWidth="1.5" 
                />
                <circle 
                  cx="40" cy="40" r="38" 
                  fill="transparent" 
                  stroke="var(--color-brand-blue)" 
                  strokeWidth="1.5" 
                  strokeDasharray="238.7" 
                  strokeDashoffset="42"
                  strokeLinecap="butt"
                />
              </svg>
              <span className="absolute text-xl font-serif italic text-text-primary">82</span>
            </div>
            <p className="uppercase tracking-[0.2em] text-[8px] font-bold text-text-tertiary">{t('dashboard.avg_score')}</p>
          </div>
        </div>

        {/* Charts & Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Chart Section */}
          <div className="lg:col-span-8 p-6 md:p-10 border-r border-bg-tertiary bg-white">
            <div className="flex items-center justify-between mb-12">
              <h3 className="text-lg font-bold tracking-tight text-text-primary">{t('dashboard.weekly_growth')}</h3>
              <div className="flex gap-4 md:gap-6 uppercase tracking-widest text-[9px] font-bold">
                <button 
                  onClick={() => setTimeRange('7')}
                  className={cn("transition-colors pb-1", timeRange === '7' ? "text-brand-blue border-b-2 border-brand-blue" : "text-text-tertiary hover:text-text-primary")}
                >
                  {language === 'en' ? '7 Days' : language === 'pt' ? '7 Dias' : '7 Días'}
                </button>
                <button 
                  onClick={() => setTimeRange('30')}
                  className={cn("transition-colors pb-1", timeRange === '30' ? "text-brand-blue border-b-2 border-brand-blue" : "text-text-tertiary hover:text-text-primary")}
                >
                  {language === 'en' ? '30 Days' : language === 'pt' ? '30 Dias' : '30 Días'}
                </button>
              </div>
            </div>
            
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={currentChartData}>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: 'var(--color-text-tertiary)', fontSize: 9, fontWeight: 700, letterSpacing: '0.1em'}}
                    dy={10}
                  />
                  <Tooltip 
                    cursor={{fill: 'var(--color-bg-tertiary)', opacity: 0.4}} 
                    contentStyle={{
                      backgroundColor: '#FFFFFF', 
                      border: '1px solid var(--color-bg-tertiary)', 
                      borderRadius: '8px',
                      fontSize: '10px',
                      fontWeight: 600,
                      color: 'var(--color-text-primary)',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }}
                    itemStyle={{ color: 'var(--color-brand-blue)' }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={32}>
                    {currentChartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.highlight ? 'var(--color-brand-blue)' : '#E5E7EB'} 
                        className="transition-opacity hover:opacity-80"
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Hot Leads Section */}
          <div className="lg:col-span-4 p-6 md:p-10 bg-bg-secondary/50">
            <h3 className="text-lg font-bold tracking-tight text-text-primary mb-10">{t('dashboard.hot_leads')}</h3>
            <div className="space-y-6">
              {hotLeads.map((lead, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white border border-bg-tertiary shadow-sm hover:shadow-md transition-all">
                  <div className="w-10 h-10 rounded-full border border-bg-tertiary flex items-center justify-center text-brand-blue bg-bg-secondary flex-shrink-0 font-bold text-xs">
                    {lead.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className="text-sm font-bold text-text-primary truncate">{lead.name}</h4>
                      <span className="text-brand-blue text-[10px] font-bold">
                        {lead.score}
                      </span>
                    </div>
                    <p className="text-[10px] text-text-tertiary font-medium mt-1 truncate">{lead.role}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-12 py-4 border-2 border-brand-blue text-brand-blue rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all hover:bg-brand-blue hover:text-white">
              {t('dashboard.view_all')}
            </button>
          </div>
        </div>

        {/* Campaign Management */}
        <div className="border-t border-bg-tertiary mt-12 pt-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div className="max-w-md">
               <h3 className="text-2xl font-bold tracking-tight text-text-primary">{t('dashboard.campaign_collections')}</h3>
               <p className="text-sm text-text-secondary mt-2">{t('dashboard.campaign_subtitle')}</p>
            </div>
            <button className="text-[10px] uppercase tracking-widest font-bold bg-brand-blue text-white px-6 py-3 rounded-full hover:bg-brand-blue-hover transition-colors">
              {t('dashboard.new_campaign')}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {campaigns.map((camp, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white border border-bg-tertiary shadow-sm hover:shadow-md transition-all">
                 <div className="flex justify-between items-start mb-6">
                    <span className={cn(
                      "text-[10px] font-bold px-3 py-1 rounded-full",
                      camp.status === 'Active' ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                    )}>
                      {camp.status}
                    </span>
                    <span className="text-[10px] text-text-tertiary font-bold tracking-widest">REF ID: 00{i+1}</span>
                 </div>
                 <h4 className="text-xl font-bold mb-4 text-text-primary">{camp.name}</h4>
                 <div className="flex justify-between items-center text-[11px] font-bold text-text-secondary mt-8">
                    <div className="flex gap-4">
                      <span>{camp.leads} Leads</span>
                      <span>{camp.open} Open</span>
                    </div>
                    <button className="text-brand-blue hover:underline transition-colors font-bold uppercase tracking-widest">
                       View Repo →
                    </button>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* FAB replaced with subtle scroll trigger or minimalist fixed action */}
      <div className="fixed bottom-10 right-10 z-30 hidden lg:block">
        <motion.button 
          whileHover={{scale: 1.05}}
          whileTap={{scale: 0.95}}
          className="bg-brand-blue text-white p-4 uppercase tracking-[0.2em] text-[10px] font-bold flex items-center gap-3 shadow-lg shadow-brand-blue/20"
        >
          Explore Trends <Sparkles size={14} fill="currentColor" />
        </motion.button>
      </div>
    </div>
  );
}

function MetricCard({ title, value, change, icon, className }: { title: string, value: string, change: string, icon: React.ReactNode, className?: string }) {
  const { language } = useLanguage();
  return (
    <div className={cn("p-8 flex flex-col justify-between h-48 transition-all bg-white hover:bg-bg-secondary", className)}>
        <div className="flex items-center justify-between">
          <p className="tracking-widest text-[9px] font-bold text-text-tertiary uppercase">{title}</p>
          <div className="text-brand-blue opacity-80">
            {icon}
          </div>
        </div>
        <div>
          <h2 className="text-4xl font-black text-text-primary tracking-tight">{value}</h2>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-[11px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
               {change}
            </span>
            <span className="text-[10px] font-medium text-text-tertiary">
               vs {language === 'en' ? 'last month' : language === 'pt' ? 'mês passado' : 'mes pasado'}
            </span>
          </div>
        </div>
    </div>
  );
}
