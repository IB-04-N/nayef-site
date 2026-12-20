import { redirect } from 'next/navigation';

export default function RedirectToReviews() {
  redirect('/admin/reviews');
}