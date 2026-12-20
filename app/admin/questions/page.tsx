import { redirect } from 'next/navigation';
import { createServerSupabaseClient, getAuthenticatedAdmin } from '@/lib/supabase-server';
import type { QuestionRecord } from '@/lib/supabase-data';
import QuestionsClientManager from './QuestionsClientManager';

export const dynamic = 'force-dynamic';

export default async function AdminQuestionsPage() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) redirect('/admin/login');

  const supabase = await createServerSupabaseClient();
  const { data: questions } = await supabase
    .from('questions')
    .select('*')
    .order('created_at', { ascending: false });

  return <QuestionsClientManager initialQuestions={(questions as QuestionRecord[]) || []} />;
}