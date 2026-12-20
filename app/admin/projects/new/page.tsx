import { redirect } from 'next/navigation';
import { getAuthenticatedAdmin } from '@/lib/supabase-server';
import ProjectForm from '../ProjectForm';

export default async function NewProjectPage() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) redirect('/admin/login');

  return <ProjectForm initialData={null} />;
}