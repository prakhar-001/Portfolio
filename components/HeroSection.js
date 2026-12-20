import Image from "next/image";
import TypedLine from "@/components/TypedLine";
import { person } from "@/data";

export default function HeroSection() {
  return (
    <section
      aria-label="Introduction"
      className="grid items-center gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-10"
    >
      <div className="flex flex-col items-start gap-7 lg:gap-8">
        <div className="flex flex-col gap-4 lg:gap-5">
          <h1 className="whitespace-nowrap text-[clamp(2rem,10.8vw,4.5rem)] font-bold leading-none tracking-[-0.04em] lg:text-[clamp(3.5rem,4.4vw,7.5rem)]">
            {person.name}
          </h1>
          <TypedLine
            phrases={person.whatIDo}
            className="text-[clamp(1rem,5.8vw-2px,1.625rem)] font-semibold leading-tight tracking-[-0.02em] text-soft lg:text-[clamp(1.5rem,2.1vw-2px,2.375rem)]"
          />
        </div>
        <p className="max-w-[46ch] text-pretty text-lg leading-relaxed text-muted md:text-xl">
          {person.intro}
        </p>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-1">
          <a
            href={`mailto:${person.email}`}
            className="press rounded-full bg-button px-7 py-3.5 text-lg font-semibold text-on-button hover:bg-button-hover"
          >
            Let’s work together
          </a>
          {person.resumeUrl ? (
            <a href={person.resumeUrl} download className="press rounded-full bg-raised px-7 py-3.5 text-lg font-semibold hover:bg-lift">
              Download resume
            </a>
          ) : null}
        </div>
      </div>
      {/* The outer corner is the photo's corner plus the gap, so both curves stay parallel */}
      <div className="photo-frame relative w-full max-w-[400px] rounded-[36px] p-2 max-lg:mx-auto lg:max-w-none">
        <Image
          src={person.photo}
          alt={`${person.name}, full-stack developer`}
          width={564}
          height={564}
          priority
          sizes="(min-width: 1024px) 24vw, 420px"
          className="relative aspect-square h-auto w-full rounded-[28px] object-cover"
        />
      </div>
    </section>
  );
}
