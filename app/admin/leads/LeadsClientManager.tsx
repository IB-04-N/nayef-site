'use client';

import { useState } from 'react';
import {
  Inbox,
  Search,
  MessageCircle,
  Mail,
  Phone,
  Trash2,
  Calendar,
  DollarSign,
  Clock,
  Globe,
  AlertTriangle,
  ChevronDown,
  Calculator,
} from 'lucide-react';
import type { LeadItem } from './page';
import { updateLeadStatusAction, deleteLeadAction } from './actions';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';

const STATUS_CONFIG: Record<
  LeadItem['status'],
  { label: string; bg: string; text: string; border: string }
> = {
  new: { label: 'جديد', bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  contacted: { label: 'تم التواصل', bg: 'bg-sky-500/10', text: 'text-sky-400', border: 'border-sky-500/30' },
  qualified: { label: 'مؤهل / قيد العمل', bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/30' },
  archived: { label: 'مؤرشف', bg: 'bg-zinc-500/10', text: 'text-zinc-400', border: 'border-zinc-500/30' },
};

export default function LeadsClientManager({ initialLeads }: { initialLeads: LeadItem[] }) {
  const [leads, setLeads] = useState<LeadItem[]>(initialLeads);
  const [tab, setTab] = useState<'all' | 'new' | 'contacted' | 'qualified' | 'archived'>('all');
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  // Detail Modal
  const [viewingLead, setViewingLead] = useState<LeadItem | null>(null);

  // Delete Modal
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const filtered = leads.filter((item) => {
    const matchesTab = tab === 'all' || item.status === tab;
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase()) ||
      (item.phone && item.phone.includes(search)) ||
      item.service.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  async function handleStatusChange(id: string, status: LeadItem['status']) {
    const res = await updateLeadStatusAction(id, status);
    if (res.ok) {
      setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
      setMessage(`تم تغيير حالة الطلب إلى "${STATUS_CONFIG[status].label}" بنجاح.`);
      if (viewingLead && viewingLead.id === id) {
        setViewingLead({ ...viewingLead, status });
      }
    }
  }

  async function handleConfirmDelete() {
    if (!deletingId) return;
    setIsDeleting(true);
    const res = await deleteLeadAction(deletingId);
    setIsDeleting(false);

    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l.id !== deletingId));
      setDeletingId(null);
      if (viewingLead?.id === deletingId) setViewingLead(null);
      setMessage('تم حذف الطلب نهائياً.');
    }
  }

  return (
    <div className="space-y-6 text-start">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-[#222B4D] bg-[#121933] text-[#818CF8]">
              <Inbox className="h-5 w-5" />
            </span>
            <h1 className="font-heading text-2xl font-bold text-white">طلبات العملاء (Leads)</h1>
          </div>
          <p className="mt-1 text-xs text-[#9AA4C0]">
            الاستفسارات الواردة من نموذج التواصل الذكي وحاسبة مدة المشروع
          </p>
        </div>
      </div>

      {message && (
        <div className="rounded-control border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-300">
          {message}
        </div>
      )}

      {/* Tabs & Search */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-card border border-[#222B4D] bg-[#121933] p-4 shadow-card">
        {/* Status Tabs */}
        <div className="flex flex-wrap gap-1.5 text-xs font-medium">
          {(['all', 'new', 'contacted', 'qualified', 'archived'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-control px-3 py-1.5 transition-colors ${
                tab === t
                  ? 'bg-[#818CF8] text-[#0B1020] font-bold'
                  : 'bg-[#0B1020] text-[#9AA4C0] hover:text-white'
              }`}
            >
              {t === 'all' && `الكل (${leads.length})`}
              {t === 'new' && `الجديدة (${leads.filter((l) => l.status === 'new').length})`}
              {t === 'contacted' && `تم التواصل (${leads.filter((l) => l.status === 'contacted').length})`}
              {t === 'qualified' && `مؤهلة (${leads.filter((l) => l.status === 'qualified').length})`}
              {t === 'archived' && `مؤرشفة (${leads.filter((l) => l.status === 'archived').length})`}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px]">
          <input
            type="text"
            placeholder="بحث بالاسم أو الإيميل أو الخدمة..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-control border border-[#222B4D] bg-[#0B1020] ps-9 pe-3 py-1.5 text-xs text-white placeholder-[#5B6478] focus:border-[#818CF8] focus:outline-none"
          />
          <Search className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5B6478]" />
        </div>
      </div>

      {/* Leads Cards Grid */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-card border border-[#222B4D] bg-[#121933] p-8 text-center text-xs text-[#5B6478]">
            لا توجد طلبات عملاء مطابقة في هذا القسم.
          </div>
        ) : (
          filtered.map((lead) => {
            const statusStyle = STATUS_CONFIG[lead.status] || STATUS_CONFIG.new;
            const cleanPhone = (lead.phone || '').replace(/\D/g, '');
            const hasEstimate = Boolean(lead.estimate_json && lead.estimate_json.minWeeks);

            return (
              <div
                key={lead.id}
                className="rounded-card border border-[#222B4D] bg-[#121933] p-5 shadow-card transition-colors hover:border-[#818CF8]/40"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="font-heading text-base font-bold text-white">{lead.name}</h2>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusStyle.border} ${statusStyle.bg} ${statusStyle.text}`}
                      >
                        {statusStyle.label}
                      </span>
                      {hasEstimate && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-purple-500/30 bg-purple-500/10 px-2 py-0.5 text-[10px] text-purple-400">
                          <Calculator className="h-3 w-3" />
                          <span>مرفق تقدير حاسبة</span>
                        </span>
                      )}
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[#9AA4C0]">
                      <span className="inline-flex items-center gap-1.5">
                        <Mail className="h-3.5 w-3.5 text-[#818CF8]" />
                        <span className="font-numeric">{lead.email}</span>
                      </span>

                      {lead.phone && (
                        <span className="inline-flex items-center gap-1.5">
                          <Phone className="h-3.5 w-3.5 text-[#818CF8]" />
                          <span className="font-numeric" dir="ltr">{lead.phone}</span>
                        </span>
                      )}

                      {lead.country && (
                        <span className="inline-flex items-center gap-1.5 uppercase">
                          <Globe className="h-3.5 w-3.5 text-[#818CF8]" />
                          <span>{lead.country}</span>
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#818CF8]" />
                        <span className="font-numeric">
                          {new Date(lead.created_at).toLocaleDateString('ar-SA')}
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* Quick Action Buttons */}
                  <div className="flex items-center gap-2">
                    {/* WhatsApp Quick Chat */}
                    {cleanPhone && (
                      <a
                        href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                          `مرحباً يا ${lead.name}، معك نايف بخصوص استفسارك عن مشروع (${lead.service}).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-control border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>واتساب</span>
                      </a>
                    )}

                    {/* Email Reply */}
                    <a
                      href={`mailto:${lead.email}?subject=${encodeURIComponent(
                        `بخصوص طلبك — نايف`
                      )}`}
                      className="inline-flex items-center gap-1.5 rounded-control border border-[#222B4D] bg-[#0B1020] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#818CF8]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>إيميل</span>
                    </a>

                    {/* Change Status Dropdown */}
                    <select
                      value={lead.status}
                      onChange={(e) => handleStatusChange(lead.id, e.target.value as any)}
                      aria-label="تغيير حالة الطلب"
                      className="rounded-control border border-[#222B4D] bg-[#0B1020] px-2.5 py-1.5 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                    >
                      <option value="new">جديد</option>
                      <option value="contacted">تم التواصل</option>
                      <option value="qualified">مؤهل / قيد العمل</option>
                      <option value="archived">مؤرشف</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => setDeletingId(lead.id)}
                      title="حذف الطلب"
                      aria-label="حذف الطلب"
                      className="rounded-control border border-[#222B4D] p-1.5 text-rose-400 hover:bg-rose-500/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Service & Scope summary */}
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#222B4D] pt-3 text-xs">
                  <span className="rounded bg-[#0B1020] px-2.5 py-1 font-semibold text-[#818CF8]">
                    الخدمة: {lead.service}
                  </span>
                  {lead.budget_range && (
                    <span className="inline-flex items-center gap-1 rounded bg-[#0B1020] px-2.5 py-1 text-zinc-300">
                      <DollarSign className="h-3 w-3 text-[#2DD4BF]" />
                      <span>{lead.budget_range}</span>
                    </span>
                  )}
                  {lead.timeline && (
                    <span className="inline-flex items-center gap-1 rounded bg-[#0B1020] px-2.5 py-1 text-zinc-300">
                      <Clock className="h-3 w-3 text-[#818CF8]" />
                      <span>{lead.timeline}</span>
                    </span>
                  )}
                  <span className="rounded bg-[#0B10 القناة] px-2 py-0.5 text-[11px] text-[#9AA4C0]">
                    القناة المفضلة: {lead.preferred_channel}
                  </span>
                </div>

                {/* Message Body */}
                {lead.message && (
                  <div className="mt-3 rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs text-[#EEF1FA]">
                    <p className="font-semibold text-[#9AA4C0]">تفاصيل الفكرة / الرسالة:</p>
                    <p className="mt-1 whitespace-pre-wrap leading-relaxed">{lead.message}</p>
                  </div>
                )}

                {/* Calculator estimate JSON details (if attached) */}
                {hasEstimate && (
                  <details className="mt-3 rounded-control border border-purple-500/20 bg-purple-500/5 p-3 text-xs text-purple-200">
                    <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                      <span>عرض تفاصيل حاسبة المدة المرفقة</span>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </summary>
                    <pre className="font-numeric mt-2 overflow-x-auto rounded bg-[#0B1020] p-3 text-[11px] text-[#818CF8]">
                      {JSON.stringify(lead.estimate_json, null, 2)}
                    </pre>
                  </details>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={Boolean(deletingId)} onClose={() => setDeletingId(null)} title="تأكيد حذف طلب العميل">
        <div className="space-y-4 text-start">
          <div className="flex items-center gap-2 text-xs text-rose-300">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>هل أنت متأكد من حذف هذا الطلب نهائياً من قاعدة البيانات؟</span>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" size="sm" onClick={() => setDeletingId(null)}>
              إلغاء
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleConfirmDelete}
              isLoading={isDeleting}
              className="bg-rose-600 hover:bg-rose-700"
            >
              حذف نهائي
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}