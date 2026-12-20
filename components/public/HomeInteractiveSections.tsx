'use client';

import { useState } from 'react';
import { Star, HelpCircle, ChevronDown } from 'lucide-react';
import type { TestimonialRecord, QuestionRecord } from '@/lib/supabase-data';
import ReviewSubmitModal from './ReviewSubmitModal';
import QuestionSubmitModal from './QuestionSubmitModal';
import { Badge, Card, Container, Section } from '@/components/ui';
import Reveal from '@/components/motion/Reveal';

export default function HomeInteractiveSections({
  locale,
  testimonials,
  questions,
  testimonialsTitle,
  testimonialsSubtitle,
  testimonialsEyebrow,
  faqTitle,
  faqSubtitle,
}: {
  locale: string;
  testimonials: TestimonialRecord[];
  questions: QuestionRecord[];
  testimonialsTitle: string;
  testimonialsSubtitle: string;
  testimonialsEyebrow: string;
  faqTitle: string;
  faqSubtitle: string;
}) {
  const isAr = locale !== 'en';
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [questionModalOpen, setQuestionModalOpen] = useState(false);

  return (
    <>
      {/* Testimonials Section */}
      <Section spacing="md" aria-labelledby="testimonials-heading">
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl text-start">
                <Badge variant="primary">{testimonialsEyebrow}</Badge>
                <h2 id="testimonials-heading" className="type-h2 mt-4 text-foreground">
                  {testimonialsTitle}
                </h2>
                <p className="mt-3 text-muted">{testimonialsSubtitle}</p>
              </div>

              <button
                type="button"
                onClick={() => setReviewModalOpen(true)}
                className="motion-interactive inline-flex items-center gap-2 rounded-control border border-border bg-surface px-4 py-2.5 text-xs font-semibold text-foreground shadow-soft hover:border-primary hover:text-primary"
              >
                <Star className="h-4 w-4 text-warning" />
                <span>{isAr ? 'شاركنا تقييمك' : 'Leave a review'}</span>
              </button>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.05}>
                <Card padding="lg" className="flex h-full flex-col text-start">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-0.5 text-warning">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </div>

                  <blockquote className="mt-4 flex-1 text-sm text-foreground">
                    “{item.content}”
                  </blockquote>

                  <div className="mt-6 border-t border-border pt-4">
                    <p className="font-heading text-sm font-semibold text-foreground">
                      {item.author_name}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{item.author_role}</p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Public FAQ Section (Accordion of Answered Questions) */}
      <Section variant="surface" spacing="md" aria-labelledby="faq-heading">
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl text-start">
                <Badge variant="accent">{isAr ? 'الأسئلة الشائعة' : 'FAQ'}</Badge>
                <h2 id="faq-heading" className="type-h2 mt-4 text-foreground">
                  {faqTitle}
                </h2>
                <p className="mt-3 text-muted">{faqSubtitle}</p>
              </div>

              <button
                type="button"
                onClick={() => setQuestionModalOpen(true)}
                className="motion-interactive inline-flex items-center gap-2 rounded-control border border-border bg-surface px-4 py-2.5 text-xs font-semibold text-foreground shadow-soft hover:border-accent hover:text-accent"
              >
                <HelpCircle className="h-4 w-4 text-accent" />
                <span>{isAr ? 'اطرح سؤالاً' : 'Ask a question'}</span>
              </button>
            </div>
          </Reveal>

          <div className="mt-8 space-y-4">
            {questions.map((q) => (
              <details
                key={q.id}
                className="group rounded-card border border-border bg-surface p-5 text-start shadow-soft open:border-accent/40 sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                  <span>{q.question}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="mt-3 border-t border-border pt-3 text-sm text-muted">
                  {q.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      {/* Modals */}
      <ReviewSubmitModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        locale={locale}
      />
      <QuestionSubmitModal
        isOpen={questionModalOpen}
        onClose={() => setQuestionModalOpen(false)}
        locale={locale}
      />
    </>
  );
}