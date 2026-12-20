'use client';

import { useState } from 'react';
import { Star, Check, X, Trash2, Edit, Plus, AlertTriangle } from 'lucide-react';
import type { TestimonialRecord } from '@/lib/supabase-data';
import {
  setReviewStatusAction,
  updateReviewAction,
  deleteReviewAction,
  createManualReviewAction,
} from './actions';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';

export default function ReviewsClientManager({
  initialReviews,
}: {
  initialReviews: TestimonialRecord[];
}) {
  const [reviews, setReviews] = useState<TestimonialRecord[]>(initialReviews);
  const [tab, setTab] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const [message, setMessage] = useState<string | null>(null);

  // Edit Modal State
  const [editingReview, setEditingReview] = useState<TestimonialRecord | null>(null);
  const [editName, setEditName] = useState('');
  const [editRole, setEditRole] = useState('');
  const [editContent, setEditContent] = useState('');

  // Delete Modal State
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Manual Review Add Modal
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [addName, setAddName] = useState('');
  const [addRole, setAddRole] = useState('');
  const [addContent, setAddContent] = useState('');
  const [addRating, setAddRating] = useState(5);
  const [addLang, setAddLang] = useState<'ar' | 'en'>('ar');

  const filtered = reviews.filter((r) => r.status === tab);

  async function handleStatusChange(id: string, nextStatus: 'approved' | 'rejected') {
    const res = await setReviewStatusAction(id, nextStatus);
    if (res.ok) {
      setReviews((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: nextStatus } : r))
      );
      setMessage(nextStatus === 'approved' ? 'تمت الموافقة على التقييم بنجاح' : 'تم رفض التقييم');
    }
  }

  async function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editingReview) return;

    const res = await updateReviewAction(editingReview.id, editName, editRole, editContent);
    if (res.ok) {
      setReviews((prev) =>
        prev.map((r) =>
          r.id === editingReview.id
            ? { ...r, author_name: editName, author_role: editRole, content: editContent }
            : r
        )
      );
      setEditingReview(null);
      setMessage('تم تعديل التقييم بنجاح');
    }
  }

  async function handleConfirmDelete() {
    if (!deletingId) return;
    const res = await deleteReviewAction(deletingId);
    if (res.ok) {
      setReviews((prev) => prev.filter((r) => r.id !== deletingId));
      setDeletingId(null);
      setMessage('تم حذف التقييم نهائياً');
    }
  }

  async function handleCreateManual(e: React.FormEvent) {
    e.preventDefault();
    const res = await createManualReviewAction({
      author_name: addName,
      author_role: addRole,
      content: addContent,
      rating: addRating,
      language: addLang,
      status: 'approved',
    });

    if (res.ok) {
      setAddModalOpen(false);
      setAddName('');
      setAddRole('');
      setAddContent('');
      setMessage('تمت إضافة التقييم اليدوي ونشره بنجاح!');
      window.location.reload();
    }
  }

  return (
    <div className="space-y-6 text-start">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white">إدارة التقييمات (Reviews)</h1>
          <p className="mt-1 text-xs text-[#9AA4C0]">راجع تقييمات العملاء واعتمد نشرها أو أضف تقييمات يدوياً</p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setAddModalOpen(true)}>
          <Plus className="h-4 w-4" />
          <span>إضافة تقييم يدوياً</span>
        </Button>
      </div>

      {message && (
        <div className="rounded-control border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-300">
          {message}
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-[#222B4D] text-xs font-semibold">
        {(['pending', 'approved', 'rejected'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`border-b-2 px-5 py-3 transition-colors ${
              tab === t ? 'border-[#818CF8] text-[#818CF8]' : 'border-transparent text-[#9AA4C0] hover:text-white'
            }`}
          >
            {t === 'pending' && `المعلقة (${reviews.filter((r) => r.status === 'pending').length})`}
            {t === 'approved' && `المعتمدة (${reviews.filter((r) => r.status === 'approved').length})`}
            {t === 'rejected' && `المرفوضة (${reviews.filter((r) => r.status === 'rejected').length})`}
          </button>
        ))}
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-card border border-[#222B4D] bg-[#121933] p-8 text-center text-xs text-[#5B6478]">
            لا توجد تقييمات في هذا القسم حالياً.
          </div>
        ) : (
          filtered.map((r) => (
            <div key={r.id} className="rounded-card border border-[#222B4D] bg-[#121933] p-5 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="font-heading font-semibold text-white">{r.author_name}</span>
                  <span className="text-xs text-[#5B6478]">({r.author_role})</span>
                  <span className="rounded bg-[#0B1020] px-1.5 py-0.5 text-[10px] text-[#818CF8] uppercase">
                    {r.language}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {r.status === 'pending' && (
                    <>
                      <Button variant="primary" size="sm" onClick={() => handleStatusChange(r.id, 'approved')}>
                        <Check className="h-3.5 w-3.5" />
                        <span>قبول ونشر</span>
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => handleStatusChange(r.id, 'rejected')}>
                        <X className="h-3.5 w-3.5" />
                        <span>رفض</span>
                      </Button>
                    </>
                  )}
                  {r.status === 'rejected' && (
                    <Button variant="secondary" size="sm" onClick={() => handleStatusChange(r.id, 'approved')}>
                      <span>إعادة للاعتماد</span>
                    </Button>
                  )}
                  {r.status === 'approved' && (
                    <Button variant="secondary" size="sm" onClick={() => handleStatusChange(r.id, 'rejected')}>
                      <span>إلغاء النشر</span>
                    </Button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setEditingReview(r);
                      setEditName(r.author_name);
                      setEditRole(r.author_role);
                      setEditContent(r.content);
                    }}
                    title="تعديل"
                    className="rounded-control border border-[#222B4D] p-2 text-[#818CF8] hover:bg-[#818CF8]/10"
                  >
                    <Edit className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeletingId(r.id)}
                    title="حذف"
                    className="rounded-control border border-[#222B4D] p-2 text-rose-400 hover:bg-rose-500/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#EEF1FA]">“{r.content}”</p>
            </div>
          ))
        )}
      </div>

      {/* Edit Review Modal */}
      <Modal isOpen={Boolean(editingReview)} onClose={() => setEditingReview(null)} title="تعديل بيانات التقييم">
        <form onSubmit={handleSaveEdit} className="space-y-4 text-start">
          <div>
            <label className="block text-xs font-semibold text-white">اسم العميل</label>
            <input
              type="text"
              required
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="mt-1.5 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white">الشركة أو الصفة</label>
            <input
              type="text"
              value={editRole}
              onChange={(e) => setEditRole(e.target.value)}
              className="mt-1.5 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white">نص التقييم (يمكنك تصحيح الأخطاء)</label>
            <textarea
              rows={4}
              required
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="mt-1.5 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2 text-xs text-white"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" size="sm" type="button" onClick={() => setEditingReview(null)}>
              إلغاء
            </Button>
            <Button variant="primary" size="sm" type="submit">
              حفظ التعديل
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={Boolean(deletingId)} onClose={() => setDeletingId(null)} title="تأكيد حذف التقييم">
        <div className="space-y-4 text-start">
          <div className="flex items-center gap-2 text-xs text-rose-300">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>هل أنت متأكد من حذف هذا التقييم نهائياً من قاعدة البيانات؟</span>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" size="sm" onClick={() => setDeletingId(null)}>
              إلغاء
            </Button>
            <Button variant="primary" size="sm" onClick={handleConfirmDelete} className="bg-rose-600 hover:bg-rose-700">
              حذف نهائي
            </Button>
          </div>
        </div>
      </Modal>

      {/* Add Manual Review Modal */}
      <Modal isOpen={addModalOpen} onClose={() => setAddModalOpen(false)} title="إضافة تقييم عميل يدوياً">
        <form onSubmit={handleCreateManual} className="space-y-4 text-start">
          <div>
            <label className="block text-xs font-semibold text-white">اسم العميل *</label>
            <input
              type="text"
              required
              value={addName}
              onChange={(e) => setAddName(e.target.value)}
              className="mt-1.5 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white">الشركة أو المنصب</label>
            <input
              type="text"
              value={addRole}
              onChange={(e) => setAddRole(e.target.value)}
              placeholder="مؤسس متجر..."
              className="mt-1.5 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2 text-xs text-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-white">التقييم بالنجوم</label>
              <select
                value={addRating}
                onChange={(e) => setAddRating(Number(e.target.value))}
                className="mt-1.5 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2 text-xs text-white"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>{n} نجوم</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-white">اللغة</label>
              <select
                value={addLang}
                onChange={(e) => setAddLang(e.target.value as any)}
                className="mt-1.5 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2 text-xs text-white"
              >
                <option value="ar">العربية (AR)</option>
                <option value="en">الإنجليزية (EN)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-white">نص التقييم *</label>
            <textarea
              rows={3}
              required
              value={addContent}
              onChange={(e) => setAddContent(e.target.value)}
              className="mt-1.5 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2 text-xs text-white"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" size="sm" type="button" onClick={() => setAddModalOpen(false)}>
              إلغاء
            </Button>
            <Button variant="primary" size="sm" type="submit">
              إضافة ونشر
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}