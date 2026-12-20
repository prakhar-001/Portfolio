import { IoChevronForward, IoMail, IoPaperPlaneOutline } from "react-icons/io5";
import CopyEmail from "@/components/CopyEmail";
import SocialIcon from "@/components/SocialIcon";
import { person, socials } from "@/data";

const iconColors = {
  linkedin: "#0A66C2",
  github: "#48484A",
  x: "#48484A",
  instagram: "#D6336C",
};

const rowClass =
  "flex min-h-[64px] items-center gap-4 px-5 transition-colors duration-200 hover:bg-white/[0.03] active:bg-raised active:duration-0";

// Wide enough for "Copied", so nothing moves when the label changes
const buttonClass =
  "press flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-4 text-[15px] font-semibold sm:w-[108px] sm:flex-none";

const IconTile = ({ color, children }) => (
  <span
    aria-hidden="true"
    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-xl"
    style={{ background: color }}
  >
    {children}
  </span>
);

export default function ContactSection() {
  return (
    <section id="contact" className="flex flex-col gap-6 md:gap-7">
      <h2 className="text-balance text-[clamp(1.75rem,9vw,4rem)] font-bold md:text-[clamp(2.625rem,5vw,6rem)] leading-[1.04] tracking-[-0.035em]">
        Let’s build something together.
      </h2>
      <p className="max-w-[46ch] text-balance text-lg leading-relaxed text-muted md:text-xl">
        Have a project, an open role or a hard backend problem? I’d love to hear
        about it.
      </p>
      <ul className="ios-group mt-2 [--inset:72px]">
        {/* On phones the two buttons sit under the address, side by side */}
        <li className="ios-row flex flex-wrap items-center gap-x-4 gap-y-3.5 px-5 py-3.5 sm:flex-nowrap">
          <IconTile color="#0A84FF">
            <IoMail />
          </IconTile>
          <span className="min-w-0 flex-1 text-[15px] font-medium sm:text-[17px]">
            {person.email.split("@")[0]}
            <wbr />@{person.email.split("@")[1]}
          </span>
          <div className="flex w-full gap-2.5 sm:w-auto">
            <CopyEmail
              email={person.email}
              className={`${buttonClass} bg-raised hover:bg-lift`}
            />
            <a
              href={`mailto:${person.email}`}
              className={`${buttonClass} bg-button text-on-button hover:bg-button-hover`}
            >
              <IoPaperPlaneOutline aria-hidden="true" className="text-lg" />
              Send<span className="sr-only"> an email</span>
            </a>
          </div>
        </li>
        {socials
          .filter((social) => social.url)
          .map((social) => (
            <li key={social.id} className="ios-row">
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={rowClass}
              >
                <IconTile color={iconColors[social.id]}>
                  <SocialIcon id={social.id} />
                </IconTile>
                <span className="flex-1 text-[17px] font-medium">
                  {social.label}
                </span>
                <IoChevronForward
                  aria-hidden="true"
                  className="shrink-0 text-xl text-faint"
                />
              </a>
            </li>
          ))}
      </ul>
    </section>
  );
}
