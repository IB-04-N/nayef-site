import { redirect } from 'next/navigation';
import { Inbox } from 'lucide-react';
import { getAuthenticatedAdmin } from '@/lib/supabase-server';

export default async function AdminLeadsPage() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) redirect('/admin/login');

  return (
    <div className="space-y-6 text-start">
      <div className="flex items-center gap-3">
        <Inbox className="h-6 w-6 text-[#818CF8]" />
        <h1 className="font-heading text-2xl font-bold text-white">طلبات العملاء (Leads)</h1>
      </div>
      <div className="rounded-card border border-[#222B4D] bg-[#121933] p-6 text-sm text-[#9AA4C0]">
        ستتمكن هنا من رؤية تفاصيل كل استفسار وتغيير حالته (جديد، تم التواصل، مؤرشف).
      </div>
    </div>
  );
}