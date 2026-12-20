'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  UploadCloud,
  X,
  Plus,
  Loader2,
  Trash2,
  Image as ImageIcon,
} from 'lucide-react';
import type { ProjectRecord } from '@/lib/supabase-data';
import { generateSlug, type ProjectFormData } from '@/lib/project-schema';
import { saveProjectAction } from './actions';
import Button from '@/components/ui/Button';

export interface ProjectFormProps {
  initialData?: ProjectRecord | null;
}

export default function ProjectForm({ initialData }: ProjectFormProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'ar' | 'en' | 'details' | 'images'>('ar');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Form State
  const [titleAr, setTitleAr] = useState(initialData?.title_ar || '');
  const [titleEn, setTitleEn] = useState(initialData?.title_en || '');
  const [slug, setSlug] = useState(initialData?.slug || '');
  const [type, setType] = useState<'website' | 'app' | 'system'>(initialData?.type || 'website');
  const [sector, setSector] = useState(initialData?.sector || 'healthcare');
  const [summaryAr, setSummaryAr] = useState(initialData?.summary_ar || '');
  const [summaryEn, setSummaryEn] = useState(initialData?.summary_en || '');
  const [challengeAr, setChallengeAr] = useState(initialData?.challenge_ar || '');
  const [challengeEn, setChallengeEn] = useState(initialData?.challenge_en || '');
  const [solutionAr, setSolutionAr] = useState(initialData?.solution_ar || '');
  const [solutionEn, setSolutionEn] = useState(initialData?.solution_en || '');
  const [marketAr, setMarketAr] = useState(initialData?.market_ar || '');
  const [marketEn, setMarketEn] = useState(initialData?.market_en || '');
  const [timelineAr, setTimelineAr] = useState(initialData?.timeline_ar || '');
  const [timelineEn, setTimelineEn] = useState(initialData?.timeline_en || '');
  const [roleAr, setRoleAr] = useState(initialData?.role_ar || '');
  const [roleEn, setRoleEn] = useState(initialData?.role_en || '');
  const [year, setYear] = useState(initialData?.year || '2025');
  const [liveUrl, setLiveUrl] = useState(initialData?.live_url || '');
  const [isPublished, setIsPublished] = useState(initialData?.is_published ?? true);
  const [sortOrder, setSortOrder] = useState<number>(initialData?.sort_order ?? 0);

  // Results as JSON strings
  const [resultsAr, setResultsAr] = useState(JSON.stringify(initialData?.results_ar || [], null, 2));
  const [resultsEn, setResultsEn] = useState(JSON.stringify(initialData?.results_en || [], null, 2));

  // Images
  const [coverUrl, setCoverUrl] = useState<string | null>(initialData?.cover_url || null);
  const [gallery, setGallery] = useState<string[]>(initialData?.gallery || []);

  // Tech Stack Tags
  const [tech, setTech] = useState<string[]>(initialData?.tech || ['Next.js', 'TypeScript', 'Tailwind CSS']);
  const [tagInput, setTagInput] = useState('');

  // Auto-generate slug from English title
  function handleTitleEnChange(val: string) {
    setTitleEn(val);
    if (!initialData) {
      setSlug(generateSlug(val));
    }
  }

  function handleAddTag() {
    const trimmed = tagInput.trim();
    if (trimmed && !tech.includes(trimmed)) {
      setTech([...tech, trimmed]);
      setTagInput('');
    }
  }

  function handleRemoveTag(tagToRemove: string) {
    setTech(tech.filter((t) => t !== tagToRemove));
  }

  // Upload Handlers
  async function handleFileUpload(file: File): Promise<string | null> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('slug', slug || 'project');

    const res = await fetch('/api/admin/upload-image', {
      method: 'POST',
      body: formData,
    });

    const json = await res.json();
    if (!res.ok || !json.ok) {
      setMessage({ text: json.error || 'فشل رفع الصورة', type: 'error' });
      return null;
    }
    return json.url;
  }

  async function handleCoverChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    const url = await handleFileUpload(file);
    setUploadingCover(false);
    if (url) {
      setCoverUrl(url);
      setMessage({ text: 'تم رفع صورة الغلاف بنجاح', type: 'success' });
    }
  }

  async function handleGalleryChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadingGallery(true);

    const newUrls: string[] = [];
    for (const f of files) {
      const url = await handleFileUpload(f);
      if (url) newUrls.push(url);
    }
    setUploadingGallery(false);
    if (newUrls.length > 0) {
      setGallery((prev) => [...prev, ...newUrls]);
      setMessage({ text: `تمت إضافة ${newUrls.length} صور إلى المعرض بنجاح`, type: 'success' });
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setIsSubmitting(true);

    const payload: ProjectFormData = {
      title_ar: titleAr,
      title_en: titleEn,
      slug,
      type,
      sector,
      summary_ar: summaryAr,
      summary_en: summaryEn,
      challenge_ar: challengeAr,
      challenge_en: challengeEn,
      solution_ar: solutionAr,
      solution_en: solutionEn,
      results_ar: resultsAr,
      results_en: resultsEn,
      live_url: liveUrl || null,
      cover_url: coverUrl || null,
      gallery,
      tech,
      market_ar: marketAr || null,
      market_en: marketEn || null,
      timeline_ar: timelineAr || null,
      timeline_en: timelineEn || null,
      role_ar: roleAr || null,
      role_en: roleEn || null,
      year,
      is_published: isPublished,
      sort_order: sortOrder,
    };

    const res = await saveProjectAction(initialData?.id || null, payload);
    setIsSubmitting(false);

    if (res.ok) {
      setMessage({ text: 'تم حفظ المشروع وتحديث الصفحات العامة فوراً!', type: 'success' });
      setTimeout(() => {
        router.push('/admin/projects');
      }, 1200);
    } else {
      setMessage({ text: res.error || 'حدث خطأ في الحفظ', type: 'error' });
    }
  }

  return (
    <div className="space-y-6 text-start">
      {/* Header */}
      <div className="flex items-center justify-between">
        <a
          href="/admin/projects"
          className="inline-flex items-center gap-1.5 text-xs text-[#9AA4C0] hover:text-white"
        >
          <ArrowRight className="h-4 w-4" />
          <span>العودة لقائمة المشاريع</span>
        </a>
      </div>

      <h1 className="font-heading text-2xl font-bold text-white">
        {initialData ? `تعديل مشروع: ${initialData.title_ar}` : 'إضافة مشروع جديد'}
      </h1>

      {message && (
        <div
          className={`rounded-control border p-4 text-xs font-semibold ${
            message.type === 'success'
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-[#222B4D] text-xs font-semibold">
        {[
          { id: 'ar', label: 'المحتوى العربي (Arabic)' },
          { id: 'en', label: 'المحتوى الإنجليزي (English)' },
          { id: 'details', label: 'التفاصيل والتقنيات (Details)' },
          { id: 'images', label: 'الصور والمعرض (Images)' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as any)}
            className={`border-b-2 px-5 py-3 transition-colors ${
              activeTab === tab.id
                ? 'border-[#818CF8] text-[#818CF8]'
                : 'border-transparent text-[#9AA4C0] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* TAB 1: ARABIC */}
        {activeTab === 'ar' && (
          <div className="space-y-5 rounded-card border border-[#222B4D] bg-[#121933] p-6 shadow-card">
            <div>
              <label className="block text-xs font-semibold text-white">عنوان المشروع بالعربية *</label>
              <input
                type="text"
                required
                value={titleAr}
                onChange={(e) => setTitleAr(e.target.value)}
                placeholder="مثال: منصة وتطبيق شفاء لحجوزات العيادات"
                className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs text-white focus:border-[#818CF8] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white">الملخص المختصر بالعربية *</label>
              <textarea
                rows={2}
                required
                value={summaryAr}
                onChange={(e) => setSummaryAr(e.target.value)}
                placeholder="ملخص يظهر في بطاقة المعرض..."
                className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs text-white focus:border-[#818CF8] focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-white">شرح التحدي بالعربية *</label>
                <textarea
                  rows={4}
                  required
                  value={challengeAr}
                  onChange={(e) => setChallengeAr(e.target.value)}
                  placeholder="المشكلة التي كان يواجهها العميل..."
                  className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white">شرح الحل بالعربية *</label>
                <textarea
                  rows={4}
                  required
                  value={solutionAr}
                  onChange={(e) => setSolutionAr(e.target.value)}
                  placeholder="كيف صممنا وطورنا النظام لحل المشكلة..."
                  className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-white">السوق / الدولة (بالعربية)</label>
                <input
                  type="text"
                  value={marketAr}
                  onChange={(e) => setMarketAr(e.target.value)}
                  placeholder="الرياض، السعودية"
                  className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2.5 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white">المدة الزمنية (بالعربية)</label>
                <input
                  type="text"
                  value={timelineAr}
                  onChange={(e) => setTimelineAr(e.target.value)}
                  placeholder="6 أسابيع"
                  className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2.5 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white">دورك في المشروع (بالعربية)</label>
                <input
                  type="text"
                  value={roleAr}
                  onChange={(e) => setRoleAr(e.target.value)}
                  placeholder="تصميم UI/UX وتطوير Full-Stack"
                  className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2.5 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ENGLISH */}
        {activeTab === 'en' && (
          <div className="space-y-5 rounded-card border border-[#222B4D] bg-[#121933] p-6 shadow-card">
            <div>
              <label className="block text-xs font-semibold text-white">English Title *</label>
              <input
                type="text"
                required
                value={titleEn}
                onChange={(e) => handleTitleEnChange(e.target.value)}
                placeholder="e.g. Shifa Medical Booking App & Portal"
                className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs text-white focus:border-[#818CF8] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white">English Summary *</label>
              <textarea
                rows={2}
                required
                value={summaryEn}
                onChange={(e) => setSummaryEn(e.target.value)}
                placeholder="Card brief for English visitors..."
                className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs text-white focus:border-[#818CF8] focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-white">The Challenge (English) *</label>
                <textarea
                  rows={4}
                  required
                  value={challengeEn}
                  onChange={(e) => setChallengeEn(e.target.value)}
                  className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white">The Solution (English) *</label>
                <textarea
                  rows={4}
                  required
                  value={solutionEn}
                  onChange={(e) => setSolutionEn(e.target.value)}
                  className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-white">Market (English)</label>
                <input
                  type="text"
                  value={marketEn}
                  onChange={(e) => setMarketEn(e.target.value)}
                  placeholder="Riyadh, Saudi Arabia"
                  className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2.5 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white">Timeline (English)</label>
                <input
                  type="text"
                  value={timelineEn}
                  onChange={(e) => setTimelineEn(e.target.value)}
                  placeholder="6 weeks"
                  className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2.5 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white">Role (English)</label>
                <input
                  type="text"
                  value={roleEn}
                  onChange={(e) => setRoleEn(e.target.value)}
                  placeholder="UI/UX Design & Full-Stack Build"
                  className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2.5 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DETAILS */}
        {activeTab === 'details' && (
          <div className="space-y-5 rounded-card border border-[#222B4D] bg-[#121933] p-6 shadow-card">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-white">الرابط الدائم (Slug) *</label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(generateSlug(e.target.value))}
                  placeholder="shifa-medical-booking"
                  className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2.5 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white">نوع المشروع *</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2.5 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                >
                  <option value="website">موقع إلكتروني (Website)</option>
                  <option value="app">تطبيق جوال / ويب (App)</option>
                  <option value="system">نظام برمجي (Software System)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-white">القطاع *</label>
                <input
                  type="text"
                  required
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  placeholder="healthcare, logistics, fintech..."
                  className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2.5 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                />
              </div>
            </div>

            {/* Tech Stack Tag Input */}
            <div>
              <label className="block text-xs font-semibold text-white">
                التقنيات المستخدمة (Tech Stack)
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                  placeholder="اكتب اسم التقنية واضغط إضافة (مثل: Next.js)..."
                  className="flex-1 rounded-control border border-[#222B4D] bg-[#0B1020] p-2.5 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                />
                <Button type="button" variant="secondary" size="sm" onClick={handleAddTag}>
                  <Plus className="h-4 w-4" />
                  <span>إضافة</span>
                </Button>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {tech.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 rounded-badge border border-[#818CF8]/30 bg-[#818CF8]/10 px-3 py-1 text-xs text-[#818CF8]"
                  >
                    <span>{t}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(t)}
                      aria-label={`حذف تقنية ${t}`}
                      className="hover:text-white"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-4">
              <div>
                <label className="block text-xs font-semibold text-white">سنة المشروع</label>
                <input
                  type="text"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2.5 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white">رقم الترتيب</label>
                <input
                  type="number"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(Number(e.target.value))}
                  className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2.5 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-white">رابط المعاينة الحي (Live URL)</label>
                <input
                  type="url"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  placeholder="https://client-domain.com"
                  className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-2.5 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                />
              </div>
            </div>

            {/* Published Toggle */}
            <div className="flex items-center gap-3 pt-2">
              <input
                id="is-published"
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="h-4 w-4 rounded accent-[#4F46E5]"
              />
              <label htmlFor="is-published" className="cursor-pointer text-xs font-semibold text-white">
                نشر المشروع في المعرض العام فوراً (Published)
              </label>
            </div>
          </div>
        )}

        {/* TAB 4: IMAGES */}
        {activeTab === 'images' && (
          <div className="space-y-6 rounded-card border border-[#222B4D] bg-[#121933] p-6 shadow-card">
            {/* Cover Image */}
            <div>
              <label className="block text-xs font-semibold text-white">
                صورة الغلاف الرئيسية (Cover Image - حتى 5MB تحوّل تلقائياً إلى 1600px WebP)
              </label>

              <div className="mt-3 flex flex-wrap items-center gap-4">
                {coverUrl ? (
                  <div className="relative aspect-[16/9] w-64 overflow-hidden rounded-control border border-[#222B4D]">
                    <img src={coverUrl} alt="Cover" className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setCoverUrl(null)}
                      title="حذف صورة الغلاف"
                      aria-label="حذف صورة الغلاف"
                      className="absolute end-2 top-2 rounded-control bg-rose-600 p-1 text-white hover:bg-rose-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <label className="flex h-36 w-64 cursor-pointer flex-col items-center justify-center rounded-control border-2 border-dashed border-[#222B4D] bg-[#0B1020] text-center hover:border-[#818CF8]">
                    {uploadingCover ? (
                      <Loader2 className="h-6 w-6 animate-spin text-[#818CF8]" />
                    ) : (
                      <>
                        <UploadCloud className="h-6 w-6 text-[#818CF8]" />
                        <span className="mt-2 text-[11px] text-[#9AA4C0]">اضغط لرفع صورة الغلاف</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleCoverChange}
                      disabled={uploadingCover}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>

            {/* Gallery Images */}
            <div className="border-t border-[#222B4D] pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-xs font-semibold text-white">معرض الشاشات (Gallery)</label>
                  <p className="mt-0.5 text-[11px] text-[#9AA4C0]">
                    ارفع صور إضافية للشاشات ولوحات التحكم التابعة للمشروع
                  </p>
                </div>

                <label className="motion-interactive inline-flex cursor-pointer items-center gap-2 rounded-control border border-[#222B4D] bg-[#0B1020] px-3.5 py-2 text-xs font-semibold text-white hover:border-[#818CF8]">
                  {uploadingGallery ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#818CF8]" />
                  ) : (
                    <Plus className="h-3.5 w-3.5 text-[#818CF8]" />
                  )}
                  <span>إضافة صور للمعرض</span>
                  <input
                    type="file"
                    multiple
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleGalleryChange}
                    disabled={uploadingGallery}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {gallery.map((url, idx) => (
                  <div
                    key={url}
                    className="relative aspect-[16/9] overflow-hidden rounded-control border border-[#222B4D] bg-[#0B1020]"
                  >
                    <img src={url} alt={`Gallery ${idx}`} className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setGallery(gallery.filter((_, i) => i !== idx))}
                      title="حذف من المعرض"
                      aria-label={`حذف صورة المعرض ${idx + 1}`}
                      className="absolute end-1.5 top-1.5 rounded-control bg-rose-600/90 p-1 text-white hover:bg-rose-700"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Submit Actions */}
        <div className="flex items-center justify-end gap-3 border-t border-[#222B4D] pt-5">
          <Button
            type="button"
            variant="secondary"
            onClick={() => router.push('/admin/projects')}
            disabled={isSubmitting}
          >
            إلغاء
          </Button>
          <Button type="submit" variant="primary" isLoading={isSubmitting}>
            <span>{initialData ? 'حفظ التعديلات' : 'إضافة المشروع ونشره'}</span>
          </Button>
        </div>
      </form>
    </div>
  );
}