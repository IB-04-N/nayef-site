'use client';

import { useState } from 'react';
import { HelpCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';

export default function QuestionSubmitModal({
  isOpen,
  onClose,
  locale,
}: {
  isOpen: boolean;
  onClose: () => void;
  locale: string;
}) {
  const isAr = locale !== 'en';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [question, setQuestion] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          asker_name: name,
          asker_email: email || undefined,
          question,
          honeypot,
        }),
      });

      const json = await res.json();
      setIsSubmitting(false);

      if (res.ok && json.ok) {
        setSuccess(true);
      } else {
        setError(
          json.error === 'RATE_LIMITED'
            ? isAr
              ? 'يرجى الانتظار قليلاً قبل إرسال سؤال آخر.'
              : 'Please wait a moment before asking another question.'
            : isAr
            ? 'تعذر إرسال السؤال، يرجى التأكد من ملء الحقول.'
            : 'Could not send question. Please check the fields.'
        );
      }
    } catch {
      setIsSubmitting(false);
      setError(isAr ? 'حدث خطأ في الاتصال بالخادم.' : 'Server connection error.');
    }
  }

  function handleClose() {
    setSuccess(false);
    setError(null);
    setName('');
    setEmail('');
    setQuestion('');
    onClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isAr ? 'اطرح سؤالك أو استفسارك' : 'Ask a Question'}
    >
      {success ? (
        <div className="space-y-4 py-3 text-start">
          <div className="flex items-start gap-3 rounded-control border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs font-semibold text-emerald-300">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="text-sm">{isAr ? 'وصلنا سؤالك بنجاح!' : 'Question received!'}</p>
              <p className="mt-1 font-normal text-muted">
                {isAr
                  ? 'سأقوم بمراجعة سؤالك والإجابة عليه، وإذا أرفقت بريدك فستصلك الإجابة على بريدك الإلكتروني.'
                  : 'I will review your inquiry and reply directly to your email if provided.'}
              </p>
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <Button variant="primary" size="sm" onClick={handleClose}>
              {isAr ? 'حسناً' : 'Close'}
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-start">
          {error && (
            <div className="flex items-center gap-2 rounded-control border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="hidden"
            aria-hidden="true"
          />

          <div>
            <label className="block text-xs font-semibold text-foreground">
              {isAr ? 'الاسم *' : 'Your Name *'}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={isAr ? 'اسمك الكريم' : 'Your name'}
              className="mt-1.5 w-full rounded-control border border-border bg-background p-2.5 text-xs text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground">
              {isAr ? 'البريد الإلكتروني (اختياري لتصلك الإجابة)' : 'Email (Optional, to receive the answer)'}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="mt-1.5 w-full rounded-control border border-border bg-background p-2.5 text-xs text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground">
              {isAr ? 'السؤال أو الاستفسار *' : 'Question Brief *'}
            </label>
            <textarea
              rows={4}
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={isAr ? 'اكتب ما تود الاستفسار عنه بخصوص تنفيذ وتطوير المشاريع...' : 'Ask about timelines, tech stack, deliverables...'}
              className="mt-1.5 w-full rounded-control border border-border bg-background p-2.5 text-xs text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" size="sm" type="button" onClick={handleClose} disabled={isSubmitting}>
              {isAr ? 'إلغاء' : 'Cancel'}
            </Button>
            <Button variant="primary" size="sm" type="submit" isLoading={isSubmitting}>
              <HelpCircle className="h-4 w-4" />
              <span>{isAr ? 'إرسال السؤال' : 'Submit Question'}</span>
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}