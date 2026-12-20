import {
  LuBinary,
  LuDatabase,
  LuGlobe,
  LuNetwork,
  LuPackage,
  LuPaintbrush2,
  LuPlug,
} from "react-icons/lu";
import {
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithubactions,
  SiGo,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPlaywright,
  SiPostgresql,
  SiPython,
  SiReact,
  SiStorybook,
  SiSvelte,
  SiTailwindcss,
  SiTypescript,
  SiTypst,
  SiVuedotjs,
} from "react-icons/si";
import { TbFileTypeSql } from "react-icons/tb";
import SlideIn from "@/components/SlideIn";
import { techStack } from "@/data";

const logos = {
  Golang: [SiGo, "#5DC9E2"],
  Python: [SiPython, "#FFD45E"],
  gRPC: [LuNetwork, "#4FC3C7"],
  ConnectRPC: [LuPlug, "#8F8BFF"],
  "Protocol Buffers": [LuBinary, "#7FB2FF"],
  "REST APIs": [LuGlobe, "#62D0B8"],
  "Node.js": [SiNodedotjs, "#7BB65D"],
  "Express.js": [SiExpress, "#FFFFFF"],
  TypeScript: [SiTypescript, "#5B9BE0"],
  JavaScript: [SiJavascript, "#F7DF1E"],
  Svelte: [SiSvelte, "#FF6A3D"],
  SvelteKit: [SiSvelte, "#FF6A3D"],
  Vue: [SiVuedotjs, "#4FC08D"],
  React: [SiReact, "#61DAFB"],
  "Next.js": [SiNextdotjs, "#FFFFFF"],
  "Tailwind CSS": [SiTailwindcss, "#38BDF8"],
  StyleX: [LuPaintbrush2, "#D49BFF"],
  PostgreSQL: [SiPostgresql, "#7FA8D6"],
  MySQL: [SiMysql, "#6FA8C9"],
  MongoDB: [SiMongodb, "#5DBB5A"],
  "Ent ORM": [LuDatabase, "#7FB2FF"],
  SQLC: [TbFileTypeSql, "#62D0B8"],
  Docker: [SiDocker, "#4AA8F0"],
  Git: [SiGit, "#F4623A"],
  "GitHub Actions": [SiGithubactions, "#5A9CFF"],
  Buf: [LuPackage, "#8F8BFF"],
  Typst: [SiTypst, "#3FB8C5"],
  Figma: [SiFigma, "#F2785C"],
  Storybook: [SiStorybook, "#FF6B95"],
  Playwright: [SiPlaywright, "#4CC26A"],
};

// Seconds for one drift, so neighbouring logos never move together
const speeds = [2.3, 2.6, 1.9, 3.1, 2.4, 2.7];

// Phones and tablets: compact iOS folders. Desktop: open rows with no panels.
export default function SkillsSection() {
  return (
    <section id="skills" className="flex flex-col gap-6 md:gap-8">
      <SlideIn y={-50}>
        <h2 className="section-title">My tech stack includes</h2>
      </SlideIn>
      <div className="grid gap-3 md:gap-4 lg:gap-8">
        {techStack.map(({ group, items }) => (
          <SlideIn
            key={group}
            x={-60}
            className="flex flex-col gap-3.5 rounded-[26px] bg-panel px-3 pb-4 pt-4 md:px-5 md:pb-5 lg:gap-4 lg:rounded-none lg:bg-transparent lg:p-0"
          >
            <h3 className="px-1.5 text-[17px] font-semibold tracking-[-0.01em] md:px-0.5 lg:px-0 lg:text-xl lg:font-bold lg:tracking-[-0.02em]">
              {group}
            </h3>
            <ul
              className="grid grid-cols-[repeat(auto-fill,minmax(58px,1fr))] gap-x-1 gap-y-3.5 md:grid-cols-[repeat(auto-fill,minmax(70px,1fr))] lg:grid-cols-[repeat(auto-fill,minmax(80px,1fr))] lg:gap-y-5"
            >
              {items.map((item, index) => {
                const [Icon, color] = logos[item] ?? [];
                return (
                  <li
                    key={item}
                    className="group flex flex-col items-center gap-2 text-center text-[11px] font-medium leading-[1.2] tracking-[-0.025em] md:text-xs md:tracking-normal lg:gap-3 lg:text-[13px]"
                  >
                    {Icon ? (
                      // Grows under the pointer, like the Dock
                      <span className="transition-transform duration-300 ease-[cubic-bezier(0.3,0.75,0.1,1)] group-hover:scale-[1.14] motion-reduce:transform-none">
                        <span
                          className="float flex h-12 w-12 items-center justify-center rounded-[13px] bg-gradient-to-b from-lift to-raised lg:h-14 lg:w-14 lg:rounded-[15px] lg:from-raised lg:to-panel"
                          style={{
                            animationDuration: `${speeds[index % speeds.length]}s`,
                          }}
                        >
                          <Icon
                            aria-hidden="true"
                            className="h-7 w-7 lg:h-8 lg:w-8"
                            style={{ color }}
                          />
                        </span>
                      </span>
                    ) : null}
                    {item}
                  </li>
                );
              })}
            </ul>
          </SlideIn>
        ))}
      </div>
    </section>
  );
}
