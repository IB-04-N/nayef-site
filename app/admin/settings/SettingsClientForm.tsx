'use client';

import { useState } from 'react';
import {
  Sliders,
  Save,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Mail,
  Phone,
  Sparkles,
} from 'lucide-react';
import type { SiteSettingsRecord, SocialLinkRecord, SocialPlatform } from '@/lib/supabase-data';
import { ALL_SOCIAL_PLATFORMS, PLATFORM_DOMAINS } from '@/lib/settings-schema';
import {
  updateSiteSettingsAction,
  addSocialLinkAction,
  updateSocialLinkUrlAction,
  toggleSocialLinkVisibilityAction,
  moveSocialLinkOrderAction,
  deleteSocialLinkAction,
} from './actions';
import SocialIcon from '@/components/layout/SocialIcon';
import Button from '@/components/ui/Button';

export interface SettingsClientFormProps {
  initialSettings: SiteSettingsRecord;
  initialSocialLinks: SocialLinkRecord[];
}

export default function SettingsClientForm({
  initialSettings,
  initialSocialLinks,
}: SettingsClientFormProps) {
  const [nameAr, setNameAr] = useState(initialSettings.name_ar);
  const [nameEn, setNameEn] = useState(initialSettings.name_en);
  const [email, setEmail] = useState(initialSettings.email);
  const [phone, setPhone] = useState(initialSettings.phone || '');
  const [whatsapp, setWhatsapp] = useState(initialSettings.whatsapp || '');
  const [savingSettings, setSavingSettings] = useState(false);

  const [socialLinks, setSocialLinks] = useState<SocialLinkRecord[]>(initialSocialLinks);
  const [newPlatform, setNewPlatform] = useState<SocialPlatform>('github');
  const [newUrl, setNewUrl] = useState('');
  const [addingLink, setAddingLink] = useState(false);

  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setSavingSettings(true);

    const res = await updateSiteSettingsAction({
      name_ar: nameAr,
      name_en: nameEn,
      email,
      phone: phone || null,
      whatsapp: whatsapp || null,
    });

    setSavingSettings(false);

    if (res.ok) {
      setMessage({ text: 'تم حفظ بيانات التواصل وتحديث صفحات الموقع العام فوراً!', type: 'success' });
    } else {
      setMessage({ text: res.error || 'حدث خطأ في حفظ الإعدادات', type: 'error' });
    }
  }

  async function handleAddSocialLink(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setAddingLink(true);

    const res = await addSocialLinkAction({
      platform: newPlatform,
      url: newUrl,
    });

    setAddingLink(false);

    if (res.ok) {
      setSocialLinks((prev) => [
        ...prev,
        {
          id: `temp-${Date.now()}`,
          platform: newPlatform,
          url: newUrl,
          sort_order: prev.length + 1,
          is_visible: true,
        },
      ]);
      setNewUrl('');
      setMessage({ text: `تمت إضافة حساب ${PLATFORM_DOMAINS[newPlatform].name} بنجاح!`, type: 'success' });
    } else {
      setMessage({ text: res.error || 'فشلت إضافة الحساب', type: 'error' });
    }
  }

  async function handleToggleVisibility(link: SocialLinkRecord) {
    const nextState = !link.is_visible;
    const res = await toggleSocialLinkVisibilityAction(link.id, nextState);
    if (res.ok) {
      setSocialLinks((prev) =>
        prev.map((item) => (item.id === link.id ? { ...item, is_visible: nextState } : item))
      );
    } else {
      setMessage({ text: res.error || 'فشل تعديل حالة الظهور', type: 'error' });
    }
  }

  async function handleMoveOrder(link: SocialLinkRecord, direction: 'up' | 'down') {
    const newOrder = direction === 'up' ? link.sort_order - 1 : link.sort_order + 1;
    const res = await moveSocialLinkOrderAction(link.id, newOrder);
    if (res.ok) {
      setSocialLinks((prev) =>
        prev
          .map((item) => (item.id === link.id ? { ...item, sort_order: newOrder } : item))
          .sort((a, b) => a.sort_order - b.sort_order)
      );
    }
  }

  async function handleUpdateUrl(link: SocialLinkRecord, url: string) {
    const res = await updateSocialLinkUrlAction(link.id, link.platform, url);
    if (res.ok) {
      setSocialLinks((prev) =>
        prev.map((item) => (item.id === link.id ? { ...item, url } : item))
      );
      setMessage({ text: 'تم تحديث الرابط بنجاح', type: 'success' });
    } else {
      setMessage({ text: res.error || 'رابط غير صالح', type: 'error' });
    }
  }

  async function handleDeleteLink(id: string) {
    const res = await deleteSocialLinkAction(id);
    if (res.ok) {
      setSocialLinks((prev) => prev.filter((item) => item.id !== id));
      setMessage({ text: 'تم حذف الحساب بنجاح', type: 'success' });
    } else {
      setMessage({ text: res.error || 'فشل حذف الحساب', type: 'error' });
    }
  }

  const visibleLinks = socialLinks.filter((l) => l.is_visible);
  const cleanWhatsapp = whatsapp.replace(/\D/g, '');

  return (
    <div className="space-y-8 text-start">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-[#222B4D] bg-[#121933] text-[#818CF8]">
            <Sliders className="h-5 w-5" />
          </span>
          <h1 className="font-heading text-2xl font-bold text-white">
            إعدادات التواصل والحسابات الاجتماعية
          </h1>
        </div>
        <p className="mt-1 text-xs text-[#9AA4C0]">
          أي تعديل تحفظه هنا ينعكس فوراً على الهيدر، الفوتر، صفحة التواصل، وزر الواتساب ومحركات البحث
        </p>
      </div>

      {/* Alert Banner */}
      {message && (
        <div
          className={`flex items-start gap-2.5 rounded-control border p-4 text-xs font-semibold ${
            message.type === 'success'
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* SECTION 1: Site Contact Info Form */}
      <div className="rounded-card border border-[#222B4D] bg-[#121933] p-6 shadow-card sm:p-8">
        <h2 className="font-heading text-lg font-bold text-white">
          1. بيانات الهوية والتواصل الأساسية
        </h2>
        <p className="mt-1 text-xs text-[#9AA4C0]">
          الاسم الذي يظهر بجانب الشعار وأرقام التواصل الرسمية
        </p>

        <form onSubmit={handleSaveSettings} className="mt-6 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-white">
                الاسم بالعربية (Name AR) *
              </label>
              <input
                type="text"
                required
                value={nameAr}
                onChange={(e) => setNameAr(e.target.value)}
                placeholder="نايف"
                className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs text-white focus:border-[#818CF8] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white">
                الاسم بالإنجليزية (Name EN) *
              </label>
              <input
                type="text"
                required
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                placeholder="Nayef"
                className="mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs text-white focus:border-[#818CF8] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-white">
                البريد الإلكتروني الرسمي *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hello@example.com"
                className="font-numeric mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs text-white focus:border-[#818CF8] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white">
                رقم الهاتف (بصيغة دولية مع +)
              </label>
              <input
                type="text"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+966501234567"
                className="font-numeric mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs text-white focus:border-[#818CF8] focus:outline-none"
              />
              <span className="mt-1 block text-[10px] text-[#5B6478]">
                سيظهر دائماً بـ dir="ltr" لضمان ثبات علامة +
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white">
                رقم الواتساب (أرقام فقط بدون + أو مسافات)
              </label>
              <input
                type="text"
                dir="ltr"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="966501234567"
                className="font-numeric mt-2 w-full rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs text-white focus:border-[#818CF8] focus:outline-none"
              />
              <span className="mt-1 block text-[10px] text-[#5B6478]">
                يُستخدم مباشرة في رابط https://wa.me/number
              </span>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button type="submit" variant="primary" size="md" isLoading={savingSettings}>
              <Save className="h-4 w-4" />
              <span>حفظ بيانات التواصل</span>
            </Button>
          </div>
        </form>
      </div>

      {/* SECTION 2: Social Links Manager */}
      <div className="rounded-card border border-[#222B4D] bg-[#121933] p-6 shadow-card sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-lg font-bold text-white">
              2. مدير الحسابات الاجتماعية
            </h2>
            <p className="mt-1 text-xs text-[#9AA4C0]">
              اختر المنصة من القائمة وضع رابط حسابك ليظهر بأيقونته الرسمية
            </p>
          </div>
        </div>

        {/* Add New Link Form */}
        <form onSubmit={handleAddSocialLink} className="mt-6 rounded-control border border-[#222B4D] bg-[#0B1020] p-4">
          <div className="grid gap-3 sm:grid-cols-12">
            <div className="sm:col-span-4">
              <label className="block text-[11px] font-semibold text-[#9AA4C0]">اختر المنصة</label>
              <select
                value={newPlatform}
                onChange={(e) => setNewPlatform(e.target.value as SocialPlatform)}
                aria-label="اختر المنصة الاجتماعية"
                className="mt-1.5 w-full rounded-control border border-[#222B4D] bg-[#121933] px-3 py-2 text-xs text-white focus:border-[#818CF8] focus:outline-none"
              >
                {ALL_SOCIAL_PLATFORMS.map((p) => (
                  <option key={p} value={p}>
                    {PLATFORM_DOMAINS[p].name}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-6">
              <label className="block text-[11px] font-semibold text-[#9AA4C0]">
                رابط حسابك على {PLATFORM_DOMAINS[newPlatform].name}
              </label>
              <input
                type="url"
                required
                dir="ltr"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder={PLATFORM_DOMAINS[newPlatform].example}
                className="font-numeric mt-1.5 w-full rounded-control border border-[#222B4D] bg-[#121933] px-3 py-2 text-xs text-white focus:border-[#818CF8] focus:outline-none"
              />
            </div>

            <div className="flex items-end sm:col-span-2">
              <Button type="submit" variant="primary" size="sm" fullWidth isLoading={addingLink}>
                <Plus className="h-4 w-4" />
                <span>إضافة</span>
              </Button>
            </div>
          </div>
        </form>

        {/* Links List */}
        <div className="mt-6 space-y-3">
          {socialLinks.length === 0 ? (
            <p className="py-6 text-center text-xs text-[#5B6478]">
              لا توجد حسابات اجتماعية مضافة بعد. أضف حسابك الأول من النموذج أعلاه.
            </p>
          ) : (
            socialLinks.map((link) => (
              <div
                key={link.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-control border border-[#222B4D] bg-[#0B1020] p-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control border border-[#222B4D] bg-[#121933] text-[#818CF8]">
                    <SocialIcon platform={link.platform} />
                  </span>
                  <div>
                    <span className="font-heading font-semibold text-white">
                      {PLATFORM_DOMAINS[link.platform]?.name || link.platform}
                    </span>
                    <span className="ms-2 font-numeric text-[10px] text-[#5B6478]">
                      الترتيب: {link.sort_order}
                    </span>
                  </div>
                </div>

                {/* Editable URL Input */}
                <div className="min-w-[260px] flex-1">
                  <input
                    type="url"
                    dir="ltr"
                    defaultValue={link.url}
                    onBlur={(e) => {
                      if (e.target.value !== link.url) {
                        handleUpdateUrl(link, e.target.value);
                      }
                    }}
                    className="font-numeric w-full rounded border border-[#222B4D] bg-[#121933] px-3 py-1.5 text-xs text-white focus:border-[#818CF8] focus:outline-none"
                  />
                </div>

                {/* Controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleMoveOrder(link, 'up')}
                    title="تقديم للأعلى"
                    aria-label={`تقديم للأعلى`}
                    className="rounded p-1.5 text-[#9AA4C0] hover:bg-[#121933] hover:text-white"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMoveOrder(link, 'down')}
                    title="تأخير للأسفل"
                    aria-label={`تأخير للأسفل`}
                    className="rounded p-1.5 text-[#9AA4C0] hover:bg-[#121933] hover:text-white"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleVisibility(link)}
                    title={link.is_visible ? 'إخفاء من الموقع' : 'إظهار في الموقع'}
                    aria-label={link.is_visible ? `إخفاء` : `إظهار`}
                    className={`rounded p-1.5 ${
                      link.is_visible
                        ? 'text-emerald-400 hover:bg-emerald-500/10'
                        : 'text-zinc-500 hover:bg-zinc-500/10'
                    }`}
                  >
                    {link.is_visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteLink(link.id)}
                    title="حذف الحساب"
                    aria-label={`حذف الحساب`}
                    className="rounded p-1.5 text-rose-400 hover:bg-rose-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* SECTION 3: Live Preview */}
      <div className="rounded-card border border-[#222B4D] bg-[#121933] p-6 shadow-card sm:p-8">
        <div className="flex items-center gap-2 text-[#2DD4BF]">
          <Sparkles className="h-4 w-4" />
          <h2 className="font-heading text-sm font-bold">
            3. معاينة حية فورية (Live Preview)
          </h2>
        </div>
        <p className="mt-1 text-xs text-[#9AA4C0]">
          هكذا ستظهر بياناتك وأيقونات حساباتك وزر الواتساب في موقعك العام بعد الحفظ:
        </p>

        <div className="mt-5 space-y-6 rounded-control border border-[#222B4D] bg-[#0B1020] p-6">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="font-heading text-sm font-bold text-white">{nameAr}</span>
            <span className="text-zinc-600">|</span>
            <span className="inline-flex items-center gap-1.5 text-[#9AA4C0]">
              <Mail className="h-3.5 w-3.5 text-[#818CF8]" />
              <span className="font-numeric">{email}</span>
            </span>
            {phone && (
              <span className="inline-flex items-center gap-1.5 text-[#9AA4C0]">
                <Phone className="h-3.5 w-3.5 text-[#818CF8]" />
                <span className="font-numeric" dir="ltr">{phone}</span>
              </span>
            )}
          </div>

          <div className="border-t border-[#222B4D] pt-4">
            <span className="block text-[11px] text-[#5B6478]">أيقونات الفوتر النشطة:</span>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {visibleLinks.length === 0 ? (
                <span className="text-xs text-[#5B6478]">لا توجد أيقونات ظاهرة حالياً.</span>
              ) : (
                visibleLinks.map((l) => (
                  <span
                    key={l.id}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-control border border-[#222B4D] bg-[#121933] text-[#818CF8]"
                    title={l.platform}
                  >
                    <SocialIcon platform={l.platform} />
                  </span>
                ))
              )}
            </div>
          </div>

          <div className="border-t border-[#222B4D] pt-4">
            <span className="block text-[11px] text-[#5B6478]">زر الواتساب العائم:</span>
            <div className="mt-2.5 flex items-center gap-3">
              {cleanWhatsapp ? (
                <>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0D9488] text-white shadow-soft">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span className="font-numeric text-xs text-[#2DD4BF]">
                    https://wa.me/{cleanWhatsapp}
                  </span>
                </>
              ) : (
                <span className="text-xs text-rose-300">
                  لم يتم تحديد رقم واتساب (الزر سيكون مخفياً حتى تكتب الرقم).
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}