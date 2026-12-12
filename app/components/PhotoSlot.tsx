import React, { useState } from "react";

interface PhotoSlotProps {
  src: string;
  alt: string;
  placeholder: string;
  /** Tailwind aspect-ratio class, e.g. "aspect-[4/3]". */
  aspect?: string;
  /** Optional label stamped on the bottom-left corner. */
  label?: string;
  labelClassName?: string;
  className?: string;
}

/**
 * Renders a photo, or a styled placeholder when the file is missing.
 * Drop the real image at `public{src}` and it shows up automatically.
 */
export function PhotoSlot({
  src,
  alt,
  placeholder,
  aspect = "aspect-[4/3]",
  label,
  labelClassName = "bg-yellow-400 text-black",
  className = "",
}: PhotoSlotProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative bg-black border-4 border-black ${aspect} overflow-hidden ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center gap-3 text-white/70"
          style={{
            backgroundImage: "repeating-linear-gradient(45deg, #111 0 20px, #1a1a1a 20px 40px)",
          }}
        >
          <svg className="w-14 h-14 text-red-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h3l2-3h8l2 3h3v13H3V7z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
          <span className="uppercase tracking-widest font-bold text-xs sm:text-sm text-center px-4">
            {placeholder}
          </span>
        </div>
      )}

      {label && (
        <div className={`absolute bottom-0 left-0 px-4 py-1.5 font-black uppercase tracking-widest text-xs sm:text-sm ${labelClassName}`}>
          {label}
        </div>
      )}
    </div>
  );
}
