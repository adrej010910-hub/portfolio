import { skills } from "@/config/site";

export function Skills() {
  return (
    <section id="skills" className="pb-16 md:pb-24">
      <div className="container-x">
        <div className="grid gap-x-10 gap-y-6 border-t border-[#dedad0] pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => (
            <div key={skill.title}>
              <h3 className="text-sm font-bold text-[#1c1b18]">{skill.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-[#64625b]">{skill.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
