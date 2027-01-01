"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { LogOut, Search, Shield, UserCheck, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { TacticalButton } from "@/components/ui/tactical-button";
import { useAuth } from "@/components/providers/QueryProvider";
import { searchGlobal } from "@/lib/arsenal-api";

interface NavbarProps {
  onOpenAuth: (tab: "login" | "register") => void;
}

export function Navbar({ onOpenAuth }: NavbarProps) {
  const { user, logout } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const searchRes = useQuery({
    queryKey: ["v1", "global-search", searchQuery],
    queryFn: () => searchGlobal(searchQuery),
    enabled: searchOpen && searchQuery.trim().length >= 2,
  });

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
        <nav className="hidden items-center gap-5 lg:flex">
          {[
            { label: "Gunsmith", href: "/gunsmith" },
            { label: "So Sánh", href: "/compare" },
            { label: "Đặc Vụ", href: "/operators" },
            { label: "Cận Chiến", href: "/melee" },
            { label: "Bản Đồ", href: "/maps" },
            { label: "Phe Phái", href: "/factions" },
            { label: "Devlog", href: "/devlog" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#9fb0c7] transition-colors hover:text-[#00e5ff] py-1"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Auth & Search Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="hidden sm:flex cursor-pointer items-center gap-2 border border-[#1e2a3a] bg-[#0d121a] px-2.5 py-1.5 font-mono text-[11px] text-[#7c8ea6] hover:border-[#00e5ff]/60 hover:text-[#00e5ff] clip-chamfer-sm"
            title="Tìm kiếm nhanh (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5" />
            <span>TÌM</span>
            <kbd className="border border-[#1e2a3a] px-1 text-[9px]">Ctrl+K</kbd>
          </button>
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

      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 pt-20 px-4 backdrop-blur-sm">
          <div className="w-full max-w-xl border border-[#00e5ff]/50 bg-[#0d121a] p-4 shadow-2xl clip-chamfer">
            <div className="flex items-center gap-2 border-b border-[#1e2a3a] pb-3">
              <Search className="h-4 w-4 text-[#00e5ff]" />
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm súng, phụ kiện, đặc vụ, phe phái (VD: Kestrel, Viper)..."
                className="w-full bg-transparent font-mono text-sm text-[#e6edf3] placeholder:text-[#55657d] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="cursor-pointer text-[#7c8ea6] hover:text-[#ff4d00]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 max-h-80 space-y-3 overflow-y-auto font-mono text-xs">
              {searchQuery.trim().length < 2 && (
                <div className="py-4 text-center text-[#6d7f97]">
                  Nhập ít nhất 2 ký tự để tra cứu toàn hệ thống...
                </div>
              )}

              {searchRes.data && (
                <>
                  {searchRes.data.firearms.length > 0 && (
                    <div>
                      <div className="mb-1 text-[10px] text-[#00e5ff]">SÚNG ĐẠN</div>
                      {searchRes.data.firearms.map((f) => (
                        <Link
                          key={f.slug}
                          href={`/firearms/${f.slug}`}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center justify-between border border-[#1e2a3a] bg-[#07090d] px-3 py-2 mb-1 hover:border-[#00e5ff]"
                        >
                          <span className="font-bold text-[#e6edf3]">{f.name}</span>
                          <span className="text-[#ff4d00]">{f.category}</span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {searchRes.data.melee.length > 0 && (
                    <div>
                      <div className="mb-1 text-[10px] text-[#00e5ff]">CẬN CHIẾN</div>
                      {searchRes.data.melee.map((m) => (
                        <Link
                          key={m.slug}
                          href="/melee"
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center justify-between border border-[#1e2a3a] bg-[#07090d] px-3 py-2 mb-1 hover:border-[#00e5ff]"
                        >
                          <span className="font-bold text-[#e6edf3]">{m.name}</span>
                          <span className="text-[#7c8ea6]">{m.archetype}</span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {searchRes.data.operators.length > 0 && (
                    <div>
                      <div className="mb-1 text-[10px] text-[#00e5ff]">ĐẶC VỤ</div>
                      {searchRes.data.operators.map((o) => (
                        <Link
                          key={o.slug}
                          href="/operators"
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center justify-between border border-[#1e2a3a] bg-[#07090d] px-3 py-2 mb-1 hover:border-[#00e5ff]"
                        >
                          <span className="font-bold text-[#e6edf3]">{o.codename || o.name}</span>
                          <span className="text-[#7c8ea6]">{o.name}</span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {searchRes.data.factions.length > 0 && (
                    <div>
                      <div className="mb-1 text-[10px] text-[#00e5ff]">PHE PHÁI</div>
                      {searchRes.data.factions.map((fac) => (
                        <Link
                          key={fac.slug}
                          href="/factions"
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center justify-between border border-[#1e2a3a] bg-[#07090d] px-3 py-2 mb-1 hover:border-[#00e5ff]"
                        >
                          <span className="font-bold text-[#e6edf3]">{fac.name}</span>
                          <span className="text-[#00e5ff]">[{fac.tag}]</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
