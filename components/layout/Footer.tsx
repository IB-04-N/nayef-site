import { Mail, MessageCircle, Phone } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/lib/i18n/navigation';
import {
  getSiteSettings,
  getVisibleSocialLinks,
} from '@/lib/supabase-data';
import Container from '@/components/ui/Container';
import BrandLogo from '@/components/layout/BrandLogo';
import SocialIcon from '@/components/layout/SocialIcon';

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
  const locale = await getLocale();
  const tBrand = await getTranslations('brand');
  const tNav = await getTranslations('nav');
  const tFooter = await getTranslations('footer');

  const [settings, socialLinks] = await Promise.all([
    getSiteSettings(),
    getVisibleSocialLinks(),
  ]);

  const brandName = locale === 'en' ? settings.name_en : settings.name_ar;
  const rawWhatsapp =
    settings.whatsapp || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';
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
                {brandName}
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

          {/* Column 3: Contact & Social (from Supabase) */}
          <div className="text-start">
            <h2 className="font-heading text-sm font-semibold text-foreground">
              {tFooter('contactTitle')}
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {settings.email && (
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="motion-interactive inline-flex items-center gap-2 rounded-control py-1 text-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="font-numeric">{settings.email}</span>
                  </a>
                </li>
              )}

              {settings.phone && (
                <li>
                  <a
                    href={`tel:${settings.phone}`}
                    className="motion-interactive inline-flex items-center gap-2 rounded-control py-1 text-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="font-numeric" dir="ltr">
                      {settings.phone}
                    </span>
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

            {/* Dynamic Social Links from Supabase */}
            {socialLinks.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {socialLinks.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.platform}
                    title={item.platform}
                    className="motion-interactive inline-flex h-9 w-9 items-center justify-center rounded-control border border-border bg-background text-muted hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <SocialIcon platform={item.platform} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted">
          <p>
            © <span className="font-numeric">{currentYear}</span> {brandName}.{' '}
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