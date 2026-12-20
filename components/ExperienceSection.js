import Image from "next/image";
import { FaLinkedin } from "react-icons/fa";
import ProjectRow from "@/components/ProjectRow";
import { experience } from "@/data";

export default function ExperienceSection() {
  return (
    <section id="experience" className="flex flex-col gap-6 md:gap-8">
      <h2 className="section-title">Experience</h2>
      {experience.map((job) => (
        <article key={job.company} className="flex flex-col gap-7">
          <header className="flex items-start gap-4 md:gap-5">
            <a
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${job.company} website`}
              className="press flex h-16 w-16 shrink-0 items-center justify-center rounded-[18px] bg-white md:h-[72px] md:w-[72px]"
            >
              <Image
                src={job.logo}
                alt=""
                width={50}
                height={50}
                unoptimized
                className="h-10 w-12 md:h-[50px] md:w-[50px]"
              />
            </a>
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <div>
                <h3 className="text-[28px] font-bold leading-tight tracking-[-0.025em]">
                  <a
                    href={job.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${job.company} on LinkedIn`}
                    className="press group relative inline-flex items-center before:absolute before:-inset-x-2 before:-inset-y-1.5 gap-2.5 underline-offset-4 hover:underline"
                  >
                    {job.company}
                    <FaLinkedin
                      aria-hidden="true"
                      className="text-xl text-muted transition-colors group-hover:text-[#4A9BE8]"
                    />
                  </a>
                </h3>
                <p className="text-[17px] text-muted">{job.period}</p>
              </div>
              <ul className="flex flex-col gap-2.5 text-[17px] sm:gap-1">
                {job.roles.map((role) => (
                  <li
                    key={role.title}
                    className="flex flex-col justify-between gap-x-6 sm:flex-row"
                  >
                    <span>{role.title}</span>
                    <span className="text-muted">{role.period}</span>
                  </li>
                ))}
              </ul>
            </div>
          </header>
          <ul className="ios-group [--inset:20px] md:[--inset:24px]">
            {job.projects.map((project) => (
              <ProjectRow key={project.name} project={project} />
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}
