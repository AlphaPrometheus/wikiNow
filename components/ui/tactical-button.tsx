import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const tacticalButtonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap font-display text-xs font-bold uppercase tracking-[0.14em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#00e5ff] disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none group overflow-hidden clip-chamfer-sm before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent before:transition-transform before:duration-500 hover:before:translate-x-full",
  {
    variants: {
      variant: {
        primary:
          "bg-[#00e5ff] text-[#07090d] hover:bg-[#5ceeff] shadow-[0_0_24px_rgba(0,229,255,0.28)]",
        amber:
          "bg-[#ff4d00] text-[#07090d] hover:bg-[#ff6a2b] shadow-[0_0_24px_rgba(255,77,0,0.3)]",
        outline:
          "bg-[#0d121a]/90 text-[#00e5ff] border border-[#00e5ff]/45 hover:bg-[#00e5ff]/12 hover:border-[#00e5ff]",
        ghost:
          "bg-transparent text-[#9fb0c7] hover:text-[#00e5ff] hover:bg-[#00e5ff]/10",
      },
      size: {
        sm: "h-9 px-4 text-[11px]",
        md: "h-11 px-6 text-xs",
        lg: "h-12 px-8 text-sm",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface TacticalButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof tacticalButtonVariants> {
  asChild?: boolean;
}

export const TacticalButton = React.forwardRef<
  HTMLButtonElement,
  TacticalButtonProps
>(({ className, variant, size, asChild = false, children, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(tacticalButtonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    >
      {children}
    </Comp>
  );
});
TacticalButton.displayName = "TacticalButton";
