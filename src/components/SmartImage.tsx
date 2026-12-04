import { useState } from "react";

interface SmartImageProps {
  src: string;
  alt: string;
  placeholderLabel: string;
  className?: string;
  aspectClassName?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
  decoding?: "async" | "sync" | "auto";
  width?: number;
  height?: number;
  onImageLoad?: (width: number, height: number) => void;
}

export function SmartImage({
  src,
  alt,
  placeholderLabel,
  className = "",
  aspectClassName = "aspect-square",
  loading = "lazy",
  fetchPriority = "auto",
  decoding = "async",
  width,
  height,
  onImageLoad,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);
  const trimmedSrc = src.trim();
  const isDev = import.meta.env.DEV;

  if (!trimmedSrc || hasError) {
    if (!isDev) {
      return null;
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center rounded-lg border border-dashed border-[#D7DDE5] bg-[#E7ECF2]/80 px-3 text-center text-xs font-medium text-[#10253E] ${aspectClassName} ${className}`}
      >
        <span>{placeholderLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={trimmedSrc}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding={decoding}
      referrerPolicy="no-referrer"
      width={width}
      height={height}
      className={className}
      onLoad={(e) => {
        if (onImageLoad) {
          onImageLoad(e.currentTarget.naturalWidth, e.currentTarget.naturalHeight);
        }
      }}
      onError={() => setHasError(true)}
    />
  );
}
