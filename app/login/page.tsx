'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Loader2, Sparkles, Send, UserPlus } from 'lucide-react';
import { useLanguage } from '@/app/contexts/language-context';
import { useSupabase } from '@/app/contexts/supabase-context';
import { useEffect } from 'react';
import { Logo } from '@/components/logo';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);
  const router = useRouter();
  const { t } = useLanguage();
  const { user, loading: sessionLoading } = useSupabase();

  useEffect(() => {
    console.log('LoginPage: Auth State Observed', { user: !!user, sessionLoading });
    if (!sessionLoading && user) {
      console.log('LoginPage: User authenticated, redirecting to dashboard');
      router.push('/');
    }
  }, [user, sessionLoading, router]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setError('A configuração do Supabase está ausente. Por favor, clique no ícone de engrenagem (Settings) no menu superior e adicione as variáveis: NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY com os valores que você possui.');
      return;
    }
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      if (isSignUp) {
        if (password.length < 6) {
          throw new Error('Access Code must be at least 6 characters.');
        }
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
            }
          }
        });
        if (error) {
          console.error('Sign Up Error:', error);
          if (error.message.includes('apiKey')) {
            throw new Error('Erro de Configuração: A chave do Supabase (API Key) parece estar incorreta. Verifique se você usou a "anon" key em Settings.');
          }
          throw error;
        }
        setSuccess(true);
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) {
          console.error('Sign In Error:', error);
          if (error.message.includes('apiKey') || error.message.includes('JWT')) {
            throw new Error('Erro de Configuração: A chave do Supabase (API Key) parece estar incorreta. Verifique se você usou a "anon" key (public) nas Settings.');
          }
          throw error;
        }
        console.log('Sign In Successful, redirecting...');
        router.push('/');
      }
    } catch (err: any) {
      console.error('Auth handler exception:', err);
      setError(err.message || 'Ocorreu um erro inesperado na autenticação.');
    } finally {
      setLoading(false);
    }
  };

  if (sessionLoading) {
    return (
      <div className="min-h-screen bg-bg-main flex items-center justify-center">
        <Sparkles size={32} className="text-brand-blue animate-pulse" />
      </div>
    );
  }

  if (success) {
    return (
      <div className="flex min-h-screen bg-bg-main items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md text-center space-y-8"
        >
          <div className="flex justify-center mb-4">
            <Logo />
          </div>
          <h1 className="text-3xl font-serif italic text-text-primary">
            {t('login.signup_title')}
          </h1>
          <div className="bg-bg-secondary border border-bg-tertiary p-8 space-y-6">
            <p className="text-sm font-serif italic text-text-secondary leading-relaxed">
              {t('login.signup_success')}
            </p>
            <button 
              onClick={() => { setSuccess(false); setIsSignUp(false); }}
              className="w-full bg-brand-blue text-white py-4 font-bold text-[10px] uppercase tracking-[0.3em] transition-all hover:bg-brand-blue-hover"
            >
              Back to System Login
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-bg-secondary items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white p-12 rounded-3xl shadow-xl shadow-bg-tertiary"
      >
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <Logo />
          </div>
          <h1 className="text-3xl font-sans font-black tracking-tight text-text-primary">
            {isSignUp ? t('login.signup_title') : t('login.signin_title')}
          </h1>
          <p className="text-text-secondary font-sans mt-3 text-sm">
            {isSignUp ? t('login.signup_subtitle') : t('login.signin_subtitle')}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          <div className="space-y-4">
            {isSignUp && (
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest block ml-1">{t('leads.name')}</label>
                <input 
                  type="text" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-bg-secondary border border-bg-tertiary rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue transition-all"
                  placeholder={t('leads.name')}
                  required={isSignUp}
                />
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest block ml-1">{t('login.email')}</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-bg-secondary border border-bg-tertiary rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue transition-all"
                placeholder={t('login.email_placeholder')}
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest block ml-1">{t('login.password_label')}</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-bg-secondary border border-bg-tertiary rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue transition-all"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-red-500 font-bold text-center bg-red-50 py-2 rounded-lg">{error}</p>
          )}

          <div className="space-y-4 pt-4">
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-brand-blue text-white py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all hover:bg-brand-blue-hover shadow-lg shadow-brand-blue/20 flex items-center justify-center gap-2 hover:translate-y-[-1px] active:translate-y-0"
            >
              {loading ? <Loader2 className="animate-spin" size={16} /> : (isSignUp ? <UserPlus size={16} /> : <Send size={16} />)}
              {isSignUp ? t('login.signup_btn') : t('login.signin_btn')}
            </button>
            <button 
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="w-full text-text-tertiary py-2 font-bold text-[8px] uppercase tracking-[0.3em] hover:text-text-primary transition-colors"
            >
              {isSignUp ? t('login.already_have') : t('login.request_access')}
            </button>
          </div>
        </form>
        
        <div className="mt-20 flex flex-col items-center gap-6">
          <div className="h-px w-10 bg-bg-tertiary" />
          <p className="text-[7px] font-bold text-text-tertiary uppercase tracking-[0.5em] text-center">
            Encrypted Metadata Protocol <br />
            Rev. 2.0.4 — © 2026
          </p>
        </div>
      </motion.div>
    </div>
  );
}
