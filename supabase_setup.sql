-- INSTRUCTIONS:
-- 1. Copy the entire content of this file.
-- 2. Go to your Supabase Project -> SQL Editor.
-- 3. Paste the code and click "Run".
-- 4. Check if all tables were created successfully.

CREATE TABLE IF NOT EXISTS leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT,
  company TEXT NOT NULL,
  score INTEGER DEFAULT 0,
  intent TEXT CHECK (intent IN ('High', 'Medium', 'Low')),
  maturity INTEGER DEFAULT 1,
  region TEXT,
  sector TEXT,
  last_contact TEXT,
  linkedin TEXT,
  image_url TEXT,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Tabela de Conversas/Threads para o Inbox
CREATE TABLE IF NOT EXISTS threads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  company TEXT,
  role TEXT,
  intent TEXT,
  last_message_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  thread_id UUID REFERENCES threads(id) ON DELETE CASCADE,
  sender TEXT NOT NULL, -- 'Me' ou Nome do Contato
  text TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

-- Tabela de Campanhas/Variações para Outreach
CREATE TABLE IF NOT EXISTS outreach_variations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  variation_type TEXT NOT NULL,
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  UNIQUE(user_id, variation_type)
);

-- Tabela de Sequências de Follow-up
CREATE TABLE IF NOT EXISTS outreach_sequences (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  steps JSONB NOT NULL DEFAULT '[]', -- Array de { delay: number, variation_type: string }
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

-- Tabela de Perfis de Usuário
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  name TEXT,
  role TEXT,
  avatar_url TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Função para criar perfil automaticamente no sign up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, name)
  VALUES (new.id, new.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para o handle_new_user
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'on_auth_user_created') THEN
    CREATE TRIGGER on_auth_user_created
      AFTER INSERT ON auth.users
      FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
  END IF;
END $$;

-- Função para atualizar o updatedAt automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Adicionar updated_at em leads
ALTER TABLE leads ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT now();

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_leads_updated_at') THEN
    CREATE TRIGGER update_leads_updated_at BEFORE UPDATE ON leads FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
  END IF;
END $$;

-- Habilitar RLS em tudo
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE threads ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE outreach_variations ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Políticas de Segurança (Sempre via user_id)
DO $$
BEGIN
    DROP POLICY IF EXISTS "Leads: Owner only" ON leads;
    DROP POLICY IF EXISTS "Users can manage their own leads" ON leads;
    CREATE POLICY "Leads: Owner only" ON leads FOR ALL USING (auth.uid() = user_id);

    DROP POLICY IF EXISTS "Threads: Owner only" ON threads;
    CREATE POLICY "Threads: Owner only" ON threads FOR ALL USING (auth.uid() = user_id);

    DROP POLICY IF EXISTS "Messages: Owner only" ON messages;
    CREATE POLICY "Messages: Owner only" ON messages FOR ALL USING (
      EXISTS (SELECT 1 FROM threads WHERE threads.id = messages.thread_id AND threads.user_id = auth.uid())
    );

    DROP POLICY IF EXISTS "Outreach: Owner only" ON outreach_variations;
    CREATE POLICY "Outreach: Owner only" ON outreach_variations FOR ALL USING (auth.uid() = user_id);

    DROP POLICY IF EXISTS "Sequences: Owner only" ON outreach_sequences;
    CREATE POLICY "Sequences: Owner only" ON outreach_sequences FOR ALL USING (auth.uid() = user_id);

    DROP POLICY IF EXISTS "Profiles: Owner only" ON profiles;
    CREATE POLICY "Profiles: Owner only" ON profiles FOR ALL USING (auth.uid() = id);
END $$;
