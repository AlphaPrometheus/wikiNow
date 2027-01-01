import * as React from "react";
import { cn } from "@/lib/utils";

interface TacticalCardProps extends React.HTMLAttributes<HTMLDivElement> {
  accent?: "cyan" | "amber" | "crimson";
  chamfer?: "sm" | "md" | "lg";
  withReticle?: boolean;
}

export function TacticalCard({
  className,
  accent = "cyan",
  chamfer = "md",
  withReticle = true,
  children,
  ...props
}: TacticalCardProps) {
  const accentBorder =
    accent === "amber"
      ? "border-[#ff4d00]/35 hover:border-[#ff4d00]/75"
      : accent === "crimson"
        ? "border-[#ff2a54]/35 hover:border-[#ff2a54]/75"
        : "border-[#00e5ff]/25 hover:border-[#00e5ff]/70";

  const accentStroke =
    accent === "amber"
      ? "#ff4d00"
      : accent === "crimson"
        ? "#ff2a54"
        : "#00e5ff";

  const clipClass =
    chamfer === "sm"
      ? "clip-chamfer-sm"
      : chamfer === "lg"
        ? "clip-chamfer-lg"
        : "clip-chamfer";

  return (
    <div
      className={cn(
        "relative bg-[#0d121a]/90 border transition-colors duration-300 backdrop-blur-md",
        clipClass,
        accentBorder,
        className
      )}
      {...props}
    >
      {withReticle && (
        <>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-5 w-5"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path d="M1 19V8L8 1H19" stroke={accentStroke} strokeWidth="1.5" />
          </svg>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-5 w-5"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M19 1V12L12 19H1"
              stroke={accentStroke}
              strokeWidth="1.5"
            />
          </svg>
        </>
      )}
      {children}
    </div>
  );
}
