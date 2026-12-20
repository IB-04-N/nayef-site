import { notFound, redirect } from 'next/navigation';
import { createServerSupabaseClient, getAuthenticatedAdmin } from '@/lib/supabase-server';
import type { ProjectRecord } from '@/lib/supabase-data';
import ProjectForm from '../../ProjectForm';

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditProjectPage({ params }: PageProps) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) redirect('/admin/login');

  const { id } = await params;
  const supabase = await createServerSupabaseClient();
  const { data: project } = await supabase.from('projects').select('*').eq('id', id).maybeSingle();

  if (!project) notFound();

  return <ProjectForm initialData={project as ProjectRecord} />;
}