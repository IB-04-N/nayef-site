import { redirect } from 'next/navigation';
import { createServerSupabaseClient, getAuthenticatedAdmin } from '@/lib/supabase-server';
import type { TestimonialRecord } from '@/lib/supabase-data';
import ReviewsClientManager from './ReviewsClientManager';

export const dynamic = 'force-dynamic';

export default async function AdminReviewsPage() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) redirect('/admin/login');

  const supabase = await createServerSupabaseClient();
  const { data: testimonials } = await supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false });

  return <ReviewsClientManager initialReviews={(testimonials as TestimonialRecord[]) || []} />;
}