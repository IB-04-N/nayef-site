import { useId } from 'react';

export interface BrandLogoProps {
  className?: string;
}

export default function BrandLogo({ className = 'h-9 w-9' }: BrandLogoProps) {
  const rawId = useId().replace(/:/g, '');
  const gradDiagId = `nayef-diag-${rawId}`;
  const gradStemId = `nayef-stem-${rawId}`;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-control border border-border bg-[#0B1020] shadow-soft ${className}`.trim()}
    >
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={gradDiagId}
            x1="11"
            y1="8"
            x2="27"
            y2="29"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="72%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id={gradStemId}
            x1="24"
            y1="8"
            x2="24"
            y2="24"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M10.5 27V9.5H13.4L26.5 28.5H23.2L13.1 13.8V27H10.5Z"
          fill={`url(#${gradDiagId})`}
        />
        <rect
          x="22.8"
          y="9.5"
          width="2.7"
          height="14"
          fill={`url(#${gradStemId})`}
        />
      </svg>
    </span>
  );
}