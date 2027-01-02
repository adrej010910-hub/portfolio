import { siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[#e5e1d7] bg-[#faf8f4]">
      <div className="container-x flex flex-col gap-3 py-8 text-sm text-[#64625b] sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {siteConfig.name}. Все права защищены.</p>
        <div className="flex flex-wrap gap-5">
          <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#1c1b18]">GitHub</a>
          <a href={siteConfig.telegram} target="_blank" rel="noopener noreferrer" className="hover:text-[#1c1b18]">Telegram</a>
          <a href={`mailto:${siteConfig.email}`} className="hover:text-[#1c1b18]">Email</a>
        </div>
      </div>
    </footer>
  );
}
