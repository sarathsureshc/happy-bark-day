'use client';

import { useState } from 'react';
import Image, { ImageProps } from 'next/image';

interface OptimizedImageProps extends Omit<ImageProps, 'onLoad'> {
  wrapperClassName?: string;
}

export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  fill,
  className = '',
  wrapperClassName = '',
  ...props
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`} style={{ width: fill ? '100%' : width, height: fill ? '100%' : height }}>
      {/* Shimmer skeleton */}
      {isLoading && (
        <div className="absolute inset-0 z-10 animate-shimmer rounded-inherit" />
      )}
      <Image
        src={src}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        fill={fill}
        sizes={fill ? (props.sizes || "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw") : undefined}
        style={!fill ? { width: '100%', height: 'auto', ...props.style } : props.style}
        className={`transition-all duration-700 ease-in-out ${
          isLoading ? 'scale-105 blur-md grayscale' : 'scale-100 blur-0 grayscale-0'
        } ${className}`}
        onLoad={() => setIsLoading(false)}
        {...props}
      />
    </div>
  );
}
