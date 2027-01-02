import { ArrowUpRight } from "lucide-react";
import { services } from "@/config/site";

export function Services() {
  return (
    <section id="services" className="section-padding border-y border-[#dedad0] bg-[#efece5]">
      <div className="container-x">
        <p className="eyebrow-plain">02 — Услуги</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1c1b18] sm:text-4xl">Чем могу помочь</h2>

        <div className="mt-10 divide-y divide-[#d5d0c5] border-y border-[#d5d0c5]">
          {services.map((service) => (
            <div key={service.num} className="grid gap-4 py-7 sm:grid-cols-[64px_1fr_auto] sm:items-start sm:gap-8">
              <span className="text-sm font-semibold text-[#64625b]">{service.num}</span>
              <div className="max-w-2xl">
                <h3 className="text-xl font-semibold tracking-tight text-[#1c1b18]">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#4a4842] sm:text-base">{service.desc}</p>
              </div>
              <a href={service.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#23503b] hover:underline sm:mt-1">
                Обсудить <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
