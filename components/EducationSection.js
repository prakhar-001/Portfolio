import { IoSchool } from "react-icons/io5";
import { education } from "@/data";

export default function EducationSection() {
  return (
    <section id="education" className="flex flex-col gap-9 md:gap-12">
      <h2 className="section-title">Education</h2>
      <div className="ios-group flex items-center gap-4 p-5 md:px-6">
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-button text-2xl text-on-button"
        >
          <IoSchool />
        </span>
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-x-6 gap-y-1 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-xl font-semibold tracking-[-0.015em]">
              {education.degree}
            </h3>
            <p className="text-[17px] leading-snug text-muted">
              {education.school}
            </p>
          </div>
          <p className="shrink-0 text-[17px] text-muted">{education.period}</p>
        </div>
      </div>
    </section>
  );
}
