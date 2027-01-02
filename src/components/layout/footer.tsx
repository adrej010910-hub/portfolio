import { siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[#262a26]">
      <div className="container-x flex flex-col gap-3 py-8 text-sm text-[#9b988f] sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {siteConfig.name}. Все права защищены.</p>
        <div className="flex flex-wrap gap-5">
          <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#c6e86e]">GitHub</a>
          <a href={siteConfig.telegram} target="_blank" rel="noopener noreferrer" className="hover:text-[#c6e86e]">Telegram</a>
          <a href={`mailto:${siteConfig.email}`} className="hover:text-[#c6e86e]">Email</a>
        </div>
      </div>
    </footer>
  );
}
