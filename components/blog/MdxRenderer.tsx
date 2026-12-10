import { Fragment } from 'react';
import { ArrowRight, Calculator } from 'lucide-react';
import { Link } from '@/lib/i18n/navigation';
import type { MdxBlock } from '@/lib/blog-types';
import { getButtonClasses } from '@/components/ui';

export interface MdxRendererProps {
  blocks: MdxBlock[];
  calloutTitle: string;
  calloutDesc: string;
  calloutButton: string;
}

function renderInlineText(text: string): React.ReactNode[] {
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(pattern);

  return parts.map((part, index) => {
    if (!part) return null;

    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={index}
          className="font-numeric rounded-md border border-border bg-background px-1.5 py-0.5 text-xs text-primary"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const label = linkMatch[1] ?? '';
      const href = linkMatch[2] ?? '/';
      const isExternal = href.startsWith('http');

      if (isExternal) {
        return (
          <a
            key={index}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline underline-offset-4 hover:opacity-85"
          >
            {label}
          </a>
        );
      }

      return (
        <Link
          key={index}
          href={href}
          className="font-semibold text-primary underline underline-offset-4 hover:opacity-85"
        >
          {label}
        </Link>
      );
    }

    return <Fragment key={index}>{part}</Fragment>;
  });
}

export default function MdxRenderer({
  blocks,
  calloutTitle,
  calloutDesc,
  calloutButton,
}: MdxRendererProps) {
  return (
    <div className="space-y-6 text-start">
      {blocks.map((block, index) => {
        if (block.type === 'heading' && block.level === 2) {
          return (
            <h2
              key={block.id}
              id={block.id}
              className="font-heading scroll-mt-24 pt-4 text-2xl font-semibold text-foreground"
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === 'heading' && block.level === 3) {
          return (
            <h3
              key={block.id}
              id={block.id}
              className="font-heading scroll-mt-24 pt-2 text-lg font-semibold text-foreground"
            >
              {block.text}
            </h3>
          );
        }

        if (block.type === 'list') {
          return (
            <ul
              key={index}
              className="list-disc space-y-2.5 ps-5 text-muted marker:text-primary"
            >
              {block.items.map((item, i) => (
                <li key={i}>{renderInlineText(item)}</li>
              ))}
            </ul>
          );
        }

        if (block.type === 'callout') {
          return (
            <aside
              key={index}
              className="hero-surface my-8 rounded-card border border-border p-6 shadow-soft sm:p-7"
            >
              <h3 className="font-heading text-lg font-semibold text-foreground">
                {calloutTitle}
              </h3>
              <p className="mt-2 text-sm text-muted">{calloutDesc}</p>
              <div className="mt-5">
                <Link
                  href="/estimate"
                  className={getButtonClasses({ variant: 'primary', size: 'md' })}
                >
                  <Calculator
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>{calloutButton}</span>
                  <ArrowRight
                    className="h-4 w-4 rtl:rotate-180"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </aside>
          );
        }

        return (
          <p key={index} className="text-muted">
            {renderInlineText(block.text)}
          </p>
        );
      })}
    </div>
  );
}