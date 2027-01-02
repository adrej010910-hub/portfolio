import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Contact() {
  return (
    <section id="contact" className="pb-16 pt-4 md:pb-24">
      <div className="container-x">
        <div className="rounded-2xl border border-[#2f4a3b] bg-[#152a20] px-6 py-10 text-white sm:px-10 sm:py-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div className="min-w-0">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Контакты</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
                Расскажите пару слов о задаче — например, «нужен сайт для сервиса по ремонту» или «нужно 10 карточек для Ozon». Я отвечу лично, подскажу по срокам и цене.
              </p>
            </div>
            <div className="flex min-w-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a href={siteConfig.telegram} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#c6e86e] px-5 py-3.5 text-sm font-bold text-[#111310] transition-colors hover:bg-[#d6f28b]">
                Telegram · @ShadowwLi <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
              <a href={`mailto:${siteConfig.email}`} className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/30 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                Написать на почту
              </a>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-sm text-white/70">
            <span className="break-all">{siteConfig.email}</span>
            <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#c6e86e] hover:underline">GitHub — github.com/adrej010910-hub</a>
          </div>
        </div>
      </div>
    </section>
  );
}
