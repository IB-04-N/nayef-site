'use client';

import { useState } from 'react';
import { HelpCircle, Send, EyeOff, Trash2, Mail, AlertTriangle } from 'lucide-react';
import type { QuestionRecord } from '@/lib/supabase-data';
import { answerQuestionAction, hideQuestionAction, deleteQuestionAction } from './actions';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';

export default function QuestionsClientManager({
  initialQuestions,
}: {
  initialQuestions: QuestionRecord[];
}) {
  const [questions, setQuestions] = useState<QuestionRecord[]>(initialQuestions);
  const [tab, setTab] = useState<'pending' | 'answered' | 'hidden'>('pending');
  const [message, setMessage] = useState<string | null>(null);

  // Answer Modal
  const [answeringQ, setAnsweringQ] = useState<QuestionRecord | null>(null);
  const [answerText, setAnswerText] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [sendEmail, setSendEmail] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Delete Modal
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filtered = questions.filter((q) => q.status === tab);

  async function handleAnswerSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!answeringQ) return;
    setIsSubmitting(true);

    const emailToSend = answeringQ.asker_email || null;

    const res = await answerQuestionAction(
      answeringQ.id,
      answerText,
      isPublic,
      sendEmail && Boolean(emailToSend),
      emailToSend,
      answeringQ.question
    );

    setIsSubmitting(false);

    if (res.ok) {
      setQuestions((prev) =>
        prev.map((q) =>
          q.id === answeringQ.id
            ? { ...q, answer: answerText, status: 'answered', is_public: isPublic }
            : q
        )
      );
      setAnsweringQ(null);
      setMessage('تم حفظ الإجابة وإرسال الإيميل للسائل بنجاح!');
    }
  }

  async function handleHide(id: string) {
    const res = await hideQuestionAction(id);
    if (res.ok) {
      setQuestions((prev) =>
        prev.map((q) => (q.id === id ? { ...q, status: 'hidden', is_public: false } : q))
      );
      setMessage('تم إخفاء السؤال من الموقع العام');
    }
  }

  async function handleConfirmDelete() {
    if (!deletingId) return;
    const res = await deleteQuestionAction(deletingId);
    if (res.ok) {
      setQuestions((prev) => prev.filter((q) => q.id !== deletingId));
      setDeletingId(null);
      setMessage('تم حذف السؤال نهائياً');
    }
  }

  return (
    <div className="space-y-6 text-start">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">إدارة الأسئلة الشائعة (Questions)</h1>
        <p className="mt-1 text-xs text-[#9AA4C0]">أجب على استفسارات الزوار وحدد ما يظهر منها في قسم الأسئلة الشائعة</p>
      </div>

      {message && (
        <div className="rounded-control border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-300">
          {message}
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-[#222B4D] text-xs font-semibold">
        {(['pending', 'answered', 'hidden'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`border-b-2 px-5 py-3 transition-colors ${
              tab === t ? 'border-[#818CF8] text-[#818CF8]' : 'border-transparent text-[#9AA4C0] hover:text-white'
            }`}
          >
            {t === 'pending' && `بانتظار الإجابة (${questions.filter((q) => q.status === 'pending').length})`}
            {t === 'answered' && `تمت الإجابة (${questions.filter((q) => q.status === 'answered').length})`}
            {t === 'hidden' && `المخفية (${questions.filter((q) => q.status === 'hidden').length})`}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-card border border-[#222B4D] bg-[#121933] p-8 text-center text-xs text-[#5B6478]">
            لا توجد أسئلة في هذا القسم حالياً.
          </div>
        ) : (
          filtered.map((q) => {
            const hasEmail = Boolean(q.asker_email);
            const emailValue = q.asker_email || '';

            return (
              <div key={q.id} className="rounded-card border border-[#222B4D] bg-[#121933] p-5 shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="font-heading font-semibold text-white">{q.asker_name}</span>
                    {hasEmail ? (
                      <span className="flex items-center gap-1 font-numeric text-xs text-[#9AA4C0]">
                        <Mail className="h-3 w-3 text-[#818CF8]" />
                        <span>{emailValue}</span>
                      </span>
                    ) : null}
                    {q.is_public ? (
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400">
                        ظاهر للعامة في FAQ
                      </span>
                    ) : null}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        setAnsweringQ(q);
                        setAnswerText(q.answer || '');
                        setIsPublic(q.is_public ?? true);
                      }}
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>{q.answer ? 'تعديل الإجابة' : 'كتابة الإجابة'}</span>
                    </Button>

                    {q.status !== 'hidden' ? (
                      <button
                        type="button"
                        onClick={() => handleHide(q.id)}
                        title="إخفاء من الموقع"
                        aria-label="إخفاء من الموقع"
                        className="rounded-control border border-[#222B4D] p-2 text-zinc-400 hover:text-white"
                      >
                        <EyeOff className="h-3.5 w-3.5" />
                      </button>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => setDeletingId(q.id)}
                      title="حذف"
                      aria-label="حذف السؤال"
                      className="rounded-control border border-[#222B4D] p-2 text-rose-400 hover:bg-rose-500/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-3 rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs text-[#EEF1FA]">
                  <p className="font-semibold text-[#818CF8]">السؤال:</p>
                  <p className="mt-1">{q.question}</p>
                </div>

                {q.answer ? (
                  <div className="mt-2.5 rounded-control border border-emerald-500/20 bg-emerald-500/5 p-3 text-xs text-emerald-300">
                    <p className="font-semibold text-emerald-400">إجابتك:</p>
                    <p className="mt-1 text-[#EEF1FA]">{q.answer}</p>
                  </div>
                ) : null}
              </div>
            );
          })
        )}
      </div>

      {/* Answer Modal */}
      <Modal isOpen={Boolean(answeringQ)} onClose={() => setAnsweringQ(null)} title="الإجابة على السؤال">
        <form onSubmit={handleAnswerSubmit} className="space-y-4 text-start">
          <div className="rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs text-[#9AA4C0]">
            <p className="font-bold text-white">سؤال {answeringQ?.asker_name}:</p>
            <p className="mt-1 text-[#EEF1FA]">{answeringQ?.question}</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-white">نص الإجابة *</label>
            <textarea
              rows={4}
              required
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              placeholder="اكتب إجابتك الواضحة هنا..."
              className="mt-1.5 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2.5 text-xs text-white"
            />
          </div>

          <div className="space-y-2 pt-1">
            <label className="flex items-center gap-2 text-xs text-[#EEF1FA]">
              <input
                type="checkbox"
                checked={isPublic}
                onChange={(e) => setIsPublic(e.target.checked)}
                className="h-4 w-4 rounded accent-[#4F46E5]"
              />
              <span>إظهار السؤال والإجابة للعامة في قسم الأسئلة الشائعة (FAQ)</span>
            </label>

            {Boolean(answeringQ?.asker_email) ? (
              <label className="flex items-center gap-2 text-xs text-emerald-400">
                <input
                  type="checkbox"
                  checked={sendEmail}
                  onChange={(e) => setSendEmail(e.target.checked)}
                  className="h-4 w-4 rounded accent-emerald-500"
                />
                <span>إرسال نسخة من الإجابة إلى إيميل السائل ({answeringQ?.asker_email || ''}) عبر Resend</span>
              </label>
            ) : null}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" size="sm" type="button" onClick={() => setAnsweringQ(null)}>
              إلغاء
            </Button>
            <Button variant="primary" size="sm" type="submit" isLoading={isSubmitting}>
              حفظ ونشر الإجابة
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Modal */}
      <Modal isOpen={Boolean(deletingId)} onClose={() => setDeletingId(null)} title="تأكيد حذف السؤال">
        <div className="space-y-4 text-start">
          <div className="flex items-center gap-2 text-xs text-rose-300">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>هل أنت متأكد من حذف هذا السؤال نهائياً؟</span>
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
    </div>
  );
}