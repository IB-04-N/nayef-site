export type SectionVariant = 'default' | 'surface' | 'hero';
export type SectionSpacing = 'sm' | 'md' | 'lg';

const VARIANT_CLASSES: Record<SectionVariant, string> = {
  default: 'bg-transparent',
  surface: 'border-y border-border bg-surface',
  hero: 'hero-surface border-b border-border',
};

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  sm: 'py-12 sm:py-16',
  md: 'py-16 sm:py-24',
  lg: 'py-20 sm:py-28',
};

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: SectionVariant;
  spacing?: SectionSpacing;
}

export default function Section({
  variant = 'default',
  spacing = 'md',
  className = '',
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={`${VARIANT_CLASSES[variant]} ${SPACING_CLASSES[spacing]} ${className}`.trim()}
      {...props}
    >
      {children}
    </section>
  );
}