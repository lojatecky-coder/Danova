'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Navbar } from '@/components/navbar';
import { 
  Search, 
  Plus, 
  Filter, 
  MessageSquare, 
  ExternalLink, 
  Zap, 
  TrendingUp, 
  UserPlus,
  Globe,
  Loader2, 
  CheckCircle2, 
  AlertCircle,
  X,
  Trash2,
  Edit
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import Image from 'next/image';
import { useLanguage } from '@/app/contexts/language-context';
import { useSupabase } from '@/app/contexts/supabase-context';
import { supabase } from '@/lib/supabase';
import { sendLeadToMake, syncToHubSpot } from '@/lib/integrations';
import { Lead, LeadInsert } from '@/types/supabase';

export default function LeadsPage() {
  const { t } = useLanguage();
  const { user } = useSupabase();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loadingLeads, setLoadingLeads] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All Leads');
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<{id: string, msg: string, type: 'success' | 'error'} | null>(null);

  // CRUD States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Partial<Lead> | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    async function fetchLeads() {
      if (!user) {
        setLoadingLeads(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('leads')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setLeads(data || []);
      } catch (err) {
        console.error('Error fetching leads:', err);
      } finally {
        setLoadingLeads(false);
      }
    }

    fetchLeads();
  }, [user]);

  const handleSaveLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !editingLead) return;
    setIsSaving(true);

    try {
      if (editingLead.id) {
        // Update
        const { data, error } = await supabase
          .from('leads')
          .update(editingLead)
          .eq('id', editingLead.id)
          .select();
        
        if (error) throw error;
        if (data) {
          setLeads(prev => prev.map(l => l.id === editingLead.id ? data[0] : l));
        }
      } else {
        // Create
        const newLead: LeadInsert = {
          name: editingLead.name || '',
          email: editingLead.email || '',
          company: editingLead.company || '',
          role: editingLead.role || '',
          score: editingLead.score || 50,
          intent: (editingLead.intent as any) || 'Medium',
          maturity: editingLead.maturity || 1,
          region: editingLead.region || '',
          sector: editingLead.sector || '',
          linkedin: editingLead.linkedin || '',
          image_url: editingLead.image_url || '',
          last_contact: null,
          user_id: user.id
        };

        const { data, error } = await supabase
          .from('leads')
          .insert([newLead])
          .select();
        
        if (error) throw error;
        if (data) {
          setLeads([data[0], ...leads]);
        }
      }
      setIsModalOpen(false);
      setEditingLead(null);
    } catch (err) {
      console.error('Error saving lead:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!confirm('Are you sure you want to delete this contact?')) return;
    setProcessingId(id);
    try {
      const { error } = await supabase.from('leads').delete().eq('id', id);
      if (error) throw error;
      setLeads(prev => prev.filter(l => l.id !== id));
    } catch (err) {
      console.error('Error deleting lead:', err);
    } finally {
      setProcessingId(null);
    }
  };

  const openEditModal = (lead: Lead) => {
    setEditingLead(lead);
    setIsModalOpen(true);
  };

  const openAddModal = () => {
    setEditingLead({
       name: '', 
       email: '', 
       company: '', 
       role: '', 
       score: 50, 
       intent: 'Medium', 
       maturity: 1, 
       region: '', 
       sector: '' 
    });
    setIsModalOpen(true);
  };

  const filterChips = [
    { label: t('leads.all') || 'All Leads', value: 'All Leads' },
    { label: t('leads.high_intent') || 'High Intent', value: 'High Intent' },
    { label: 'Indústria Metalúrgica', value: 'Indústria Metalúrgica' },
    { label: 'EMEA Region', value: 'EMEA Region' },
  ];

  const handleEngage = async (lead: any) => {
    setProcessingId(lead.id);
    setStatusMsg(null);
    const res = await sendLeadToMake(lead);
    if (res.success) {
      setStatusMsg({ id: lead.id, msg: 'Email Sent (Make.com)', type: 'success' });
    } else {
      setStatusMsg({ id: lead.id, msg: 'Action Required: Check Make Config', type: 'error' });
    }
    setProcessingId(null);
  };

  const handleDetails = async (lead: any) => {
    setProcessingId(lead.id);
    setStatusMsg(null);
    const res = await syncToHubSpot(lead);
    if (res.success) {
      setStatusMsg({ id: lead.id, msg: 'Synced to HubSpot', type: 'success' });
    } else {
      setStatusMsg({ id: lead.id, msg: 'HubSpot Error: Check API Key', type: 'error' });
    }
    setProcessingId(null);
  };

  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (lead.role?.toLowerCase() || '').includes(searchQuery.toLowerCase());
      
      let matchesFilter = true;
      if (activeFilter === 'High Intent') {
        matchesFilter = lead.score >= 70;
      } else if (activeFilter === 'Indústria Metalúrgica') {
        matchesFilter = lead.sector === 'Indústria Metalúrgica';
      } else if (activeFilter === 'EMEA Region') {
        matchesFilter = lead.region === 'EMEA';
      }
      
      return matchesSearch && matchesFilter;
    });
  }, [leads, searchQuery, activeFilter]);

  const handleAddSample = async () => {
    if (!user) return;
    setLoadingLeads(true);
    const sample = {
       name: 'Jordan Smith', 
       email: 'jordan@techflow.io',
       role: 'VP of Operations', 
       company: 'MetalFlow Corp', 
       score: 92, 
       intent: 'High', 
       maturity: 3, 
       region: 'EMEA',
       sector: 'Indústria Metalúrgica',
       user_id: user.id
    };

    try {
      const { data, error } = await supabase.from('leads').insert([sample]).select();
      if (error) throw error;
      if (data) setLeads([data[0], ...leads]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingLeads(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-bg-main">
      <Navbar />
      
      <main className="flex-1 mt-20 pb-20 md:pb-12 pt-6 md:pt-12 px-6 md:px-10 max-w-7xl mx-auto w-full">
        {/* Page Header */}
        <header className="mb-8 md:mb-12 border-b border-bg-tertiary pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
           <div className="max-w-2xl">
              <span className="uppercase tracking-[0.2em] text-[10px] font-bold text-brand-blue mb-3 block">{t('leads.registry')}</span>
              <h1 className="text-4xl md:text-5xl font-sans font-black tracking-tight text-text-primary">
                {t('leads.title')}
                <span className="block text-brand-blue">{t('leads.subtitle')}</span>
              </h1>
           </div>
           <p className="text-xs md:text-sm font-sans text-text-secondary max-w-xs md:text-right">
             {t('leads.registry_desc')}
           </p>
        </header>

        {loadingLeads ? (
          <div className="space-y-6">
            <div className="flex gap-4">
              <Skeleton className="h-12 flex-1" />
              <Skeleton className="h-12 w-40" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <Skeleton key={i} className="h-48 rounded-2xl" />
              ))}
            </div>
          </div>
        ) : !user ? (
          <div className="flex flex-col items-center justify-center py-20 border border-bg-tertiary">
            <AlertCircle className="text-text-tertiary mb-4" />
            <p className="font-serif italic text-text-secondary">Please sign in to access leads.</p>
          </div>
        ) : (
          <div className="animate-in fade-in duration-700">
            {/* Search and Action Bar */}
            <section className="mb-8 md:mb-12 space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-10">
                <div className="relative flex-1 max-w-2xl border-b-2 border-bg-tertiary focus-within:border-brand-blue transition-all pb-1 h-12 flex items-center">
                  <Search className="absolute left-0 text-text-tertiary" size={18} />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('leads.search_placeholder') || 'Search intelligence...'}
                    className="w-full pl-10 pr-4 bg-transparent focus:outline-none font-sans font-medium text-sm text-text-primary placeholder:text-text-tertiary"
                  />
                </div>
                <button 
                  onClick={openAddModal}
                  className="flex items-center justify-center gap-3 px-10 py-4 bg-brand-blue text-white font-bold text-xs rounded-xl shadow-lg shadow-brand-blue/20 transition-all hover:bg-brand-blue-hover hover:translate-y-[-2px] active:translate-y-0"
                >
                  {loadingLeads ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
                  {t('leads.add_new')}
                </button>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar whitespace-nowrap">
                {filterChips.map((chip, i) => (
                  <button 
                    key={i} 
                    onClick={() => setActiveFilter(chip.value)}
                    className={cn(
                      "text-[10px] font-bold tracking-widest uppercase transition-all px-6 py-2.5 rounded-full border",
                      activeFilter === chip.value 
                        ? "bg-brand-blue text-white border-brand-blue shadow-sm" 
                        : "bg-white text-text-secondary border-bg-tertiary hover:bg-bg-tertiary"
                    )}
                  >
                    {chip.label}
                  </button>
                ))}
                <div className="h-4 w-px bg-bg-tertiary mx-4 flex-shrink-0" />
                <button className="flex items-center gap-2 text-text-tertiary font-bold text-[10px] uppercase tracking-widest hover:text-brand-blue transition-colors flex-shrink-0">
                  <Filter size={14} />
                  {t('leads.filters')}
                </button>
              </div>
            </section>

            {/* Leads List: Mobile Card View / Desktop Table View */}
            <div className="border border-bg-tertiary rounded-2xl overflow-hidden bg-white shadow-sm">
              {/* Mobile View */}
              <div className="md:hidden divide-y divide-bg-tertiary">
                {filteredLeads.length === 0 ? (
                  <div className="py-20 text-center">
                    <p className="text-sm text-text-tertiary">Nenhum lead encontrado.</p>
                  </div>
                ) : (
                  filteredLeads.map((lead) => (
                    <div key={lead.id} className="p-4 space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-bg-tertiary flex-shrink-0 overflow-hidden relative">
                          {lead.image_url ? (
                            <Image src={lead.image_url} alt={lead.name} fill className="object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-text-tertiary font-bold">{lead.name.charAt(0)}</div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <h3 className="font-bold text-text-primary truncate">{lead.name}</h3>
                            <span className={cn(
                              "text-[10px] font-bold px-2 py-0.5 rounded-full",
                              lead.score >= 70 ? "bg-green-100 text-green-700" : "bg-bg-tertiary text-text-tertiary"
                            )}>
                              {lead.score}
                            </span>
                          </div>
                          <p className="text-xs text-text-secondary truncate">{lead.company}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleEngage(lead)}
                          disabled={processingId === lead.id}
                          className="flex-1 py-2.5 rounded-lg bg-brand-blue text-white text-[10px] font-bold uppercase tracking-widest"
                        >
                          Engajar
                        </button>
                        <button 
                          onClick={() => openEditModal(lead)}
                          className="px-4 py-2.5 rounded-lg border border-bg-tertiary text-text-secondary"
                        >
                          <Edit size={14} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Desktop View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-bg-tertiary text-[10px] font-bold uppercase tracking-[0.2em] text-brand-blue/70">
                      <th className="px-8 py-5">Nome / Empresa</th>
                      <th className="px-8 py-5">Score IA</th>
                      <th className="px-8 py-5">Maturidade</th>
                      <th className="px-8 py-5">Setor</th>
                      <th className="px-8 py-5 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-bg-tertiary text-sm">
                    {filteredLeads.map((lead) => (
                      <tr key={lead.id} className="group hover:bg-bg-secondary/50 transition-colors">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-bg-tertiary flex-shrink-0 overflow-hidden relative">
                              {lead.image_url ? (
                                <Image src={lead.image_url} alt={lead.name} fill className="object-cover" referrerPolicy="no-referrer" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-text-tertiary font-bold">{lead.name.charAt(0)}</div>
                              )}
                            </div>
                            <div>
                              <div className="font-bold text-text-primary">{lead.name}</div>
                              <div className="text-xs text-text-tertiary uppercase tracking-widest font-medium mt-0.5">{lead.company}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={cn(
                            "inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-bold",
                            lead.score >= 70 ? "bg-blue-50 text-brand-blue" : "bg-gray-50 text-gray-500"
                          )}>
                            {lead.score}
                            <Zap size={10} className={lead.score >= 80 ? "fill-current" : "hidden"} />
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex gap-1">
                            {[1, 2, 3].map(i => (
                              <div key={i} className={cn("w-6 h-1 rounded-full", i <= lead.maturity ? "bg-brand-blue" : "bg-bg-tertiary")} />
                            ))}
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-text-tertiary">{lead.sector}</span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                            <button onClick={() => handleEngage(lead)} className="p-2 text-brand-blue hover:bg-brand-blue/5 rounded-lg"><MessageSquare size={16} /></button>
                            <button onClick={() => openEditModal(lead)} className="p-2 text-text-secondary hover:bg-bg-tertiary rounded-lg"><Edit size={16} /></button>
                            <button onClick={() => handleDeleteLead(lead.id)} className="p-2 text-red-400 hover:bg-red-50 rounded-lg"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* CRUD Modal */}
      {isModalOpen && editingLead && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-bg-main/80 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-bg-secondary border border-bg-tertiary shadow-2xl relative animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-text-tertiary hover:text-text-primary transition-colors"
            >
              <X size={20} />
            </button>

            <form onSubmit={handleSaveLead} className="p-10 space-y-8">
              <header className="mb-10">
                <span className="uppercase tracking-[0.3em] text-[10px] font-bold text-text-tertiary mb-3 block">
                  {editingLead.id ? t('leads.edit') : t('leads.add_new')}
                </span>
                <h2 className="text-3xl font-serif italic text-text-primary">
                  {editingLead.id ? editingLead.name : 'New Contact Metadata'}
                </h2>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest block">{t('leads.name')}</label>
                  <input 
                    required
                    type="text" 
                    value={editingLead.name || ''}
                    onChange={(e) => setEditingLead({...editingLead, name: e.target.value})}
                    className="w-full bg-bg-main border-b border-bg-tertiary py-2 focus:outline-none focus:border-brand-blue font-serif italic text-sm text-text-primary"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest block">{t('leads.email')}</label>
                  <input 
                    required
                    type="email" 
                    value={editingLead.email || ''}
                    onChange={(e) => setEditingLead({...editingLead, email: e.target.value})}
                    className="w-full bg-bg-main border-b border-bg-tertiary py-2 focus:outline-none focus:border-brand-blue font-serif italic text-sm text-text-primary"
                  />
                </div>

                {/* Company */}
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest block">{t('leads.company')}</label>
                  <input 
                    required
                    type="text" 
                    value={editingLead.company || ''}
                    onChange={(e) => setEditingLead({...editingLead, company: e.target.value})}
                    className="w-full bg-bg-main border-b border-bg-tertiary py-2 focus:outline-none focus:border-brand-blue font-serif italic text-sm text-text-primary"
                  />
                </div>

                {/* Role */}
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest block">{t('leads.role')}</label>
                  <input 
                    type="text" 
                    value={editingLead.role || ''}
                    onChange={(e) => setEditingLead({...editingLead, role: e.target.value})}
                    className="w-full bg-bg-main border-b border-bg-tertiary py-2 focus:outline-none focus:border-brand-blue font-serif italic text-sm text-text-primary"
                  />
                </div>

                {/* Sector */}
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest block">Sector</label>
                  <input 
                    type="text" 
                    value={editingLead.sector || ''}
                    onChange={(e) => setEditingLead({...editingLead, sector: e.target.value})}
                    className="w-full bg-bg-main border-b border-bg-tertiary py-2 focus:outline-none focus:border-brand-blue font-serif italic text-sm text-text-primary"
                  />
                </div>

                {/* Region */}
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest block">Region</label>
                  <input 
                    type="text" 
                    value={editingLead.region || ''}
                    onChange={(e) => setEditingLead({...editingLead, region: e.target.value})}
                    className="w-full bg-bg-main border-b border-bg-tertiary py-2 focus:outline-none focus:border-brand-blue font-serif italic text-sm text-text-primary"
                  />
                </div>

                {/* Intent */}
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest block">Intent</label>
                  <select 
                    value={editingLead.intent || 'Medium'}
                    onChange={(e) => setEditingLead({...editingLead, intent: e.target.value as any})}
                    className="w-full bg-bg-main border-b border-bg-tertiary py-2 focus:outline-none focus:border-brand-blue font-serif italic text-sm text-text-primary appearance-none"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                {/* Maturity */}
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest block">Maturity (1-3)</label>
                  <input 
                    type="number" 
                    min="1"
                    max="3"
                    value={editingLead.maturity || 1}
                    onChange={(e) => setEditingLead({...editingLead, maturity: parseInt(e.target.value)})}
                    className="w-full bg-bg-main border-b border-bg-tertiary py-2 focus:outline-none focus:border-brand-blue font-serif italic text-sm text-text-primary"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-6 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="text-[9px] font-bold uppercase tracking-widest text-text-tertiary hover:text-text-primary transition-colors"
                >
                  {t('leads.cancel')}
                </button>
                <button 
                  type="submit"
                  disabled={isSaving}
                  className="px-8 py-3 bg-brand-blue text-white font-bold text-[9px] uppercase tracking-[0.2em] transition-opacity hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSaving ? <Loader2 size={12} className="animate-spin" /> : <Zap size={10} fill="currentColor" />}
                  {t('leads.save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
