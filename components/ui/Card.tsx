export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

const PADDING_CLASSES: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-4 sm:p-5',
  md: 'p-6 sm:p-7',
  lg: 'p-6 sm:p-8',
};

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  padding?: CardPadding;
}

export default function Card({
  interactive = false,
  padding = 'md',
  className = '',
  children,
  ...props
}: CardProps) {
  const interactiveClasses = interactive
    ? 'motion-interactive hover:-translate-y-0.5 hover:border-primary/40 motion-reduce:hover:translate-y-0'
    : '';

  return (
    <div
      className={`rounded-card border border-border bg-surface shadow-card ${PADDING_CLASSES[padding]} ${interactiveClasses} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}