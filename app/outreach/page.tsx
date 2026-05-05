'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/navbar';
import { 
  Clock, 
  Plus, 
  Sparkles, 
  TrendingUp, 
  Bold, 
  Italic, 
  Link as LinkIcon, 
  List, 
  ImageIcon,
  Eye,
  CheckCircle2,
  ChevronRight,
  Send,
  Loader2,
  ListOrdered,
  Calendar,
  Settings2,
  Trash2,
  GripVertical
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useLanguage } from '@/app/contexts/language-context';
import { useSupabase } from '@/app/contexts/supabase-context';
import { supabase } from '@/lib/supabase';
import { OutreachVariation } from '@/types/supabase';

const deliveryTimes = ['09:00', '12:00', '15:00'];
const variables = ['[Name]', '[Company]', '[Pain Point]'];

const previewData = {
  '[Name]': 'Julian Casablancas',
  '[Company]': 'The Strokes Ltd',
  '[Pain Point]': 'Resonance Optimization'
};

const defaultVariations = {
  A: {
    subject: "Ref: [Pain Point] strategy for [Company]",
    message: "Hi [Name],\n\nI noticed that [Company] has been scaling their high-level engineering team at a rapid pace recently."
  },
  B: {
    subject: "[Name] // Insight on [Company] & [Pain Point]",
    message: "Hello [Name],\n\nFollowing up on [Company]'s recent expansion."
  }
};

