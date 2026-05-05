'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/navbar';
import Image from 'next/image';
import { 
  Globe, 
  MapPin, 
  ChevronDown, 
  X, 
  Plus, 
  Search as SearchIcon,
  Sparkles,
  BarChart3,
  Users2,
  Building2,
  Lightbulb,
  Briefcase,
  Layers,
  Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '@/app/contexts/language-context';
import { countries, cities } from '@/lib/location-data';

const segments = [
  'Agronegócio', 'Tecnologia & IA', 'Bancos & Fintechs', 'Farmacêutica', 'Energia Solar', 
  'Logística & Galpões', 'Mineração', 'Siderurgia', 'Química Industrial', 'Papel & Celulose', 
  'Alimentos & Bebidas', 'Automotiva', 'Infraestrutura', 'Gestão de Ativos', 'Hospitalar & Clínicas', 
  'Varejo de Luxo', 'E-commerce', 'Óleo & Gás', 'Telecomunicações', 'Direito Corporativo'
];

const roles = [
  { id: 'ceo', label: 'CEO', icon: Building2 },
  { id: 'founder', label: 'Founder', icon: Lightbulb },
  { id: 'mkt', label: 'Marketing Head', icon: Layers },
  { id: 'prod', label: 'Product Mgr', icon: Briefcase },
];

export default function SearchPage() {
  const { t } = useLanguage();
  const [selectedSegments, setSelectedSegments] = useState(['Agronegócio', 'Logística & Galpões']);
  const [selectedRoles, setSelectedRoles] = useState(['ceo', 'founder']);
  const [revenue, setRevenue] = useState(50);
  const [headcount, setHeadcount] = useState('100-200');
  const [country, setCountry] = useState('United States');
  const [city, setCity] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState(1420);

  const toggleRole = (id: string) => {
    setSelectedRoles(prev => 
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    );
  };

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setSearchResult(Math.floor(Math.random() * 2000) + 500);
    }, 1500);
  };

  const handleClear = () => {
    setSelectedSegments([]);
    setSelectedRoles([]);
    setRevenue(50);
    setCountry('United States');
    setCity('');
    setSearchResult(0);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1 mt-20 pb-24 md:pb-12 pt-6 md:pt-12 px-6 md:px-10 max-w-7xl mx-auto w-full">
        <header className="mb-8 md:mb-12 border-b border-bg-tertiary pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold text-brand-blue uppercase tracking-widest mb-3 block">{t('search.advanced')}</span>
            <h1 className="text-4xl md:text-5xl font-sans font-black tracking-tight text-text-primary">
              {t('search.title')}
              <span className="block text-brand-blue">{t('search.subtitle')}</span>
            </h1>
            <p className="text-xs md:text-sm font-sans text-text-secondary mt-4 max-w-md">
              {t('search.desc')}
            </p>
          </div>

          {/* AI Smart Search Toggle */}
          <div className="bg-bg-secondary p-4 md:p-6 rounded-2xl text-text-primary border border-bg-tertiary flex items-center gap-6 shadow-sm">
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 text-brand-blue">
                <Sparkles size={12} fill="currentColor" /> {t('search.smart_search')}
              </span>
              <span className="text-[8px] text-text-tertiary font-bold uppercase tracking-widest mt-1">{t('search.intent_priority')}</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-10 h-5 bg-bg-tertiary peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-text-primary after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-blue"></div>
            </label>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-bg-tertiary rounded-none overflow-hidden">
          {/* Main Filters */}
          <div className="lg:col-span-8 border-r border-bg-tertiary">
            
            {/* Location Section */}
            <section className="p-6 md:p-10 border-b border-bg-tertiary">
              <div className="flex items-center gap-3 mb-8 text-text-tertiary">
                <Globe size={14} />
                <p className="uppercase tracking-[0.2em] text-[9px] font-bold">01 — {t('search.geography')}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                <div className="space-y-3">
                  <label className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest">{t('search.country')}</label>
                  <div className="relative border-b border-bg-tertiary pb-2">
                    <select 
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-transparent appearance-none focus:outline-none text-sm font-serif italic text-text-primary"
                    >
                      {countries.map(c => <option key={c} className="bg-bg-secondary">{c}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-0 top-1 text-text-tertiary pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest">{t('search.city')}</label>
                  <div className="relative border-b border-bg-tertiary pb-2">
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-transparent border-none appearance-none focus:outline-none text-sm font-serif italic text-text-primary"
                    >
                      <option value="" className="bg-bg-secondary">{t('search.city')}</option>
                      {(cities[country] || []).map(c => <option key={c} value={c} className="bg-bg-secondary">{c}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-0 top-1 text-text-tertiary pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Map Placeholder removed */}
            </section>

            {/* Segments Section */}
            <section className="p-6 md:p-10 border-b border-bg-tertiary">
              <div className="flex items-center gap-3 mb-8 text-text-tertiary">
                <Users2 size={14} />
                <p className="uppercase tracking-[0.2em] text-[9px] font-bold">02 — {t('search.market_segment')}</p>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {segments.map((seg) => {
                  const isSelected = selectedSegments.includes(seg);
                  return (
                    <button
                      key={seg}
                      onClick={() => {
                        setSelectedSegments(prev => 
                          prev.includes(seg) ? prev.filter(s => s !== seg) : [...prev, seg]
                        );
                      }}
                      className={cn(
                        "text-[9px] md:text-[10px] font-bold uppercase tracking-widest transition-all px-4 py-2 border",
                        isSelected 
                          ? "bg-brand-blue text-white border-brand-blue" 
                          : "bg-transparent text-text-tertiary border-bg-tertiary hover:border-text-secondary hover:text-text-primary"
                      )}
                    >
                      {seg} {isSelected ? '—' : '+'}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Roles Section */}
            <section className="p-6 md:p-10">
              <div className="flex items-center gap-3 mb-8 text-text-tertiary">
                <BarChart3 size={14} />
                <p className="uppercase tracking-[0.2em] text-[9px] font-bold">03 — {t('search.vertical')}</p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border border-bg-tertiary">
                {roles.map((item, i) => {
                  const Icon = item.icon;
                  const isSelected = selectedRoles.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleRole(item.id)}
                      className={cn(
                        "flex flex-col items-center justify-center p-6 md:p-8 transition-colors border-r last:border-r-0 border-bg-tertiary",
                        isSelected
                          ? "bg-brand-blue text-white"
                          : "bg-transparent hover:bg-bg-secondary"
                      )}
                    >
                      <Icon 
                        size={18} 
                        strokeWidth={1}
                        className={cn("mb-3 md:mb-4", isSelected ? "text-white" : "text-text-tertiary opacity-40")} 
                      />
                      <span className="text-[7px] md:text-[8px] font-bold uppercase tracking-[0.2em] text-center">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Sidebar Filters & Summary */}
          <div className="lg:col-span-4 flex flex-col bg-bg-secondary/20">
            <section className="p-6 md:p-10 border-b border-bg-tertiary">
              <div className="flex items-center gap-3 mb-10">
                <Building2 size={14} className="text-text-tertiary" />
                <p className="uppercase tracking-[0.2em] text-[9px] font-bold text-text-tertiary">Firmographics</p>
              </div>
              
              <div className="space-y-12">
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <span className="text-[8px] font-bold uppercase tracking-widest text-text-tertiary">{t('search.revenue')}</span>
                    <span className="text-sm font-serif italic text-text-primary">$1M - ${revenue}M</span>
                  </div>
                  <input 
                    type="range" 
                    value={revenue}
                    min="1"
                    max="1000"
                    onChange={(e) => setRevenue(Number(e.target.value))}
                    className="w-full h-px bg-bg-tertiary rounded-none appearance-none cursor-pointer accent-brand-blue"
                  />
                </div>

                <div className="space-y-6">
                  <label className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest">{t('search.headcount')}</label>
                  <div className="grid grid-cols-2 gap-2 md:gap-4">
                    {['100-200', '201-500', '501-1000', '1000+'].map((size) => (
                      <button 
                        key={size}
                        onClick={() => setHeadcount(size)}
                        className={cn(
                          "py-3 text-[9px] md:text-[10px] font-bold border transition-colors tracking-widest uppercase",
                          size === headcount
                            ? "bg-brand-blue text-white border-brand-blue"
                            : "border-bg-tertiary text-text-tertiary hover:border-text-secondary"
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* AI Prediction Card */}
            <div className="p-6 md:p-10 flex-1 flex flex-col justify-between min-h-[400px]">
               <div>
                  <div className="flex items-center gap-3 mb-6">
                    <Sparkles size={16} className="text-brand-blue" />
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-text-tertiary">{t('search.forecast')}</span>
                  </div>
                  
                  <div className="mb-10">
                    <AnimatePresence mode="wait">
                      <motion.div 
                        key={searchResult}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-5xl md:text-7xl font-serif leading-none tracking-tighter text-text-primary"
                      >
                        ~{searchResult.toLocaleString()}
                      </motion.div>
                    </AnimatePresence>
                    <div className="text-[10px] text-text-tertiary font-serif italic mt-4">{t('search.resonance_pool')}</div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-[8px] font-bold uppercase tracking-widest border-b border-bg-tertiary pb-3">
                      <span className="text-text-tertiary">{t('search.confidence')}</span>
                      <span className="text-brand-blue">94%</span>
                    </div>
                    <div className="flex items-center justify-between text-[8px] font-bold uppercase tracking-widest">
                      <span className="text-text-tertiary">{t('search.reachability')}</span>
                      <span className="text-text-primary">Primary</span>
                    </div>
                  </div>
               </div>

               <div className="mt-16 space-y-4">
                  <button 
                    onClick={handleSearch}
                    disabled={isSearching}
                    className="w-full bg-brand-blue text-white py-5 font-bold text-[10px] uppercase tracking-[0.3em] transition-all hover:bg-brand-blue-hover flex items-center justify-center gap-2"
                  >
                    {isSearching ? <Loader2 size={14} className="animate-spin" /> : t('search.initiate')}
                  </button>
                  <button 
                    onClick={handleClear}
                    className="w-full text-text-tertiary py-2 font-bold text-[8px] uppercase tracking-[0.3em] hover:text-text-primary transition-colors"
                  >
                    {t('search.clear')}
                  </button>
               </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
