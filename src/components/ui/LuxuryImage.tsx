"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { Building2 } from "lucide-react";

interface LuxuryImageProps extends Omit<ImageProps, "onError"> {
  fallbackTitle?: string;
  containerClassName?: string;
}

export function LuxuryImage({
  src,
  alt,
  fallbackTitle = "Hallmark Altus",
  containerClassName = "",
  className = "",
  ...props
}: LuxuryImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-[#161616] text-center text-[#A1A1AA] ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="mb-3 h-8 w-8 text-[#B87D56]/70" strokeWidth={1.25} />
        <p className="font-serif text-lg tracking-wide text-white/90">{fallbackTitle}</p>
        <p className="mt-1 max-w-xs px-4 text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
          Architectural Visualization
        </p>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden ${containerClassName}`}>
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#181818] via-[#121212] to-[#1A1A1A]"
        />
      )}
      <Image
        src={src}
        alt={alt}
        className={`transition-opacity duration-700 ${
          isLoaded ? "opacity-100" : "opacity-0"
        } ${className}`}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        {...props}
      />
    </div>
  );
}
