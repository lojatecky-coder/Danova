export interface Lead {
  id: string;
  name: string;
  email: string;
  role: string | null;
  company: string;
  score: number;
  intent: 'High' | 'Medium' | 'Low';
  maturity: number;
  region: string | null;
  sector: string | null;
  last_contact: string | null;
  linkedin: string | null;
  image_url: string | null;
  user_id: string;
  created_at: string;
}

export interface Thread {
  id: string;
  name: string;
  company: string | null;
  role: string | null;
  intent: string | null;
  last_message_at: string;
  user_id: string;
  created_at: string;
}

export interface Message {
  id: string;
  thread_id: string;
  sender: string;
  text: string;
  created_at: string;
}

export interface OutreachVariation {
  id: string;
  variation_type: string;
  subject: string;
  body: string;
  user_id: string;
  created_at: string;
}

export type LeadInsert = Omit<Lead, 'id' | 'created_at'>;
export type LeadUpdate = Partial<LeadInsert>;
