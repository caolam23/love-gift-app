"use client";

import Image from "next/image";

interface ImageMediaProps {
  src: string;
  alt?: string;
  priority?: boolean;
}

export function ImageMedia({ src, alt = "Media photo", priority = false }: ImageMediaProps) {
  return (
    <div className="relative w-full h-full bg-black/40">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, 400px"
        priority={priority}
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
    </div>
  );
}
