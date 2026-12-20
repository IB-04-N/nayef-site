'use client';

import { useState } from 'react';
import { Star, CheckCircle2, AlertCircle } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';

export default function ReviewSubmitModal({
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
  const [role, setRole] = useState('');
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(5);
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author_name: name,
          author_role: role || undefined,
          content,
          rating,
          language: locale === 'en' ? 'en' : 'ar',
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
              ? 'يرجى الانتظار قليلاً قبل إرسال تقييم آخر.'
              : 'Please wait a moment before submitting another review.'
            : isAr
            ? 'تعذر إرسال التقييم حالياً، يرجى التأكد من ملء الحقول.'
            : 'Could not submit your review. Please verify the fields.'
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
    setRole('');
    setContent('');
    setRating(5);
    onClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isAr ? 'شاركنا رأيك وتجربتك' : 'Leave a Client Review'}
    >
      {success ? (
        <div className="space-y-4 py-3 text-start">
          <div className="flex items-start gap-3 rounded-control border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs font-semibold text-emerald-300">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="text-sm">{isAr ? 'شكراً جزيلاً لمشاركتك رأيك!' : 'Thank you for your review!'}</p>
              <p className="mt-1 font-normal text-muted">
                {isAr
                  ? 'تم استلام تقييمك بنجاح، وسيظهر في الموقع فور اعتماده من الإدارة.'
                  : 'Your feedback has been received and will appear after moderation.'}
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

          {/* Honeypot field (hidden from humans) */}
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
              {isAr ? 'الاسم الكامل *' : 'Full Name *'}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={isAr ? 'مثال: عبد الله السالم' : 'e.g. Abdullah Al-Salem'}
              className="mt-1.5 w-full rounded-control border border-border bg-background p-2.5 text-xs text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground">
              {isAr ? 'الصفة / الشركة (اختياري)' : 'Role / Company (Optional)'}
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder={isAr ? 'مثال: مؤسس متجر إلكتروني — الرياض' : 'e.g. Founder — Riyadh'}
              className="mt-1.5 w-full rounded-control border border-border bg-background p-2.5 text-xs text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground">
              {isAr ? 'التقييم' : 'Rating'}
            </label>
            <div className="mt-2 flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`${star} ${isAr ? 'نجوم' : 'stars'}`}
                  className="rounded p-1 text-warning transition-transform hover:scale-110"
                >
                  <Star
                    className={`h-5 w-5 ${star <= rating ? 'fill-current' : 'text-muted/40'}`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground">
              {isAr ? 'نص التقييم والتجربة *' : 'Your Review *'}
            </label>
            <textarea
              rows={4}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={isAr ? 'شاركنا انطباعك عن سرعة العمل، جودة الكود والتصميم...' : 'Share your feedback on quality, communication, delivery...'}
              className="mt-1.5 w-full rounded-control border border-border bg-background p-2.5 text-xs text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" size="sm" type="button" onClick={handleClose} disabled={isSubmitting}>
              {isAr ? 'إلغاء' : 'Cancel'}
            </Button>
            <Button variant="primary" size="sm" type="submit" isLoading={isSubmitting}>
              {isAr ? 'إرسال التقييم' : 'Submit Review'}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}