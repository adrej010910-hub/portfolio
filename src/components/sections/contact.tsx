import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Contact() {
  const contacts = [
    { label: "Telegram", value: "@ShadowwLi — самый быстрый способ", href: siteConfig.telegram },
    { label: "Электронная почта", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { label: "GitHub", value: "github.com/adrej010910-hub", href: siteConfig.github },
  ];

  return (
    <section id="contact" className="section-padding border-t border-[#dedad0] bg-white">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="eyebrow-plain">04 — Контакты</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1c1b18] sm:text-4xl">Расскажите, что нужно сделать</h2>
          <p className="mt-4 max-w-md text-base leading-7 text-[#4a4842]">
            Можно коротко написать пару предложений о задаче и примерный срок — я отвечу, сколько это будет стоить и как лучше реализовать.
          </p>
        </div>

        <div className="divide-y divide-[#eeece6] border-y border-[#eeece6]">
          {contacts.map((c) => (
            <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#64625b]">{c.label}</p>
                <p className="mt-1 text-base font-semibold text-[#1c1b18] group-hover:text-[#23503b] sm:text-lg">{c.value}</p>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#64625b] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#23503b]" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
