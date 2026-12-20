import { redirect } from 'next/navigation';
import { createServerSupabaseClient, getAuthenticatedAdmin } from '@/lib/supabase-server';
import type { ProjectRecord } from '@/lib/supabase-data';
import ProjectsClientTable from './ProjectsClientTable';

export const dynamic = 'force-dynamic';

export default async function AdminProjectsPage() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) redirect('/admin/login');

  const supabase = await createServerSupabaseClient();
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  return <ProjectsClientTable initialProjects={(projects as ProjectRecord[]) || []} />;
}