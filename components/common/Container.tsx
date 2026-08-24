import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        "w-full max-w-[440px] sm:max-w-md md:max-w-lg mx-auto px-5",
        className
      )}
    >
      {children}
    </div>
  );
}
