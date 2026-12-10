import { Mail, MessageCircle } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
import { SITE_LINKS } from '@/content/site';
import Container from '@/components/ui/Container';
import BrandLogo from '@/components/layout/BrandLogo';

const FOOTER_LINKS = [
  { href: '/', key: 'home' },
  { href: '/services', key: 'services' },
  { href: '/portfolio', key: 'portfolio' },
  { href: '/estimate', key: 'estimator' },
  { href: '/blog', key: 'blog' },
  { href: '/about', key: 'about' },
  { href: '/contact', key: 'contact' },
] as const;

export default async function Footer() {
  const tBrand = await getTranslations('brand');
  const tNav = await getTranslations('nav');
  const tFooter = await getTranslations('footer');

  const rawWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '';
  const cleanWhatsapp = rawWhatsapp.replace(/\D/g, '');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface text-foreground">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Column 1: Brand & Regions */}
          <div className="text-start">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-control py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <BrandLogo />
              <span className="font-heading text-base font-bold text-foreground">
                {tBrand('name')}
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm text-muted">
              {tBrand('tagline')}
            </p>
            <p className="mt-3 text-xs font-medium text-accent">
              {tBrand('regions')}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="text-start">
            <h2 className="font-heading text-sm font-semibold text-foreground">
              {tFooter('navigationTitle')}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-2.5">
              {FOOTER_LINKS.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="motion-interactive inline-block rounded-control py-1 text-sm text-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Social */}
          <div className="text-start">
            <h2 className="font-heading text-sm font-semibold text-foreground">
              {tFooter('contactTitle')}
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {SITE_LINKS.email && (
                <li>
                  <a
                    href={`mailto:${SITE_LINKS.email}`}
                    className="motion-interactive inline-flex items-center gap-2 rounded-control py-1 text-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <Mail className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span className="font-numeric">{SITE_LINKS.email}</span>
                  </a>
                </li>
              )}

              {cleanWhatsapp && (
                <li>
                  <a
                    href={`https://wa.me/${cleanWhatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="motion-interactive inline-flex items-center gap-2 rounded-control py-1 text-muted hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>{tFooter('whatsappLabel')}</span>
                  </a>
                </li>
              )}
            </ul>

            {/* Social Icons */}
            <div className="mt-5 flex items-center gap-2.5">
              {SITE_LINKS.github && (
                <a
                  href={SITE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={tFooter('socialGithub')}
                  className="motion-interactive inline-flex h-9 w-9 items-center justify-center rounded-control border border-border bg-background text-muted hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </a>
              )}

              {SITE_LINKS.linkedin && (
                <a
                  href={SITE_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={tFooter('socialLinkedin')}
                  className="motion-interactive inline-flex h-9 w-9 items-center justify-center rounded-control border border-border bg-background text-muted hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              )}

              {SITE_LINKS.x && (
                <a
                  href={SITE_LINKS.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={tFooter('socialX')}
                  className="motion-interactive inline-flex h-9 w-9 items-center justify-center rounded-control border border-border bg-background text-muted hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright + Privacy + Terms + Design System */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted">
          <p>
            © <span className="font-numeric">{currentYear}</span> {tBrand('name')}.{' '}
            {tFooter('copyright')}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/privacy"
              className="hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {tNav('privacy')}
            </Link>
            <Link
              href="/terms"
              className="hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {tNav('terms')}
            </Link>
            <Link
              href="/design-system"
              className="hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {tNav('designSystem')}
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}