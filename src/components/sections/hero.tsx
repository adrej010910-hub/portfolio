import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="border-b border-[#dedad0]">
      <div className="container-x grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="inline-flex items-center gap-2 text-sm font-medium text-[#23503b]">
            <span className="h-2 w-2 rounded-full bg-[#23503b]" />
            Беру проекты в работу · удалённо
          </p>

          <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-[#1c1b18] sm:text-5xl lg:text-[3.4rem]">
            Сайты для бизнеса и&nbsp;карточки товаров для&nbsp;маркетплейсов
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-[#4a4842] sm:text-lg sm:leading-8">
            {siteConfig.subheading}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#portfolio" className="btn-primary">Смотреть проекты</a>
            <a href="#contact" className="btn-secondary">Обсудить задачу</a>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#dedad0] pt-7 sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#64625b]">Роль</dt>
              <dd className="mt-1 text-sm font-semibold text-[#1c1b18]">Дизайн и разработка</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#64625b]">Опыт в деле</dt>
              <dd className="mt-1 text-sm font-semibold text-[#1c1b18]">Магазин на 2000+ товаров</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#64625b]">Связь</dt>
              <dd className="mt-1 text-sm font-semibold text-[#1c1b18]">Telegram · отвечаю сам</dd>
            </div>
          </dl>
        </div>

        <a href="https://barsikshop.ru" target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-lg border border-[#dedad0] bg-white shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-center justify-between border-b border-[#dedad0] px-4 py-2.5 text-xs text-[#64625b]">
            <span>barsikshop.ru</span>
            <span className="inline-flex items-center gap-1 font-medium text-[#23503b]">Открыть сайт <ArrowUpRight className="h-3.5 w-3.5" /></span>
          </div>
          <div className="relative aspect-[1200/630] w-full">
            <Image
              src="/portfolio/snezhny-bars.jpg"
              alt="Сайт зоомагазина «Снежный Барс»"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </div>
          <div className="px-4 py-3 text-sm text-[#4a4842]">
            Мой последний проект — витрина зоомагазина «Снежный Барс» в Феодосии.
          </div>
        </a>
      </div>
    </section>
  );
}
