"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";
import { AuthModal } from "@/components/auth/AuthModal";

interface TacticalShellProps {
  children: React.ReactNode;
  onAuthRequest?: (openAuth: (tab: "login" | "register") => void) => void;
}

export function TacticalShell({ children }: TacticalShellProps) {
  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "register">("login");

  const handleOpenAuth = (tab: "login" | "register") => {
    setAuthTab(tab);
    setAuthOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#07090d] text-[#e6edf3]">
      <Navbar onOpenAuth={handleOpenAuth} />
      <main className="flex-1">{children}</main>
      <Footer />
      <AuthModal
        open={authOpen}
        onOpenChange={setAuthOpen}
        defaultTab={authTab}
      />
    </div>
  );
}
