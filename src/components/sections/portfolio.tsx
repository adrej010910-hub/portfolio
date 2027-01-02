import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/config/site";

export function Portfolio() {
  const [featured, ...rest] = projects;
  const isInternal = (href: string) => href.startsWith("/");

  return (
    <section id="portfolio" className="section-padding">
      <div className="container-x">
        <div className="flex flex-col gap-3 border-b border-[#dedad0] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow-plain">01 — Проекты</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1c1b18] sm:text-4xl">Что я сделал</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#64625b]">
            Сначала — рабочие проекты и заказы. Учебные и дизайнерские концепты помечены отдельно, чтобы не путать их с коммерческой работой.
          </p>
        </div>

        {/* Главный проект — крупная карточка */}
        <article className="mt-10 grid overflow-hidden rounded-lg border border-[#dedad0] bg-white lg:grid-cols-2">
          <a href={featured.href} target={isInternal(featured.href) ? undefined : "_blank"} rel="noopener noreferrer" className="block border-b border-[#dedad0] lg:border-b-0 lg:border-r">
            <div className="relative h-full min-h-[260px] w-full bg-[#f1efe9]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </a>
          <div className="flex flex-col justify-between p-6 sm:p-9">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#23503b]">{featured.tag}</p>
              <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#1c1b18] sm:text-3xl">{featured.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[#4a4842] sm:text-base">{featured.desc}</p>
              <p className="mt-5 text-xs font-medium text-[#64625b]">{featured.tech.join(" · ")}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={featured.href} target={isInternal(featured.href) ? undefined : "_blank"} rel="noopener noreferrer" className="btn-primary">
                Открыть сайт <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </article>

        {/* Остальные проекты */}
        <div className="mt-8 grid gap-7 sm:grid-cols-2">
          {rest.map((project) => {
            const internal = isInternal(project.href);
            return (
              <article key={project.title} className="flex flex-col overflow-hidden rounded-lg border border-[#dedad0] bg-white transition-colors hover:border-[#b8b2a4]">
                <a href={project.href} target={internal ? undefined : "_blank"} rel="noopener noreferrer" className="block border-b border-[#dedad0]">
                  <div className="relative aspect-[16/10] w-full bg-[#f1efe9]">
                    {project.image.startsWith("http") ? (
                      <img src={project.image} alt={project.title} className="h-full w-full object-cover" loading="lazy" />
                    ) : (
                      <Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                    )}
                  </div>
                </a>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-[#64625b]">{project.tag}</p>
                  <h3 className="mt-2 text-lg font-bold tracking-tight text-[#1c1b18] sm:text-xl">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4a4842]">{project.desc}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-[#eeece6] pt-4 text-sm">
                    <span className="text-xs text-[#64625b]">{project.tech.slice(0, 3).join(" · ")}</span>
                    <a href={project.href} target={internal ? undefined : "_blank"} rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-[#23503b] hover:underline">
                      {project.href.startsWith("/cards/") ? "Смотреть" : "Открыть"} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
