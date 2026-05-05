'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Search, Users, Sparkles, Inbox, Bell, User, Globe, LogOut, Command, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/app/contexts/language-context';
import { useSupabase } from '@/app/contexts/supabase-context';

import { Logo } from '@/components/logo';

const leads = [
  { name: 'Sarah Jenkins', company: 'TechFlow' },
  { name: 'Marcus Chen', company: 'Nexa' },
  { name: 'Elena Rodriguez', company: 'ScaleUp' },
];

const navItems = [
  { label: 'nav.dashboard', href: '/', icon: LayoutDashboard },
  { label: 'nav.search', href: '/search', icon: Search },
  { label: 'nav.leads', href: '/leads', icon: Users },
  { label: 'nav.outreach', href: '/outreach', icon: Sparkles },
  { label: 'nav.inbox', href: '/inbox', icon: Inbox },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();
  const { signOut } = useSupabase();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsSearchOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const handleSignOut = async () => {
    await signOut();
    router.push('/login');
  };

  return (
    <>
      {/* Top Navbar - Desktop */}
      <header className="fixed top-0 left-0 right-0 h-20 bg-bg-main/80 backdrop-blur-md border-b border-bg-tertiary z-50 px-6 md:px-10 flex items-center justify-between">
        <div className="flex items-center gap-6 md:gap-12">
          <Link href="/">
            <Logo />
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "tracking-wide text-xs font-semibold transition-all hover:text-brand-blue",
                  pathname === item.href 
                    ? "text-brand-blue" 
                    : "text-text-secondary"
                )}
              >
                {t(item.label)}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4 md:gap-8">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="hidden lg:flex items-center gap-3 px-4 py-2 bg-bg-secondary border border-bg-tertiary rounded-xl text-text-tertiary hover:border-brand-blue transition-all group"
          >
            <Search size={14} className="group-hover:text-brand-blue" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Busca Rápida</span>
            <kbd className="text-[8px] bg-bg-tertiary px-1.5 py-0.5 rounded border border-bg-tertiary font-sans">⌘K</kbd>
          </button>

          {/* Language Selector */}
          <div className="flex items-center gap-2 border-r border-bg-tertiary pr-4 md:pr-8">
            <Globe size={14} className="text-text-tertiary" />
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value as any)}
              className="bg-transparent text-[10px] font-bold uppercase tracking-widest text-text-secondary outline-none cursor-pointer"
            >
              <option value="en" className="bg-white">EN</option>
              <option value="pt" className="bg-white">PT</option>
              <option value="es" className="bg-white">ES</option>
            </select>
          </div>

          <button className="text-text-tertiary hover:text-text-primary transition-colors hidden sm:block">
            <Bell size={18} />
          </button>
          <button 
            onClick={handleSignOut}
            className="w-10 h-10 rounded-full border border-bg-tertiary flex items-center justify-center overflow-hidden bg-bg-secondary hover:border-brand-blue transition-colors group"
          >
            <LogOut size={16} className="text-text-tertiary group-hover:text-brand-blue" />
          </button>
        </div>
      </header>

      {/* Bottom Navbar - Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-bg-secondary border-t border-bg-tertiary z-50 flex justify-around items-center px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 transition-colors",
                isActive ? "text-brand-blue" : "text-text-tertiary"
              )}
            >
              <Icon size={18} fill={isActive ? "currentColor" : "none"} className="transition-all" />
              <span className="text-[8px] font-bold uppercase tracking-widest">
                {t(item.label).slice(0, 5)}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Command Palette Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[100] bg-bg-main/80 backdrop-blur-sm flex items-start justify-center pt-24 px-6">
          <div 
            className="w-full max-w-xl bg-white border border-bg-tertiary rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300"
            onKeyDown={(e) => e.key === 'Escape' && setIsSearchOpen(false)}
          >
            <div className="flex items-center gap-4 p-6 border-b border-bg-tertiary">
              <Search size={20} className="text-brand-blue" />
              <input 
                autoFocus
                type="text" 
                placeholder="Pesquisar leads, empresas ou ações..."
                className="flex-1 bg-transparent border-none focus:outline-none font-bold text-sm text-text-primary h-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <kbd className="text-[10px] bg-bg-tertiary px-2 py-1 rounded border border-bg-tertiary font-sans">ESC</kbd>
            </div>
            <div className="p-4 max-h-[400px] overflow-y-auto">
              <div className="space-y-1">
                <p className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest px-2 mb-2">Sugestões de Leads</p>
                {leads.map((l, i) => (
                  <button 
                    key={i} 
                    className="w-full flex items-center gap-4 p-3 hover:bg-bg-secondary rounded-xl transition-colors text-left group"
                    onClick={() => {
                      setIsSearchOpen(false);
                      router.push('/leads');
                    }}
                  >
                    <div className="w-8 h-8 rounded-lg bg-bg-tertiary flex items-center justify-center text-text-tertiary font-bold text-[10px] group-hover:bg-brand-blue group-hover:text-white transition-colors">
                      {l.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-text-primary">{l.name}</p>
                      <p className="text-[10px] text-text-tertiary font-bold uppercase tracking-widest">{l.company}</p>
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-bg-tertiary space-y-1">
                <p className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest px-2 mb-2">Ações Rápidas</p>
                <button 
                   onClick={() => { setIsSearchOpen(false); router.push('/leads'); }}
                   className="w-full flex items-center gap-4 p-3 hover:bg-bg-secondary rounded-xl transition-colors text-left"
                >
                   <div className="w-8 h-8 rounded-lg bg-bg-tertiary flex items-center justify-center text-text-tertiary">
                     <Sparkles size={14} />
                   </div>
                   <p className="text-sm font-bold text-text-primary">Compor Nova Outreach</p>
                </button>
              </div>
            </div>
            <div className="bg-bg-secondary p-4 flex justify-between items-center border-t border-bg-tertiary">
               <div className="flex gap-4">
                 <div className="flex items-center gap-2 text-[8px] font-bold text-text-tertiary uppercase tracking-widest">
                   <kbd className="bg-white px-1.5 py-0.5 rounded border border-bg-tertiary">↑↓</kbd> Navegar
                 </div>
                 <div className="flex items-center gap-2 text-[8px] font-bold text-text-tertiary uppercase tracking-widest">
                   <kbd className="bg-white px-1.5 py-0.5 rounded border border-bg-tertiary">↵</kbd> Selecionar
                 </div>
               </div>
               <button 
                onClick={() => setIsSearchOpen(false)}
                className="text-[8px] font-bold text-text-tertiary uppercase tracking-widest hover:text-text-primary"
               >
                Fechar
               </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
