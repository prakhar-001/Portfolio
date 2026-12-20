"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { IoChevronForward } from "react-icons/io5";

// A row that opens in place. Springs start from the current position, so it
// can be reversed halfway through.
export default function ProjectRow({ project }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const reduceMotion = useReducedMotion();
  const spring = reduceMotion
    ? { duration: 0 }
    : { type: "spring", bounce: 0, duration: 0.45 };

  return (
    <li className="ios-row">
      <h4>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
          className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left transition-colors duration-200 hover:bg-white/[0.03] active:bg-raised active:duration-0 md:px-6"
        >
          <span className="flex min-w-0 flex-col gap-1">
            <span className="text-xl font-semibold tracking-[-0.015em]">
              {project.name}
            </span>
            <span className="text-balance text-[17px] font-normal leading-snug">
              {project.summary}
            </span>
            <span className="text-balance text-[15px] font-normal leading-snug text-muted">
              {project.work}
            </span>
          </span>
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{ rotate: open ? 90 : 0 }}
            transition={spring}
            className="shrink-0 text-xl text-faint"
          >
            <IoChevronForward />
          </motion.span>
        </button>
      </h4>
      <motion.div
        id={id}
        inert={open ? undefined : ""}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={spring}
        className="overflow-hidden"
      >
        <ul className="flex list-disc flex-col gap-3 pb-6 pl-10 pr-5 pt-1 text-[17px] leading-relaxed text-soft marker:text-faint md:pl-11 md:pr-16">
          {project.points.map((point) => (
            <li key={point} className="text-pretty pl-1">
              {point}
            </li>
          ))}
        </ul>
      </motion.div>
    </li>
  );
}
