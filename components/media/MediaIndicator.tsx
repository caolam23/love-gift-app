"use client";

interface MediaIndicatorProps {
  total: number;
  activeIndex: number;
  onSelect?: (index: number) => void;
}

export function MediaIndicator({ total, activeIndex, onSelect }: MediaIndicatorProps) {
  if (total <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-1.5 z-20 select-none">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onSelect?.(i)}
          className={`h-1.5 rounded-full transition-all duration-300 interactive cursor-pointer ${
            i === activeIndex ? "bg-[#ff4d8d] w-5" : "bg-white/20 w-1.5"
          }`}
          aria-label={`Go to slide ${i + 1}`}
        />
      ))}
    </div>
  );
}
