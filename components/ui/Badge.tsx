export type BadgeVariant = 'primary' | 'accent' | 'neutral' | 'warning';

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  primary: 'border-primary/30 bg-primary/10 text-primary',
  accent: 'border-accent/30 bg-accent/10 text-accent',
  neutral: 'border-border bg-surface text-muted',
  warning: 'border-warning/35 bg-warning/10 text-warning',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export default function Badge({
  variant = 'neutral',
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-badge border ps-3 pe-3.5 py-1 text-xs font-medium ${VARIANT_CLASSES[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}