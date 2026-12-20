"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { IoMenu } from "react-icons/io5";
import MobileMenu from "@/components/MobileMenu";
import { LinkPreview } from "@/components/ui/link-preview";
import SocialIcon from "@/components/SocialIcon";
import { navItems, person, socials } from "@/data";

const activeSocials = socials.filter((social) => social.url);

// The section currently in the middle of the screen
function useActiveSection() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll("main > section")];
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const reduceMotion = useReducedMotion();

  return (
    <header className="scroll-edge sticky top-3 z-50">
      <nav
        aria-label="Main"
        className="material shell flex h-[60px] items-center justify-between rounded-full pl-6 pr-2 lg:grid lg:grid-cols-[1fr_auto_1fr]"
      >
        <a
          href="#top"
          className="press flex min-h-11 items-center justify-self-start font-semibold tracking-[-0.01em]"
        >
          {person.name}
        </a>

        <ul className="hidden items-center lg:flex">
          {navItems.map((item) => {
            const current = active === item.id;
            return (
              <li key={item.id} className="relative">
                {current ? (
                  <motion.span
                    layoutId="nav-highlight"
                    className="absolute inset-y-1 inset-x-0 rounded-full bg-white/[0.14]"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", bounce: 0, duration: 0.4 }
                    }
                  />
                ) : null}
                <a
                  href={`#${item.id}`}
                  aria-current={current ? "true" : undefined}
                  className={`press relative flex min-h-11 items-center rounded-full px-4 text-[15px] font-medium ${
                    current ? "text-white" : "text-soft hover:text-white"
                  }`}
                >
                  {item.title}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Hovering an icon shows a live preview of that website */}
        <ul className="hidden items-center justify-self-end lg:flex">
          {activeSocials.map((social) => (
            <li key={social.id}>
              <LinkPreview
                url={social.url}
                label={social.label}
                className="press flex h-11 w-11 items-center justify-center rounded-full text-xl text-ink hover:bg-white/10"
              >
                <SocialIcon id={social.id} />
              </LinkPreview>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          className="press flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl lg:hidden"
        >
          <IoMenu aria-hidden="true" />
        </button>
      </nav>

      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
        active={active}
        socials={activeSocials}
      />
    </header>
  );
}
