"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogPortal = DialogPrimitive.Portal;
export const DialogClose = DialogPrimitive.Close;

export const DialogOverlay = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-[#04060a]/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out",
      className
    )}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

export const DialogContent = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-1/2 top-1/2 z-50 w-[94vw] max-w-lg -translate-x-1/2 -translate-y-1/2 border border-[#00e5ff]/40 bg-[#0b0f17] p-6 shadow-[0_0_60px_rgba(0,229,255,0.16)] clip-chamfer-lg focus:outline-none",
        className
      )}
      {...props}
    >
      {/* Tactical Corner Brackets */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-7 w-7"
        viewBox="0 0 28 28"
        fill="none"
      >
        <path d="M1 27V11L11 1H27" stroke="#00e5ff" strokeWidth="2" />
      </svg>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-7 w-7"
        viewBox="0 0 28 28"
        fill="none"
      >
        <path d="M27 1V17L17 27H1" stroke="#ff4d00" strokeWidth="2" />
      </svg>
      {children}
      <DialogPrimitive.Close
        aria-label="Đóng"
        className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center border border-[#1e2a3a] bg-[#07090d] text-[#9fb0c7] transition-colors hover:border-[#ff4d00] hover:text-[#ff4d00] clip-chamfer-sm cursor-pointer"
      >
        <X className="h-4 w-4" />
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
));
DialogContent.displayName = DialogPrimitive.Content.displayName;

export const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col space-y-1.5 text-left", className)} {...props} />
);

export const DialogTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "font-display text-xl font-bold uppercase tracking-wider text-[#e6edf3]",
      className
    )}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

export const DialogDescription = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-xs font-mono text-[#7c8ea6]", className)}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;
