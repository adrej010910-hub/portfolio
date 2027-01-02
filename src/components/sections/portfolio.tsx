import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/config/site";

export function Portfolio() {
  const [featured, ...rest] = projects;
  const isInternal = (href: string) => href.startsWith("/");

  return (
    <section id="portfolio" className="section-padding">
      <div className="container-x">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#1c1b18] sm:text-4xl">Проекты</h2>
          <p className="mt-3 text-base leading-7 text-[#64625b]">
            Первым — работающий интернет-магазин, который я делал под ключ. Дальше — примеры оформления карточек и демонстрационные дизайн-концепты.
          </p>
        </div>

        {/* Главный проект */}
        <article className="mt-10 grid overflow-hidden rounded-xl border border-[#e5e1d7] bg-white lg:grid-cols-2">
          <a href={featured.href} target="_blank" rel="noopener noreferrer" className="flex min-w-0 items-center border-b border-[#e5e1d7] bg-[#f4f2ec] lg:border-b-0 lg:border-r">
            <div className="relative aspect-[1280/630] w-full">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>
          </a>
          <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8">
            <div>
              <span className="inline-block rounded-full bg-[#eaf2ed] px-3 py-1 text-xs font-semibold text-[#23503b]">{featured.tag}</span>
              <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#1c1b18] sm:text-[1.7rem] sm:leading-snug">{featured.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[#4a4842] sm:text-[15px]">{featured.desc}</p>
              <p className="mt-5 text-xs font-medium text-[#64625b]">{featured.tech.join(" · ")}</p>
            </div>
            <div className="mt-8">
              <a href={featured.href} target="_blank" rel="noopener noreferrer" className="btn-primary">
                {featured.cta} <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </article>

        {/* Остальные проекты */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((project) => {
            const internal = isInternal(project.href);
            return (
              <article key={project.title} className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#e5e1d7] bg-white transition-shadow hover:shadow-[0_8px_28px_rgba(28,27,24,0.06)]">
                <a href={project.href} target={internal ? undefined : "_blank"} rel={internal ? undefined : "noopener noreferrer"} className="block border-b border-[#e5e1d7]">
                  <div className="relative aspect-[16/10] w-full bg-[#f4f2ec]">
                    <Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                  </div>
                </a>
                <div className="flex min-w-0 flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#64625b]">{project.tag}</p>
                  <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight text-[#1c1b18]">{project.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#4a4842]">{project.desc}</p>
                  <div className="mt-auto pt-6">
                    <a href={project.href} target={internal ? undefined : "_blank"} rel={internal ? undefined : "noopener noreferrer"} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#23503b] hover:underline">
                      {project.cta} <ArrowUpRight className="h-4 w-4" />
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
