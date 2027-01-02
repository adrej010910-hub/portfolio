"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#dedad0] bg-[#f6f4ef]/95 backdrop-blur-sm">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#" className="text-[15px] font-bold tracking-tight text-[#1c1b18]">
          {siteConfig.name} <span className="font-normal text-[#64625b]">— портфолио</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-[#4a4842] transition-colors hover:text-[#23503b]">
              {link.label}
            </a>
          ))}
          <a href={siteConfig.telegram} target="_blank" rel="noopener noreferrer" className="rounded-md bg-[#23503b] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#193b2a]">
            Написать в Telegram
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-[#dedad0] text-[#1c1b18] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-[#dedad0] bg-[#f6f4ef] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="py-1 text-base font-medium text-[#1c1b18]">
                {link.label}
              </a>
            ))}
            <a href={siteConfig.telegram} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex w-fit rounded-md bg-[#23503b] px-4 py-2 text-sm font-semibold text-white">
              Написать в Telegram
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
