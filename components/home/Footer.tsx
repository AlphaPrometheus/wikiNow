import React from "react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#1e2a3a] bg-[#05070a] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <div className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#e6edf3]">
            PHANTOM WAR: THE ACE // WIKI
          </div>
          <p className="mt-1 font-mono text-[11px] text-[#6d7f97]">
             NO ONE IS PHANTOM ,
          </p>
        </div>
        <div className="font-mono text-[11px] text-[#6d7f97]">
          © 2026 PHANTOM WAR ARCHIVE. ALL SYSTEMS OPERATIONAL.
        </div>
      </div>
    </footer>
  );
}
