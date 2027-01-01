"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Skeleton } from "./Skeleton";

export function MediaImage({
  src,
  alt = "",
  className,
  imgClassName,
}: {
  src: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imageRef.current?.complete) setLoaded(true);
  }, [src]);

  return (
    <span className={cn("relative inline-flex items-center justify-center", className)}>
      {loaded ? null : <Skeleton className="absolute inset-0 rounded-[6px]" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        className={cn(imgClassName, loaded ? "opacity-100" : "opacity-0")}
      />
    </span>
  );
}