export default function OutreachPage() {
  const { t } = useLanguage();
  const { user } = useSupabase();
  const [activeTime, setActiveTime] = useState('09:00');
  const [activeVariationLabel, setActiveVariationLabel] = useState('A');
  const [focusedField, setFocusedField] = useState<'subject' | 'message'>('message');
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'variations' | 'sequences'>('variations');
  const [sequences, setSequences] = useState<any[]>([]);
  const [activeSequenceId, setActiveSequenceId] = useState<string | null>(null);

  const [content, setContent] = useState<Record<string, { subject: string; message: string }>>({
    A: { ...defaultVariations.A },
    B: { ...defaultVariations.B }
  });

  useEffect(() => {
    async function loadData() {
      if (!user) return;
      try {
        const [variationsRes, sequencesRes] = await Promise.all([
          supabase
            .from('outreach_variations')
            .select('*')
            .eq('user_id', user.id)
            .order('variation_type', { ascending: true }),
          supabase
            .from('outreach_sequences')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })
        ]);

        if (variationsRes.data && variationsRes.data.length > 0) {
          const newContent: Record<string, { subject: string; message: string }> = {};
          variationsRes.data.forEach((v: OutreachVariation) => {
            newContent[v.variation_type] = { subject: v.subject, message: v.body };
          });
          setContent(newContent);
          setActiveVariationLabel(variationsRes.data[0].variation_type);
        }

        if (sequencesRes.data && sequencesRes.data.length > 0) {
          setSequences(sequencesRes.data);
          setActiveSequenceId(sequencesRes.data[0].id);
        } else {
          // Add a default sequence if none exists
          const defaultSequence = {
            id: 'temp-1',
            name: 'New Standard Sequence',
            steps: [
              { delay: 0, variation_type: 'A' },
              { delay: 3, variation_type: 'B' }
            ]
          };
          setSequences([defaultSequence]);
          setActiveSequenceId('temp-1');
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [user]);

  const handleUpdate = async (field: 'subject' | 'message', val: string) => {
    setContent(prev => ({
      ...prev,
      [activeVariationLabel]: {
        ...prev[activeVariationLabel],
        [field]: val
      }
    }));
  };

  const addVariation = () => {
    const existingLabels = Object.keys(content);
    let nextLabel = 'A';
    let charCode = 65;
    while (existingLabels.includes(nextLabel)) {
      charCode++;
      nextLabel = String.fromCharCode(charCode);
    }

    setContent(prev => ({
      ...prev,
      [nextLabel]: {
        subject: "New Variation",
        message: "Hi [Name],\n\n"
      }
    }));
    setActiveVariationLabel(nextLabel);
  };

  const deleteVariation = async (label: string) => {
    if (Object.keys(content).length <= 1) return;
    
    // Also delete from DB if it exists
    if (user) {
      await supabase
        .from('outreach_variations')
        .delete()
        .eq('user_id', user.id)
        .eq('variation_type', label);
    }

    const newContent = { ...content };
    delete newContent[label];
    setContent(newContent);
    
    if (activeVariationLabel === label) {
      setActiveVariationLabel(Object.keys(newContent)[0]);
    }
  };

  const insertVariable = (variable: string) => {
    const currentText = content[activeVariationLabel][focusedField];
    handleUpdate(focusedField, currentText + variable);
  };

  const renderPreview = (text: string) => {
    if (!text) return '';
    let preview = text;
    Object.entries(previewData).forEach(([tag, val]) => {
      preview = preview.replaceAll(tag, val);
    });
    return preview;
  };

  const handleDispatch = async () => {
    if (!user) return;
    setIsSending(true);
    
    try {
      if (activeTab === 'variations') {
        const { error } = await supabase
          .from('outreach_variations')
          .upsert({
            variation_type: activeVariationLabel,
            subject: content[activeVariationLabel].subject,
            body: content[activeVariationLabel].message,
            user_id: user.id
          }, { onConflict: 'user_id,variation_type' });
        if (error) throw error;
      } else {
        const seq = sequences.find(s => s.id === activeSequenceId);
        if (!seq) return;
        
        const payload = {
          name: seq.name,
          steps: seq.steps,
          user_id: user.id
        };

        if (seq.id.startsWith('temp-')) {
          const { data, error } = await supabase
            .from('outreach_sequences')
            .insert(payload)
            .select();
          if (error) throw error;
          if (data) {
            setSequences(prev => prev.map(s => s.id === seq.id ? data[0] : s));
            setActiveSequenceId(data[0].id);
          }
        } else {
          const { error } = await supabase
            .from('outreach_sequences')
            .update(payload)
            .eq('id', seq.id);
          if (error) throw error;
        }
      }

      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSending(false);
    }
  };

  const addSequence = () => {
    const newId = `temp-${Date.now()}`;
    const newSeq = {
      id: newId,
      name: 'Uncharted Sequence',
      steps: [{ delay: 0, variation_type: 'A' }]
    };
    setSequences([newSeq, ...sequences]);
    setActiveSequenceId(newId);
    setActiveTab('sequences');
  };

  const updateSequenceStep = (stepIndex: number, updates: any) => {
    setSequences(prev => prev.map(s => {
      if (s.id !== activeSequenceId) return s;
      const newSteps = [...s.steps];
      newSteps[stepIndex] = { ...newSteps[stepIndex], ...updates };
      return { ...s, steps: newSteps };
    }));
  };

  const addSequenceStep = () => {
    setSequences(prev => prev.map(s => {
      if (s.id !== activeSequenceId) return s;
      return {
        ...s,
        steps: [...s.steps, { delay: 3, variation_type: 'A' }]
      };
    }));
  };

  const removeSequenceStep = (stepIndex: number) => {
    setSequences(prev => prev.map(s => {
      if (s.id !== activeSequenceId) return s;
      if (s.steps.length <= 1) return s;
      const newSteps = s.steps.filter((_: any, i: number) => i !== stepIndex);
      return { ...s, steps: newSteps };
    }));
  };

  const activeSequence = sequences.find(s => s.id === activeSequenceId);

  return (
    <div className="flex flex-col min-h-screen bg-bg-main">
      <Navbar />
      
      <main className="flex-1 mt-20 pb-20 md:pb-12 pt-6 md:pt-12 px-6 md:px-10 max-w-7xl mx-auto w-full">
        <header className="mb-8 md:mb-12 border-b border-bg-tertiary pb-8">
           <span className="uppercase tracking-[0.3em] text-[10px] font-bold text-text-tertiary mb-3 block">{t('outreach.composition')}</span>
           <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h1 className="text-4xl md:text-6xl font-serif leading-[0.95] text-text-primary">
                {t('outreach.title')} <br />
                <span className="italic ml-8 text-brand-blue">{activeTab === 'variations' ? t('outreach.subtitle') : 'Sequential Cadence'}</span>
              </h1>
              <div className="flex items-center gap-1 border border-bg-tertiary rounded-none p-1">
                <button 
                  onClick={() => setActiveTab('variations')}
                  className={cn(
                    "px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all",
                    activeTab === 'variations' ? "bg-brand-blue text-white" : "text-text-tertiary hover:bg-bg-secondary"
                  )}
                >
                  Variations
                </button>
                <button 
                  onClick={() => setActiveTab('sequences')}
                  className={cn(
                    "px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all",
                    activeTab === 'sequences' ? "bg-brand-blue text-white" : "text-text-tertiary hover:bg-bg-secondary"
                  )}
                >
                  Sequences
                </button>
              </div>
           </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-bg-tertiary rounded-none overflow-hidden">
          {/* Sidebar: Outreach Meta */}
          <div className="lg:col-span-3 border-r border-bg-tertiary p-6 md:p-10 bg-bg-secondary/30">
            {activeTab === 'variations' ? (
              <>
                <h4 className="uppercase tracking-[0.2em] text-[10px] font-bold mb-8 text-text-tertiary">{t('outreach.config')}</h4>
                
                <div className="space-y-10 md:space-y-12">
                  <div className="space-y-6">
                    <label className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest block">{t('outreach.delivery')}</label>
                    <div className="grid grid-cols-3 gap-0 border border-bg-tertiary">
                      {deliveryTimes.map((time) => (
                        <button 
                          key={time}
                          onClick={() => setActiveTime(time)}
                          className={cn(
                            "py-3 font-bold text-[10px] transition-all uppercase tracking-widest border-r last:border-r-0 border-bg-tertiary",
                            activeTime === time 
                              ? "bg-brand-blue text-white" 
                              : "bg-transparent text-text-tertiary hover:bg-bg-secondary"
                          )}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <label className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest block">{t('outreach.ab_testing')}</label>
                      <button 
                        onClick={addVariation}
                        className="p-1 text-brand-blue hover:text-brand-blue-hover transition-colors"
                        title="Add Variation"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                      {Object.keys(content).sort().map((v) => (
                        <div key={v} className="group relative">
                          <button 
                            onClick={() => setActiveVariationLabel(v)}
                            className={cn(
                              "w-full flex items-center justify-between p-6 border transition-all",
                              activeVariationLabel === v 
                                ? "bg-bg-secondary border-brand-blue" 
                                : "bg-transparent border-bg-tertiary text-text-tertiary"
                            )}
                          >
                            <span className="text-[11px] font-bold uppercase tracking-widest">{activeVariationLabel === v ? t('outreach.active') : t('outreach.draft')} {t('outreach.variation')} {v}</span>
                            <div className={cn("w-2 h-2 rounded-full", activeVariationLabel === v ? "bg-brand-blue" : "bg-bg-tertiary")} />
                          </button>
                          {Object.keys(content).length > 1 && (
                            <button 
                              onClick={(e) => { e.stopPropagation(); deleteVariation(v); }}
                              className="absolute -right-2 -top-2 bg-status-error text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
                            >
                              <Plus size={10} className="rotate-45" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <label className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest block">{t('outreach.dynamic_vars')}</label>
                    <div className="flex flex-wrap gap-3 md:gap-4">
                      {variables.map((v) => (
                        <button 
                          key={v} 
                          onClick={() => insertVariable(v)}
                          className="text-[10px] font-serif italic text-text-tertiary border-b border-bg-tertiary hover:text-brand-blue hover:border-brand-blue cursor-pointer transition-colors pb-1"
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between mb-8">
                  <h4 className="uppercase tracking-[0.2em] text-[10px] font-bold text-text-tertiary">Sequences</h4>
                  <button 
                    onClick={addSequence}
                    className="p-1 text-brand-blue hover:text-brand-blue-hover transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <div className="space-y-8">
                  <div className="space-y-4">
                    <label className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest block">Active Sequence</label>
                    <select 
                      value={activeSequenceId || ''} 
                      onChange={(e) => setActiveSequenceId(e.target.value)}
                      className="w-full bg-transparent border border-bg-tertiary p-4 text-[10px] font-bold uppercase tracking-widest focus:outline-none focus:border-brand-blue"
                    >
                      {sequences.map(s => (
                        <option key={s.id} value={s.id} className="bg-bg-main">{s.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-6 relative border-l border-bg-tertiary ml-2 pl-6 py-2">
                    {activeSequence?.steps.map((step: any, idx: number) => (
                      <div key={idx} className="relative group">
                        {/* Connection Dot */}
                        <div className="absolute -left-[29px] top-4 w-2 h-2 rounded-full bg-brand-blue border-[4px] border-bg-main box-content" />
                        
                        <div className="p-4 border border-bg-tertiary bg-white group-hover:border-brand-blue transition-all">
                          <div className="flex items-center justify-between mb-3 text-[9px] font-bold uppercase tracking-widest">
                            <span className="text-text-tertiary">Step {idx + 1}</span>
                            {idx > 0 && (
                              <button 
                                onClick={() => removeSequenceStep(idx)}
                                className="text-status-error opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <Trash2 size={12} />
                              </button>
                            )}
                          </div>
                          
                          <div className="space-y-3">
                            {idx > 0 && (
                              <div className="flex items-center gap-2 p-2 bg-bg-secondary/50 border border-bg-tertiary">
                                <Calendar size={10} className="text-text-tertiary" />
                                <span className="text-[8px] font-bold uppercase text-text-tertiary">Wait</span>
                                <input 
                                  type="number" 
                                  min="1"
                                  value={step.delay}
                                  onChange={(e) => updateSequenceStep(idx, { delay: parseInt(e.target.value) })}
                                  className="w-8 bg-transparent border-b border-bg-tertiary text-center text-[9px] font-bold focus:outline-none"
                                />
                                <span className="text-[8px] font-bold uppercase text-text-tertiary">Days</span>
                              </div>
                            )}

                            <div className="p-2 border border-bg-tertiary">
                              <select 
                                value={step.variation_type}
                                onChange={(e) => {
                                  updateSequenceStep(idx, { variation_type: e.target.value });
                                  setActiveVariationLabel(e.target.value);
                                }}
                                className="w-full bg-transparent text-[8px] font-bold uppercase tracking-widest focus:outline-none"
                              >
                                {Object.keys(content).sort().map(v => (
                                  <option key={v} value={v}>Variation {v}</option>
                                ))}
                              </select>
                            </div>
                            
                            <button 
                              onClick={() => setActiveVariationLabel(step.variation_type)}
                              className="w-full text-center text-[7px] font-bold uppercase tracking-widest text-brand-blue hover:text-brand-blue-hover mt-1"
                            >
                              Edit Message
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    <button 
                      onClick={addSequenceStep}
                      className="flex items-center gap-2 p-4 border border-dashed border-bg-tertiary w-full text-[9px] font-bold uppercase tracking-widest text-text-tertiary hover:border-brand-blue hover:text-brand-blue transition-all"
                    >
                      <Plus size={12} /> Add Follow-up
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Central Composition Area */}
          <div className="lg:col-span-6 p-6 md:p-12 flex flex-col h-[600px] md:h-[800px] bg-bg-main">
            <div className="w-full flex-1 flex flex-col">
              {activeTab === 'sequences' && activeSequence && (
                <div className="mb-8 p-4 bg-bg-secondary border border-bg-tertiary flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <ListOrdered size={16} className="text-brand-blue" />
                    <input 
                      type="text" 
                      value={activeSequence.name}
                      onChange={(e) => {
                        setSequences(prev => prev.map(s => s.id === activeSequenceId ? { ...s, name: e.target.value } : s));
                      }}
                      className="bg-transparent text-xs font-bold uppercase tracking-widest focus:outline-none border-b border-transparent focus:border-brand-blue w-48"
                    />
                  </div>
                  <div className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest bg-white px-3 py-1 border border-bg-tertiary">
                    Editing: Step {activeSequence.steps.findIndex((s: any) => s.variation_type === activeVariationLabel) + 1} (Variation {activeVariationLabel})
                  </div>
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div className="space-y-4">
                  <label className="text-[9px] font-bold text-text-tertiary uppercase tracking-[0.3em]">From</label>
                  <div className="border-b border-bg-tertiary pb-2 opacity-60">
                    <input 
                      type="text" 
                      value={user?.email || 'authenticated-user@archive.com'}
                      readOnly
                      className="w-full bg-transparent focus:outline-none text-sm font-serif italic text-text-secondary"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-[9px] font-bold text-text-tertiary uppercase tracking-[0.3em]">{t('outreach.subject')}</label>
                  <div className="border-b border-bg-tertiary pb-2 relative group">
                    <input 
                      type="text" 
                      value={content[activeVariationLabel]?.subject || ''}
                      onChange={(e) => handleUpdate('subject', e.target.value)}
                      onFocus={() => setFocusedField('subject')}
                      className="w-full bg-transparent focus:outline-none text-sm font-serif italic text-text-primary"
                    />
                    <div className="absolute top-full left-0 mt-2 opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none z-10">
                      <div className="bg-bg-secondary border border-bg-tertiary p-3 shadow-xl">
                        <span className="text-[8px] uppercase tracking-widest text-text-tertiary block mb-1">Dynamic Preview</span>
                        <p className="text-[11px] font-serif italic text-brand-blue whitespace-nowrap">
                          {renderPreview(content[activeVariationLabel]?.subject || '')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 md:space-y-6 flex-1 flex flex-col">
                <label className="text-[9px] font-bold text-text-tertiary uppercase tracking-[0.3em]">{t('outreach.message')}</label>
                <div className="flex-1 bg-bg-secondary border border-bg-tertiary p-1 flex flex-col">
                   <div className="flex items-center gap-6 p-4 border-b border-bg-tertiary text-text-tertiary">
                      <Bold size={14} className="hover:text-text-primary cursor-pointer" />
                      <Italic size={14} className="hover:text-text-primary cursor-pointer" />
                      <LinkIcon size={14} className="hover:text-text-primary cursor-pointer" />
                      <div className="w-px h-4 bg-bg-tertiary" />
                      <Sparkles size={14} className="text-brand-blue" />
                   </div>
                   <textarea 
                     className="w-full h-full p-6 md:p-10 bg-transparent focus:outline-none text-sm md:text-base font-serif leading-relaxed text-text-primary resize-none placeholder:text-text-tertiary"
                     value={content[activeVariationLabel]?.message || ''}
                     onFocus={() => setFocusedField('message')}
                     onChange={(e) => handleUpdate('message', e.target.value)}
                     placeholder="Resonate with your audience..."
                   />
                </div>
              </div>

              <div className="flex items-center justify-between pt-8 border-t border-bg-tertiary bg-bg-main">
                 <div className="flex items-center gap-4">
                    <button 
                      onClick={handleDispatch}
                      disabled={isSending || isSuccess}
                      className={cn(
                        "px-8 md:px-12 py-4 md:py-5 text-white text-[10px] font-bold uppercase tracking-[0.3em] transition-all flex items-center gap-2",
                        isSuccess ? "bg-status-success text-bg-main" : "bg-brand-blue hover:bg-brand-blue-hover"
                      )}
                    >
                      {isSending ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : isSuccess ? (
                        <CheckCircle2 size={14} />
                      ) : activeTab === 'variations' ? t('outreach.dispatch') : 'Save Sequence'}
                    </button>
                    <button className="p-4 md:p-5 border border-bg-tertiary text-text-tertiary hover:border-text-primary hover:text-text-primary transition-colors hidden sm:block">
                      <Send size={16} />
                    </button>
                 </div>
                 <span className="text-[9px] md:text-[10px] font-serif italic text-text-tertiary hidden sm:block">324 Words — Composition Optimal</span>
              </div>
            </div>
          </div>

          {/* Right Column: AI Co-pilot */}
          <div className="lg:col-span-3 border-l border-bg-tertiary p-6 md:p-10 flex flex-col bg-bg-secondary/20">
             <div className="flex items-center gap-3 mb-10">
                <Sparkles size={16} className="text-brand-blue" />
                <h4 className="uppercase tracking-[0.2em] text-[10px] font-bold text-text-tertiary">{t('outreach.analysis')}</h4>
             </div>

             <div className="space-y-10 md:space-y-12">
                <div className="group">
                   <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-text-tertiary mb-3 block">{t('outreach.open_rate')}</span>
                   <div className="text-4xl md:text-5xl font-serif italic text-text-primary">88%</div>
                   <div className="w-full bg-bg-tertiary h-0.5 mt-6 overflow-hidden">
                      <div className="bg-brand-blue h-full w-[88%]" />
                   </div>
                   <p className="text-[9px] text-text-tertiary mt-4 font-serif italic tracking-wide">Based on historical resonance history</p>
                </div>

                <div className="p-6 md:p-8 bg-bg-secondary text-text-primary border border-bg-tertiary flex flex-col gap-6 md:gap-8">
                   <div className="space-y-4">
                      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-text-tertiary">{t('outreach.advice')}</span>
                      <p className="text-xs md:text-sm font-serif leading-relaxed italic border-l border-brand-blue pl-4">
                        &quot;Your current phrasing in paragraph 2 mirrors historical resonance for your target roles.&quot;
                      </p>
                   </div>
                   <button className="text-[8px] font-bold uppercase tracking-widest text-brand-blue text-left hover:text-text-primary transition-colors">
                      {t('outreach.optimize')} →
                   </button>
                </div>

                <div className="mt-auto hidden lg:block">
                   <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-text-tertiary mb-6 block">{t('outreach.history')}</span>
                   <div className="space-y-4">
                     {['Variation A - 42% Open', 'Variation B - Draft', 'Archive 012 - 38% Open'].map((item, i) => (
                       <div key={i} className="flex items-center justify-between text-[11px] font-serif italic text-text-tertiary border-b border-bg-tertiary pb-2 hover:text-text-primary transition-colors cursor-pointer">
                          <span>{item.split('-')[0]}</span>
                          <span className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest opacity-40">{item.split('-')[1]}</span>
                       </div>
                     ))}
                   </div>
                </div>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}
