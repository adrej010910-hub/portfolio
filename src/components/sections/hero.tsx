import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="border-b border-[#262a26]">
      <div className="container-x grid items-center gap-12 py-12 md:py-20 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 text-sm font-medium text-[#c6e86e]">
            <span className="h-2 w-2 rounded-full bg-[#c6e86e]" />
            Здравствуйте! Я Андрей, сейчас свободен для заказов
          </p>

          <h1 className="mt-5 text-[2rem] font-bold leading-[1.15] tracking-[-0.025em] text-[#f3f1eb] sm:text-5xl lg:text-[3.3rem]">
            Сайты для бизнеса и карточки товаров
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-[#c2bfb6] sm:text-lg sm:leading-8">
            {siteConfig.subheading}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#portfolio" className="btn-primary">Смотреть проекты</a>
            <a href={siteConfig.telegram} target="_blank" rel="noopener noreferrer" className="btn-secondary">Написать в Telegram</a>
          </div>

          <ul className="mt-10 space-y-2.5 border-t border-[#262a26] pt-6 text-sm text-[#a9a69e]">
            <li>— Сам делаю дизайн, вёрстку и настройку хостинга</li>
            <li>— Показываю реальные работы, а не только макеты</li>
            <li>— Общаемся напрямую, без менеджеров и посредников</li>
          </ul>
        </div>

        <a href="https://barsikshop.ru" target="_blank" rel="noopener noreferrer" className="group block min-w-0 overflow-hidden rounded-xl border border-[#2c302c] bg-[#121412] shadow-[0_8px_30px_rgba(0,0,0,0.45)] transition-colors hover:border-[#4a524a]">
          <div className="flex items-center justify-between gap-2 border-b border-[#222622] bg-[#161816] px-4 py-2.5 text-xs text-[#9b988f]">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#333833]" /><span className="h-2.5 w-2.5 rounded-full bg-[#333833]" /></span>
            <span className="truncate font-medium text-[#c2bfb6]">barsikshop.ru</span>
            <span className="inline-flex items-center gap-0.5 font-medium text-[#c6e86e]">Открыть <ArrowUpRight className="h-3.5 w-3.5" /></span>
          </div>
          <div className="relative aspect-[1280/630] w-full">
            <Image
              src="/portfolio/snezhny-bars-live.jpg"
              alt="Главная страница сайта зоомагазина «Снежный Барс»"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-top"
            />
          </div>
          <div className="px-4 py-3 text-sm text-[#a9a69e]">
            Мой последний проект — интернет-магазин «Снежный Барс» в Феодосии.
          </div>
        </a>
      </div>
    </section>
  );
}
