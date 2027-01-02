import { siteConfig } from "@/config/site";

export function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="eyebrow-plain">03 — Обо мне</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1c1b18] sm:text-4xl">Привет, я {siteConfig.name}</h2>
        </div>
        <div className="space-y-5 text-base leading-8 text-[#3a3832]">
          <p>
            Занимаюсь веб-разработкой и дизайном. Мне важно, чтобы сайт не просто красиво выглядел в макете, а решал конкретную задачу владельца: его нашли в поиске, на нём удобно выбрать товар и легко оставить заявку.
          </p>
          <p>
            Последние месяцы много работал над сайтом зоомагазина «Снежный Барс» в Феодосии: сверстал каталог с фильтрами и поиском, загрузил фотографии и цены из прайса, сделал корзину, регистрацию, админ-панель для редактирования товаров и разместил всё это на реальном хостинге с доменом barsikshop.ru. Этот опыт научил меня доводить проект до конца, а не останавливаться на красивой главной странице.
          </p>
          <p className="text-sm text-[#64625b]">
            {siteConfig.location} · {siteConfig.email}
          </p>
        </div>
      </div>
    </section>
  );
}
