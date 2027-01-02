"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#262a26] bg-[#0b0c0b]/85 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#" className="text-[15px] font-bold tracking-tight text-[#f3f1eb]">
          {siteConfig.name} <span className="font-normal text-[#9b988f]">— портфолио</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-[#c9c6be] transition-colors hover:text-[#c6e86e]">
              {link.label}
            </a>
          ))}
          <a href={siteConfig.telegram} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-[#f3f1eb] px-4 py-2 text-sm font-bold text-[#111310] transition-colors hover:bg-[#c6e86e]">
            Написать в Telegram
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#343834] text-[#f3f1eb] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-[#262a26] bg-[#0b0c0b] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="py-1 text-base font-medium text-[#f3f1eb]">
                {link.label}
              </a>
            ))}
            <a href={siteConfig.telegram} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex w-fit rounded-lg bg-[#f3f1eb] px-4 py-2 text-sm font-bold text-[#111310]">
              Написать в Telegram
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
