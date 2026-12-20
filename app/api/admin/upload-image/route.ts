import { NextResponse } from 'next/server';
import sharp from 'sharp';
import { createServerSupabaseClient, getAuthenticatedAdmin } from '@/lib/supabase-server';

const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export async function POST(request: Request) {
  try {
    const admin = await getAuthenticatedAdmin();
    if (!admin) {
      return NextResponse.json({ ok: false, error: 'غير مصرح لك بالوصول' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const projectSlug = (formData.get('slug') as string) || 'project';

    if (!file) {
      return NextResponse.json({ ok: false, error: 'لم يتم إرسال أي ملف' }, { status: 400 });
    }

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return NextResponse.json(
        { ok: false, error: 'الملف غير مدعوم. الأنواع المقبولة هي: JPG, PNG, WEBP فقط' },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { ok: false, error: 'حجم الصورة كبير جداً. الحد الأقصى المسموح به هو 5 ميجابايت' },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const inputBuffer = Buffer.from(arrayBuffer);

    // التحجيم والضغط بـ sharp لأقصى عرض 1600px بصيغة webp خفيفة
    const processedBuffer = await sharp(inputBuffer)
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toBuffer();

    const fileName = `${projectSlug}-${Date.now()}-${Math.random().toString(36).substring(2, 8)}.webp`;
    const filePath = `projects/${fileName}`;

    const supabase = await createServerSupabaseClient();
    const { error: uploadError } = await supabase.storage
      .from('project-images')
      .upload(filePath, processedBuffer, {
        contentType: 'image/webp',
        upsert: true,
      });

    if (uploadError) {
      return NextResponse.json(
        { ok: false, error: `فشل رفع الصورة: ${uploadError.message}` },
        { status: 500 }
      );
    }

    const { data: urlData } = supabase.storage.from('project-images').getPublicUrl(filePath);

    return NextResponse.json({ ok: true, url: urlData.publicUrl, path: filePath });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'حدث خطأ غير متوقع';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}