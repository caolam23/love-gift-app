import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center" | "right";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className,
  align = "center",
}: SectionHeadingProps) {
  const alignmentClass =
    align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left";

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className={cn("mb-6 sm:mb-8 space-y-2", alignmentClass, className)}
    >
      {eyebrow && (
        <span className="text-[11px] uppercase tracking-[0.25em] text-[#ff9fc3] font-mono font-medium block">
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl font-serif-title font-bold text-gradient-pink leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-xs sm:text-sm text-white/70 font-light font-serif-title italic leading-relaxed max-w-xs mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
