import DukanDemo from "@/components/demos/DukanDemo";
import ExpenseDemo from "@/components/demos/ExpenseDemo";
import { personalProjects } from "@/data";

const demos = { dukan: DukanDemo, "expense-tracker": ExpenseDemo };

export default function ProjectSection() {
  return (
    <section id="projects" className="flex flex-col gap-6 md:gap-8">
      <h2 className="section-title">Personal projects</h2>
      <div className="grid gap-10 md:grid-cols-2 md:gap-8 lg:gap-10">
        {personalProjects.map((project) => {
          const Demo = demos[project.id];
          return (
            <article key={project.id} className="flex flex-col gap-3">
              <Demo />
              <div className="mt-3 flex items-center justify-between gap-4">
                <h3 className="text-2xl font-bold tracking-[-0.02em]">
                  {project.name}
                </h3>
                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View the ${project.name} code on GitHub`}
                  className="press flex min-h-11 shrink-0 items-center rounded-full bg-raised px-5 text-[15px] font-semibold text-accent hover:bg-lift"
                >
                  View code
                </a>
              </div>
              <p className="max-w-[48ch] text-pretty text-[17px] leading-relaxed text-muted">
                {project.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
