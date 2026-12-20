import { redirect } from 'next/navigation';
import { FolderGit2 } from 'lucide-react';
import { getAuthenticatedAdmin } from '@/lib/supabase-server';

export default async function AdminProjectsPage() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) redirect('/admin/login');

  return (
    <div className="space-y-6 text-start">
      <div className="flex items-center gap-3">
        <FolderGit2 className="h-6 w-6 text-[#818CF8]" />
        <h1 className="font-heading text-2xl font-bold text-white">إدارة المشاريع (Projects)</h1>
      </div>
      <div className="rounded-card border border-[#222B4D] bg-[#121933] p-6 text-sm text-[#9AA4C0]">
        ستتمكن هنا من إضافة وتعديل مشاريعك ورفع الصور إلى مخزن project-images في المرحلة القادمة.
      </div>
    </div>
  );
}