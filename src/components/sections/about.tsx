import { skills, siteConfig } from "@/config/site";

export function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-x max-w-4xl">
        <h2 className="text-3xl font-bold tracking-tight text-[#f3f1eb] sm:text-4xl">Обо мне</h2>
        <div className="mt-6 space-y-4 text-base leading-8 text-[#c9c6be]">
          <p>
            Я занимаюсь разработкой и дизайном сайтов. Люблю разбираться в задаче бизнеса: кому сайт нужен, что человек должен понять за первые пять секунд и как ему оставить заявку без лишних шагов.
          </p>
          <p>
            Больше всего опыта в одном большом проекте — интернет-магазине «Снежный Барс». Там я наполнил каталог реальными товарами и фотографиями, настроил фильтры, корзину, личный кабинет покупателя и админ-панель, а затем перенёс всё на боевой хостинг с доменом, почтой и защищённым соединением.
          </p>
        </div>

        <div className="mt-10 rounded-xl border border-[#2a2e2a] bg-[#121412] p-6">
          <h3 className="text-sm font-semibold text-[#f3f1eb]">Инструменты, с которыми работаю</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className="rounded-md border border-[#2c302c] bg-[#191c19] px-3 py-1.5 text-sm text-[#d3d0c8]">{s}</span>
            ))}
          </div>
          <p className="mt-6 text-sm text-[#9b988f]">{siteConfig.location}</p>
        </div>
      </div>
    </section>
  );
}
