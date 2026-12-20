import { redirect } from 'next/navigation';
import { createServerSupabaseClient, getAuthenticatedAdmin } from '@/lib/supabase-server';
import LeadsClientManager from './LeadsClientManager';

export const dynamic = 'force-dynamic';

export interface LeadItem {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  country: string | null;
  service: string;
  budget_range: string | null;
  timeline: string | null;
  message: string | null;
  estimate_json: any;
  preferred_channel: 'whatsapp' | 'email' | 'call';
  language: 'ar' | 'en';
  status: 'new' | 'contacted' | 'qualified' | 'archived';
  created_at: string;
}

export default async function AdminLeadsPage() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) redirect('/admin/login');

  const supabase = await createServerSupabaseClient();
  const { data: leads } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  return <LeadsClientManager initialLeads={(leads as LeadItem[]) || []} />;
}