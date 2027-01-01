"use client";

import React from "react";
import { LogOut, Shield, UserCheck } from "lucide-react";
import { TacticalButton } from "@/components/ui/tactical-button";
import { useAuth } from "@/components/providers/QueryProvider";

interface NavbarProps {
  onOpenAuth: (tab: "login" | "register") => void;
}

export function Navbar({ onOpenAuth }: NavbarProps) {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-[#00e5ff]/20 bg-[#07090d]/85 backdrop-blur-md">
      {/* Top micro telemetry strip */}
      <div className="hidden border-b border-[#1e2a3a]/80 bg-[#05070a] px-6 py-1 font-mono text-[10px] tracking-[0.18em] text-[#6d7f97] sm:flex sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-[#00e5ff]">
            <span className="inline-block h-1.5 w-1.5 bg-[#00e5ff] animate-pulse" />
            SYS.ONLINE // PATCH v2.4.8
          </span>
          <span>SERVER: SEA-TACTICAL-01</span>
        </div>
        <span>PHANTOM WAR: THE ACE // CLASSIFIED WIKI DATABASE</span>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Brand Emblem */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative flex h-10 w-10 items-center justify-center border border-[#00e5ff]/50 bg-[#0d121a] clip-chamfer-sm transition-colors group-hover:border-[#00e5ff]">
            <svg
              className="h-6 w-6"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M16 2L29 9.5V22.5L16 30L3 22.5V9.5L16 2Z"
                stroke="#00e5ff"
                strokeWidth="1.75"
              />
              <path d="M16 7L23 16L16 25L9 16L16 7Z" fill="#ff4d00" />
              <circle cx="16" cy="16" r="2.2" fill="#07090d" />
            </svg>
          </div>
          <div>
            <div className="font-display text-base font-bold uppercase tracking-[0.16em] text-[#e6edf3] leading-none">
              PHANTOM WAR
            </div>
            <div className="mt-0.5 font-mono text-[10px] font-bold tracking-[0.26em] text-[#ff4d00]">
              THE ACE // WIKI
            </div>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-7 md:flex">
          {[
            { label: "Tổng Quan", href: "/" },
            { label: "Gunsmith Lab", href: "/gunsmith" },
            { label: "Đặc Vụ", href: "/operators" },
            { label: "Bản Đồ", href: "/maps" },
            { label: "Devlog", href: "/devlog" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative font-display text-xs font-semibold uppercase tracking-[0.15em] text-[#9fb0c7] transition-colors hover:text-[#00e5ff] py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Auth Actions */}
        <div className="flex items-center gap-2.5">
          {user ? (
            <div className="flex items-center gap-2.5">
              <div className="hidden sm:flex items-center gap-2 border border-[#00e5ff]/40 bg-[#0d121a] px-3 py-1.5 clip-chamfer-sm">
                <UserCheck className="h-3.5 w-3.5 text-[#00e5ff]" />
                <div className="leading-tight">
                  <div className="font-display text-xs font-bold uppercase tracking-wider text-[#e6edf3]">
                    {user.codename}
                  </div>
                  <div className="font-mono text-[9px] text-[#00e5ff]">
                    {user.faction} // LVL {user.clearanceLevel}
                  </div>
                </div>
              </div>
              <TacticalButton
                variant="outline"
                size="sm"
                onClick={logout}
                title="Đăng xuất"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">THOÁT</span>
              </TacticalButton>
            </div>
          ) : (
            <>
              <TacticalButton
                variant="outline"
                size="sm"
                onClick={() => onOpenAuth("login")}
              >
                Đăng Nhập
              </TacticalButton>
              <TacticalButton
                variant="amber"
                size="sm"
                onClick={() => onOpenAuth("register")}
              >
                <Shield className="h-3.5 w-3.5" />
                Đăng Ký
              </TacticalButton>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
