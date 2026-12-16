import React from 'react';
import Image from '@/src/components/PublicDemoImage';
import { cn } from './utils/cn';

/** Keep the role art intact, including the paper and the fine edge of each plate. */
export interface RoleImageProps {
  src: string
  alt: string
  /** Retained for callers using the shared collage interface. */
  accents?: [string, string]
  seed?: number
  className?: string
}

export function RoleImage({ src, alt, className }: RoleImageProps) {
  return (
    <div className={cn('role-image relative aspect-4/3 overflow-hidden', className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 50vw, (max-width: 1280px) 30vw, 22vw"
        className="object-contain"
      />
    </div>
  )
}
