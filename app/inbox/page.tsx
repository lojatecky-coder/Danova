'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Navbar } from '@/components/navbar';
import { 
  Search, 
  Sparkles, 
  Calendar, 
  Send, 
  Archive, 
  Bold, 
  Smile, 
  Paperclip, 
  AtSign, 
  Star, 
  MoreVertical,
  ChevronRight,
  Filter,
  CheckCircle2,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useLanguage } from '@/app/contexts/language-context';
import { useSupabase } from '@/app/contexts/supabase-context';
import { supabase } from '@/lib/supabase';
import { Thread, Message } from '@/types/supabase';

export default function InboxPage() {
  const { t } = useLanguage();
  const { user } = useSupabase();
  const [threads, setThreads] = useState<Thread[]>([]);
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeTab, setActiveTab] = useState('HOT');
  const [searchQuery, setSearchQuery] = useState('');
  const [replyText, setReplyText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isLoadingThreads, setIsLoadingThreads] = useState(true);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);

  // Fetch threads
  useEffect(() => {
    async function fetchThreads() {
      if (!user) {
        setIsLoadingThreads(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('threads')
          .select('*')
          .order('last_message_at', { ascending: false });

        if (error) throw error;
        setThreads(data || []);
        if (data && data.length > 0 && !selectedThreadId) {
          setSelectedThreadId(data[0].id);
        }
      } catch (err) {
        console.error('Error fetching threads:', err);
      } finally {
        setIsLoadingThreads(false);
      }
    }

    fetchThreads();
  }, [user, selectedThreadId]);

  // Fetch messages when thread changes
  useEffect(() => {
    async function fetchMessages() {
      if (!selectedThreadId) return;
      setIsLoadingMessages(true);
      try {
        const { data, error } = await supabase
          .from('messages')
          .select('*')
          .eq('thread_id', selectedThreadId)
          .order('created_at', { ascending: true });

        if (error) throw error;
        setMessages(data || []);
      } catch (err) {
        console.error('Error fetching messages:', err);
      } finally {
        setIsLoadingMessages(false);
      }
    }

    fetchMessages();

    // Subscribe to new messages
    const channel = supabase
      .channel(`thread_${selectedThreadId}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages', filter: `thread_id=eq.${selectedThreadId}` },
        (payload) => {
          setMessages((prev) => [...prev, payload.new as Message]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedThreadId]);

  const selectedThread = threads.find(t => t.id === selectedThreadId);

  const filteredThreads = useMemo(() => {
    return threads.filter(thread => 
      thread.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (thread.company?.toLowerCase() || '').includes(searchQuery.toLowerCase())
    );
  }, [threads, searchQuery]);

  const handleSend = async () => {
    if (!replyText.trim() || !selectedThreadId || !user) return;
    setIsSending(true);
    
    try {
      const newMessage = {
        thread_id: selectedThreadId,
        sender: 'Me',
        text: replyText
      };

      const { error } = await supabase.from('messages').insert([newMessage]);
      if (error) throw error;

      // Update thread last_message_at
      await supabase.from('threads').update({ last_message_at: new Date().toISOString() }).eq('id', selectedThreadId);
      
      setReplyText('');
    } catch (err) {
      console.error('Error sending message:', err);
    } finally {
      setIsSending(false);
    }
  };

  const handleSeedThreads = async () => {
    if (!user) return;
    setIsLoadingThreads(true);
    try {
      const sampleThread = {
        name: 'Elena Kovic',
        company: 'Skyview Systems',
        role: 'Director of Ops',
        intent: 'HIGH INTENT',
        user_id: user.id
      };

      const { data: tData, error: tError } = await supabase.from('threads').insert([sampleThread]).select();
      if (tError) throw tError;

      if (tData) {
        const sampleMessages = [
          { thread_id: tData[0].id, sender: 'Elena', text: "Hi Team, we reviewed the deck you sent over last night. The integration capabilities with our current CRM are impressive." },
          { thread_id: tData[0].id, sender: 'Me', text: "Glad to hear that, Elena! We've optimized that specific integration for high-volume environments like Skyview's." },
          { thread_id: tData[0].id, sender: 'Elena', text: "The pricing structure looks favorable. I've cc'd our VP of Operations to finalize the count." }
        ];
        await supabase.from('messages').insert(sampleMessages);
        setThreads([tData[0], ...threads]);
        setSelectedThreadId(tData[0].id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingThreads(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-bg-main">
      <Navbar />
      
      <main className="flex-1 mt-20 pb-20 md:pb-12 pt-6 md:pt-12 px-6 md:px-10 max-w-7xl mx-auto w-full">
        <header className="mb-8 md:mb-12 border-b border-bg-tertiary pb-8">
           <span className="uppercase tracking-[0.3em] text-[10px] font-bold text-text-tertiary mb-3 block">{t('inbox.archive')}</span>
           <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h1 className="text-4xl md:text-6xl font-serif leading-[0.95] text-text-primary">
                {t('inbox.title')} <br />
                <span className="italic ml-8 text-brand-blue">{t('inbox.subtitle')}</span>
              </h1>
              <p className="text-xs md:text-sm font-serif italic text-text-secondary max-w-xs md:text-right">
                {t('inbox.inbox_desc')}
              </p>
           </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-bg-tertiary h-[600px] md:h-[800px] rounded-none overflow-hidden">
          {/* Thread List Column */}
          <div className="hidden md:flex lg:col-span-5 border-r border-bg-tertiary bg-bg-secondary/30 flex-col h-full overflow-hidden">
            <div className="p-6 md:p-8 border-b border-bg-tertiary">
              <div className="relative border-b border-bg-tertiary pb-2 mb-8 text-text-tertiary">
                <Search className="absolute left-0 top-1" size={16} />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('leads.search_placeholder')}
                  className="w-full pl-8 pr-4 bg-transparent focus:outline-none font-serif italic text-sm text-text-primary placeholder:text-text-tertiary"
                />
              </div>

              <div className="flex gap-8 uppercase tracking-[0.2em] text-[10px] font-bold">
                {['HOT', 'WARM', 'COLD'].map((tab) => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "transition-all border-b-2 pb-1",
                      activeTab === tab 
                        ? "text-text-primary border-brand-blue" 
                        : "text-text-tertiary border-transparent hover:text-text-primary"
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar divide-y divide-bg-tertiary">
              {isLoadingThreads ? (
                <div className="p-20 flex flex-col items-center justify-center">
                  <Loader2 className="animate-spin text-brand-blue" />
                </div>
              ) : filteredThreads.length === 0 ? (
                <div className="p-10 text-center">
                  <p className="font-serif italic text-text-tertiary mb-4">No archives found.</p>
                  <button onClick={handleSeedThreads} className="text-[9px] font-bold uppercase tracking-widest text-brand-blue underline">Generate Seed</button>
                </div>
              ) : filteredThreads.map((t) => (
                <div 
                  key={t.id} 
                  onClick={() => setSelectedThreadId(t.id)}
                  className={cn(
                    "p-6 md:p-10 transition-all cursor-pointer group",
                    selectedThreadId === t.id ? "bg-bg-secondary/50" : "hover:bg-bg-secondary/30"
                  )}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full border border-bg-tertiary bg-bg-secondary flex items-center justify-center text-text-tertiary font-serif italic text-base">
                        {t.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-serif italic text-text-primary group-hover:text-brand-blue transition-colors leading-tight truncate">{t.name}</h3>
                        <span className="text-[8px] font-bold text-brand-blue uppercase tracking-widest mt-1 block">
                          {t.intent}
                        </span>
                      </div>
                    </div>
                    <span className="text-[8px] font-bold text-text-tertiary/40 uppercase tracking-widest flex-shrink-0">
                      {new Date(t.last_message_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-xs font-serif text-text-tertiary line-clamp-2 leading-relaxed italic">
                    {t.company} — {t.role}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Conversation Detail Column */}
          <div className="col-span-1 md:col-span-1 lg:col-span-7 flex flex-col h-full bg-bg-main relative">
            
            {selectedThread ? (
              <>
                {/* Thread Header */}
                <div className="p-6 md:p-10 border-b border-bg-tertiary flex items-center justify-between">
                  <div className="flex items-center gap-4 md:gap-6">
                    <div className="w-12 md:w-14 h-12 md:h-14 rounded-full border border-bg-tertiary bg-bg-secondary flex items-center justify-center text-lg md:text-xl text-text-tertiary font-serif italic">{selectedThread.name.charAt(0)}</div>
                    <div>
                      <h2 className="text-xl md:text-2xl font-serif italic text-text-primary">{selectedThread.name}</h2>
                      <p className="text-[9px] md:text-[10px] font-bold text-text-tertiary uppercase tracking-[0.2em] mt-1">{selectedThread.role} @ {selectedThread.company}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 underline md:gap-4 md:no-underline">
                     <button className="p-3 md:p-4 border border-bg-tertiary text-text-tertiary hover:text-text-primary transition-colors rounded-none">
                      <Star size={16} />
                    </button>
                    <button className="p-3 md:p-4 border border-bg-tertiary text-text-tertiary hover:text-text-primary transition-colors rounded-none">
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </div>

                {/* AI Insight Panel */}
                <div className="bg-bg-secondary text-text-primary p-6 md:p-10 flex items-start gap-4 md:gap-8 border-b border-bg-tertiary">
                  <div className="p-3 bg-bg-tertiary text-brand-blue flex-shrink-0">
                    <Sparkles size={20} fill="currentColor" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-text-tertiary uppercase tracking-[0.2em] mb-3 block">{t('inbox.insight')}</span>
                    <p className="text-sm md:text-base font-serif italic text-text-secondary leading-relaxed max-w-2xl">
                      {t('inbox.insight_p1')} <span className="text-text-primary not-italic font-bold">94% closing probability</span>. {t('inbox.insight_p2')} <span className="text-brand-blue font-bold not-italic underline decoration-1 underline-offset-4">{t('inbox.action')}</span>
                    </p>
                  </div>
                </div>

                {/* Chat View */}
                <div className="flex-1 overflow-y-auto p-6 md:p-12 space-y-10 md:space-y-12 bg-bg-main/30 no-scrollbar">
                  {isLoadingMessages ? (
                    <div className="h-full flex items-center justify-center">
                      <Loader2 className="animate-spin text-brand-blue" />
                    </div>
                  ) : (
                    <div className="flex flex-col gap-10">
                      {messages.map((msg) => (
                        <div key={msg.id} className={cn("flex", msg.sender === 'Me' ? "justify-end pl-12" : "justify-start pr-12")}>
                          <div className={cn(
                            "max-w-md",
                            msg.sender === 'Me' ? "text-right" : "border-l border-bg-tertiary pl-6 md:pl-8 py-2"
                          )}>
                            <p className={cn(
                              "text-sm md:text-base font-serif leading-relaxed italic",
                              msg.sender === 'Me' ? "text-text-primary" : "text-text-secondary"
                            )}>
                              {msg.text}
                            </p>
                            <div className={cn("flex gap-3 mt-4 items-center", msg.sender === 'Me' ? "justify-end" : "justify-start")}>
                              <span className="text-[7px] md:text-[8px] font-bold uppercase tracking-widest text-text-tertiary/40">
                                {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                              {msg.sender === 'Me' && <CheckCircle2 size={10} className="text-brand-blue/60" />}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Reply Input Area */}
                <div className="p-6 md:p-10 border-t border-bg-tertiary bg-bg-main">
                    <div className="flex items-center gap-4 md:gap-6 px-6 md:px-10 py-4 md:py-5 bg-bg-secondary border border-bg-tertiary">
                      <textarea 
                        rows={1}
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        onKeyDown={(e) => { if(e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                        placeholder={t('inbox.reply_placeholder')} 
                        className="flex-1 bg-transparent focus:outline-none font-serif italic text-sm md:text-base text-text-primary resize-none placeholder:text-text-tertiary"
                      />
                      <div className="flex items-center gap-4 md:gap-6 text-text-tertiary">
                        <Paperclip size={18} className="hover:text-text-primary transition-colors cursor-pointer hidden sm:block" />
                        <Smile size={18} className="hover:text-text-primary transition-colors cursor-pointer hidden sm:block" />
                        <div className="w-px h-6 bg-bg-tertiary hidden sm:block" />
                        <button 
                          onClick={handleSend}
                          disabled={isSending || !replyText.trim()}
                          className="text-text-primary hover:text-brand-blue transition-colors disabled:opacity-30"
                        >
                          {isSending ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                        </button>
                      </div>
                    </div>
                </div>
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center">
                <Archive size={48} className="text-text-tertiary mb-6 opacity-20" />
                <h2 className="text-2xl font-serif italic text-text-primary mb-4">Select an Archive</h2>
                <p className="text-sm font-serif italic text-text-tertiary max-w-xs">Access correspondence logs from your resonance sectors.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
