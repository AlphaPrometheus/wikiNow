import * as React from "react";
import { cn } from "@/lib/utils";

export interface TacticalInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const TacticalInput = React.forwardRef<
  HTMLInputElement,
  TacticalInputProps
>(({ className, type, hasError, ...props }, ref) => {
  return (
    <input
      type={type}
      ref={ref}
      className={cn(
        "flex h-11 w-full bg-[#07090d] px-3.5 py-2 font-mono text-sm text-[#e6edf3] placeholder:text-[#55657d] border transition-colors clip-chamfer-sm focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        hasError
          ? "border-[#ff2a54] focus-visible:border-[#ff2a54]"
          : "border-[#1e2a3a] focus-visible:border-[#00e5ff]",
        className
      )}
      {...props}
    />
  );
});
TacticalInput.displayName = "TacticalInput";
