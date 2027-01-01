"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/home/Navbar";
import { HeroSection } from "@/components/home/HeroSection";
import { WikiCategories } from "@/components/home/WikiCategories";
import { FeaturedWeapon } from "@/components/home/FeaturedWeapon";
import { DevlogSection } from "@/components/home/DevlogSection";
import { Footer } from "@/components/home/Footer";
import { AuthModal } from "@/components/auth/AuthModal";

export default function Home() {
  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "register">("login");

  const handleOpenAuth = (tab: "login" | "register") => {
    setAuthTab(tab);
    setAuthOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#07090d]">
      <Navbar onOpenAuth={handleOpenAuth} />

      <main className="flex-1">
        <HeroSection onOpenAuth={handleOpenAuth} />
        <WikiCategories />
        <FeaturedWeapon />
        <DevlogSection />
      </main>

      <Footer />

      <AuthModal
        open={authOpen}
        onOpenChange={setAuthOpen}
        defaultTab={authTab}
      />
    </div>
  );
}
