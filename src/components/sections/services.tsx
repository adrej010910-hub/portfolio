import { ArrowUpRight } from "lucide-react";
import { services, siteConfig } from "@/config/site";

export function Services() {
  return (
    <section id="services" className="section-padding border-y border-[#e5e1d7] bg-[#f3f0e8]">
      <div className="container-x">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#1c1b18] sm:text-4xl">Услуги</h2>
          <p className="mt-3 text-base leading-7 text-[#64625b]">
            Помогу на любом этапе: от идеи и первого макета до готового сайта на вашем домене. Стоимость зависит от объёма работ — напишите, и мы быстро прикинем бюджет.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {services.map((service) => (
            <div key={service.title} className="flex min-w-0 flex-col justify-between rounded-xl border border-[#e0dcd1] bg-white p-6 sm:p-7">
              <div>
                <h3 className="text-lg font-bold leading-snug text-[#1c1b18] sm:text-xl">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#4a4842] sm:text-[15px] sm:leading-7">{service.desc}</p>
              </div>
              <a href={siteConfig.telegram} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#23503b] hover:underline">
                Обсудить в Telegram <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
