'use client';

import { useState } from 'react';
import {
  FolderGit2,
  Plus,
  Search,
  Eye,
  EyeOff,
  Trash2,
  Edit,
  ArrowUp,
  ArrowDown,
  AlertTriangle,
  ExternalLink,
} from 'lucide-react';
import type { ProjectRecord } from '@/lib/supabase-data';
import {
  togglePublishAction,
  deleteProjectAction,
  updateProjectOrderAction,
} from './actions';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';

export default function ProjectsClientTable({
  initialProjects,
}: {
  initialProjects: ProjectRecord[];
}) {
  const [projects, setProjects] = useState<ProjectRecord[]>(initialProjects);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<
    'all' | 'website' | 'app' | 'system'
  >('all');
  const [filterStatus, setFilterStatus] = useState<
    'all' | 'published' | 'draft'
  >('all');

  const [deletingProject, setDeletingProject] =
    useState<ProjectRecord | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [message, setMessage] = useState<{
    text: string;
    type: 'success' | 'error';
  } | null>(null);

  const filtered = projects.filter((p) => {
    const matchesSearch =
      p.title_ar.toLowerCase().includes(search.toLowerCase()) ||
      p.title_en.toLowerCase().includes(search.toLowerCase()) ||
      p.slug.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === 'all' || p.type === filterType;
    const matchesStatus =
      filterStatus === 'all' ||
      (filterStatus === 'published' && p.is_published) ||
      (filterStatus === 'draft' && !p.is_published);
    return matchesSearch && matchesType && matchesStatus;
  });

  async function handleTogglePublish(p: ProjectRecord) {
    const nextStatus = !p.is_published;
    const res = await togglePublishAction(p.id, nextStatus, p.slug);
    if (res.ok) {
      setProjects((prev) =>
        prev.map((item) =>
          item.id === p.id ? { ...item, is_published: nextStatus } : item
        )
      );
      setMessage({
        text: nextStatus
          ? 'تم نشر المشروع بنجاح'
          : 'تم تحويل المشروع إلى مسودة',
        type: 'success',
      });
    } else {
      setMessage({
        text: res.error || 'حدث خطأ في التحديث',
        type: 'error',
      });
    }
  }

  async function handleMoveOrder(p: ProjectRecord, direction: 'up' | 'down') {
    const newOrder = direction === 'up' ? p.sort_order - 1 : p.sort_order + 1;
    const res = await updateProjectOrderAction(p.id, newOrder, p.slug);
    if (res.ok) {
      setProjects((prev) =>
        prev
          .map((item) =>
            item.id === p.id ? { ...item, sort_order: newOrder } : item
          )
          .sort((a, b) => a.sort_order - b.sort_order)
      );
    }
  }

  async function confirmDelete() {
    if (!deletingProject) return;
    setIsDeleting(true);

    const allImages = [
      ...(deletingProject.cover_url ? [deletingProject.cover_url] : []),
      ...(deletingProject.gallery || []),
    ];

    const res = await deleteProjectAction(
      deletingProject.id,
      deletingProject.slug,
      allImages
    );
    setIsDeleting(false);

    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== deletingProject.id));
      setMessage({
        text: 'تم حذف المشروع وجميع صوره بنجاح',
        type: 'success',
      });
      setDeletingProject(null);
    } else {
      setMessage({ text: res.error || 'فشل حذف المشروع', type: 'error' });
    }
  }

  return (
    <div className="space-y-6 text-start">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-[#222B4D] bg-[#121933] text-[#818CF8]">
              <FolderGit2 className="h-5 w-5" />
            </span>
            <h1 className="font-heading text-xl font-bold text-white sm:text-2xl">
              إدارة المشاريع
            </h1>
          </div>
          <p className="mt-1 text-xs text-[#9AA4C0]">
            أضف وعدّل ونظّم المشاريع ودراسات الحالة في معرض أعمالك
          </p>
        </div>

        <a
          href="/admin/projects/new"
          className="motion-interactive inline-flex items-center gap-2 rounded-control bg-[#4F46E5] px-4 py-2.5 text-xs font-semibold text-white shadow-soft hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-[#818CF8]"
        >
          <Plus className="h-4 w-4" />
          <span>إضافة مشروع جديد</span>
        </a>
      </div>

      {/* Alert Banner */}
      {message && (
        <div
          className={`rounded-control border p-3.5 text-xs font-medium ${
            message.type === 'success'
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Search & Filter Bar */}
      <div className="flex flex-wrap items-center gap-3 rounded-card border border-[#222B4D] bg-[#121933] p-4 shadow-card">
        <div className="relative min-w-[200px] flex-1">
          <input
            type="text"
            placeholder="ابحث بالاسم أو الرابط..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-control border border-[#222B4D] bg-[#0B1020] ps-9 pe-3 py-2 text-xs text-white placeholder-[#5B6478] focus:border-[#818CF8] focus:outline-none"
          />
          <Search className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5B6478]" />
        </div>

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value as any)}
          aria-label="تصفية حسب نوع المشروع"
          className="rounded-control border border-[#222B4D] bg-[#0B1020] px-3 py-2 text-xs text-white focus:border-[#818CF8] focus:outline-none"
        >
          <option value="all">كل الأنواع</option>
          <option value="website">موقع (Website)</option>
          <option value="app">تطبيق (App)</option>
          <option value="system">نظام (System)</option>
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as any)}
          aria-label="تصفية حسب حالة النشر"
          className="rounded-control border border-[#222B4D] bg-[#0B1020] px-3 py-2 text-xs text-white focus:border-[#818CF8] focus:outline-none"
        >
          <option value="all">كل الحالات</option>
          <option value="published">منشور فقط</option>
          <option value="draft">مسودة فقط</option>
        </select>
      </div>

      {/* 1. Mobile Cards View (يظهر فقط في شاشات الجوال sm وأقل بشكل فخم ومتباعد) */}
      <div className="space-y-3 sm:hidden">
        {filtered.length === 0 ? (
          <div className="rounded-card border border-[#222B4D] bg-[#121933] p-6 text-center text-xs text-[#5B6478]">
            لا توجد مشاريع مطابقة.
          </div>
        ) : (
          filtered.map((p) => (
            <div
              key={p.id}
              className="rounded-card border border-[#222B4D] bg-[#121933] p-4 shadow-card"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  {p.cover_url ? (
                    <img
                      src={p.cover_url}
                      alt={p.title_ar}
                      className="h-12 w-16 shrink-0 rounded-control border border-[#222B4D] object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-control border border-[#222B4D] bg-[#0B1020] text-[10px] text-[#5B6478]">
                      بدون غلاف
                    </div>
                  )}

                  <div>
                    <h2 className="font-heading text-sm font-bold text-white">
                      {p.title_ar}
                    </h2>
                    <p className="font-numeric text-[11px] text-[#9AA4C0]">
                      {p.slug}
                    </p>
                    <span className="mt-1 inline-block rounded bg-[#0B1020] px-2 py-0.5 text-[10px] text-[#818CF8]">
                      {p.type} • {p.sector}
                    </span>
                  </div>
                </div>

                {/* Publish status toggle button */}
                <button
                  type="button"
                  onClick={() => handleTogglePublish(p)}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                    p.is_published
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                      : 'border-zinc-500/30 bg-zinc-500/10 text-zinc-400'
                  }`}
                >
                  {p.is_published ? (
                    <>
                      <Eye className="h-3 w-3" />
                      <span>منشور</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3 w-3" />
                      <span>مسودة</span>
                    </>
                  )}
                </button>
              </div>

              {/* Bottom Mobile Action Buttons */}
              <div className="mt-4 flex items-center justify-between border-t border-[#222B4D] pt-3 text-xs">
                {/* Reorder Buttons */}
                <div className="flex items-center gap-1 font-numeric text-[#9AA4C0]">
                  <span className="text-[10px]">الترتيب:</span>
                  <button
                    type="button"
                    onClick={() => handleMoveOrder(p, 'up')}
                    className="rounded border border-[#222B4D] p-1 hover:text-white"
                  >
                    <ArrowUp className="h-3 w-3" />
                  </button>
                  <span className="font-bold text-white px-1">
                    {p.sort_order}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleMoveOrder(p, 'down')}
                    className="rounded border border-[#222B4D] p-1 hover:text-white"
                  >
                    <ArrowDown className="h-3 w-3" />
                  </button>
                </div>

                {/* Actions: View, Edit, Delete */}
                <div className="flex items-center gap-2">
                  <a
                    href={`/work/${p.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-control border border-[#222B4D] bg-[#0B1020] p-1.5 text-[#9AA4C0] hover:text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={`/admin/projects/${p.id}/edit`}
                    className="rounded-control border border-[#222B4D] bg-[#0B1020] p-1.5 text-[#818CF8]"
                  >
                    <Edit className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setDeletingProject(p)}
                    className="rounded-control border border-[#222B4D] bg-[#0B1020] p-1.5 text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* 2. Desktop Table View (يظهر في الشاشات العريضة sm فما فوق بكامل تفاصيله) */}
      <div className="hidden sm:block overflow-x-auto rounded-card border border-[#222B4D] bg-[#121933] shadow-card">
        <table className="w-full text-start text-xs text-[#EEF1FA]">
          <thead className="border-b border-[#222B4D] bg-[#0B1020]/60 text-[#9AA4C0]">
            <tr>
              <th className="p-3.5 font-medium">الترتيب</th>
              <th className="p-3.5 font-medium">الغلاف</th>
              <th className="p-3.5 font-medium">عنوان المشروع</th>
              <th className="p-3.5 font-medium">النوع / القطاع</th>
              <th className="p-3.5 font-medium">الحالة</th>
              <th className="p-3.5 text-center font-medium">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#222B4D]/60">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-[#5B6478]">
                  لا توجد مشاريع مطابقة للبحث أو الفلترة.
                </td>
              </tr>
            ) : (
              filtered.map((p) => (
                <tr
                  key={p.id}
                  className="transition-colors hover:bg-[#0B1020]/40"
                >
                  <td className="p-3.5">
                    <div className="flex items-center gap-1 font-numeric text-[#9AA4C0]">
                      <button
                        type="button"
                        onClick={() => handleMoveOrder(p, 'up')}
                        title="تقديم للأعلى"
                        className="rounded p-1 hover:bg-[#222B4D] hover:text-white"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </button>
                      <span className="w-4 text-center font-bold">
                        {p.sort_order}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleMoveOrder(p, 'down')}
                        title="تأخير للأسفل"
                        className="rounded p-1 hover:bg-[#222B4D] hover:text-white"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </button>
                    </div>
                  </td>
                  <td className="p-3.5">
                    {p.cover_url ? (
                      <img
                        src={p.cover_url}
                        alt={p.title_ar}
                        className="h-10 w-16 rounded-control border border-[#222B4D] object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-16 items-center justify-center rounded-control border border-[#222B4D] bg-[#0B1020] text-[10px] text-[#5B6478]">
                        لا يوجد
                      </div>
                    )}
                  </td>
                  <td className="p-3.5">
                    <div className="font-heading font-semibold text-white">
                      {p.title_ar}
                    </div>
                    <div className="font-numeric mt-0.5 text-[11px] text-[#9AA4C0]">
                      {p.slug}
                    </div>
                  </td>
                  <td className="p-3.5">
                    <span className="inline-block rounded-control border border-[#222B4D] bg-[#0B1020] px-2 py-0.5 text-[11px] text-[#818CF8]">
                      {p.type} • {p.sector}
                    </span>
                  </td>
                  <td className="p-3.5">
                    <button
                      type="button"
                      onClick={() => handleTogglePublish(p)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        p.is_published
                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                          : 'border-zinc-500/30 bg-zinc-500/10 text-zinc-400 hover:bg-zinc-500/20'
                      }`}
                    >
                      {p.is_published ? (
                        <>
                          <Eye className="h-3 w-3" />
                          <span>منشور</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="h-3 w-3" />
                          <span>مسودة</span>
                        </>
                      )}
                    </button>
                  </td>
                  <td className="p-3.5">
                    <div className="flex items-center justify-center gap-2">
                      <a
                        href={`/work/${p.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="معاينة في الموقع"
                        className="rounded-control border border-[#222B4D] p-1.5 text-[#9AA4C0] hover:border-[#818CF8] hover:text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={`/admin/projects/${p.id}/edit`}
                        title="تعديل المشروع"
                        className="rounded-control border border-[#222B4D] p-1.5 text-[#818CF8] hover:border-[#818CF8] hover:bg-[#818CF8]/10"
                      >
                        <Edit className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setDeletingProject(p)}
                        title="حذف المشروع"
                        className="rounded-control border border-[#222B4D] p-1.5 text-rose-400 hover:border-rose-500/50 hover:bg-rose-500/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deletingProject)}
        onClose={() => setDeletingProject(null)}
        title="تأكيد حذف المشروع"
      >
        <div className="space-y-4 text-start">
          <div className="flex items-start gap-3 rounded-control border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              أنت على وشك حذف مشروع{' '}
              <strong>{deletingProject?.title_ar}</strong> بشكل نهائي مع جميع
              صوره المرفوعة من مخزن الصور. لن يمكنك التراجع عن هذا الإجراء!
            </p>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setDeletingProject(null)}
              disabled={isDeleting}
            >
              إلغاء
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={confirmDelete}
              isLoading={isDeleting}
              className="bg-rose-600 hover:bg-rose-700 focus-visible:outline-rose-500"
            >
              نعم، احذف المشروع
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}