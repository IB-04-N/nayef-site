export type ContainerSize = 'narrow' | 'default' | 'wide';

const SIZE_CLASSES: Record<ContainerSize, string> = {
  narrow: 'max-w-4xl',
  default: 'max-w-6xl',
  wide: 'max-w-7xl',
};

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
}

export default function Container({
  size = 'default',
  className = '',
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-4 sm:px-6 ${SIZE_CLASSES[size]} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}