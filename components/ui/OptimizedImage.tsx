import Image, { type ImageProps } from 'next/image';

export interface OptimizedImageProps extends Omit<ImageProps, 'sizes'> {
  sizes?: string;
  roundedClassName?: string;
}

export default function OptimizedImage({
  alt,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  roundedClassName = 'rounded-control',
  className = '',
  ...props
}: OptimizedImageProps) {
  return (
    <Image
      alt={alt}
      sizes={sizes}
      className={`object-cover ${roundedClassName} ${className}`.trim()}
      {...props}
    />
  );
}