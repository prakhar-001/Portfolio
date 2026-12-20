"use client";

import { useEffect, useRef } from "react";
import {
  AnimatePresence,
  motion,
  useDragControls,
  useReducedMotion,
} from "framer-motion";
import { IoChevronForward, IoClose } from "react-icons/io5";
import SocialIcon from "@/components/SocialIcon";
import { navItems } from "@/data";

// Where a flick would come to rest, using Apple's scroll deceleration
const project = (velocity, rate = 0.998) =>
  ((velocity / 1000) * rate) / (1 - rate);

const spring = { type: "spring", bounce: 0, duration: 0.4 };

// iOS sheet: slides up from the bottom, follows the finger, flick down to close
export default function MobileMenu({ open, onClose, active, socials }) {
  const dialog = useRef(null);
  const sheet = useRef(null);
  const drag = useDragControls();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    const desktop = window.matchMedia("(min-width: 1024px)");
    desktop.addEventListener("change", onClose);
    return () => desktop.removeEventListener("change", onClose);
  }, [open, onClose]);

  const onDragEnd = (_, { offset, velocity }) => {
    const height = sheet.current?.offsetHeight ?? 400;
    if (offset.y + project(velocity.y) > height / 2) onClose();
  };

  const offscreen = reduceMotion ? { opacity: 0 } : { y: "100%" };
  const onscreen = reduceMotion ? { opacity: 1 } : { y: 0 };

  return (
    <dialog
      ref={dialog}
      aria-label="Menu"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent text-ink backdrop:bg-transparent"
    >
      <AnimatePresence onExitComplete={() => dialog.current?.close()}>
        {open ? (
          <motion.div
            key="scrim"
            className="absolute inset-0 bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
        ) : null}
        {open ? (
          <motion.div
            key="sheet"
            ref={sheet}
            className="absolute inset-x-2 bottom-2 rounded-[34px] bg-panel p-4 pt-0 shadow-2xl"
            initial={offscreen}
            animate={onscreen}
            exit={offscreen}
            transition={reduceMotion ? { duration: 0.2 } : spring}
            drag={reduceMotion ? false : "y"}
            dragControls={drag}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.08, bottom: 1 }}
            onDragEnd={onDragEnd}
          >
            <div
              className="flex cursor-grab touch-none flex-col pb-3 active:cursor-grabbing"
              onPointerDown={(event) => drag.start(event)}
            >
              <span
                aria-hidden="true"
                className="mx-auto my-2.5 h-[5px] w-9 rounded-full bg-faint"
              />
              <div className="flex items-center justify-between pl-2">
                <p className="text-2xl font-bold tracking-[-0.02em]">Menu</p>
                <button
                  type="button"
                  aria-label="Close menu"
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={onClose}
                  className="press flex h-11 w-11 items-center justify-center rounded-full bg-lift text-2xl"
                >
                  <IoClose aria-hidden="true" />
                </button>
              </div>
            </div>

            <ul className="ios-group bg-raised">
              {navItems.map((item) => (
                <li key={item.id} className="ios-row">
                  <a
                    href={`#${item.id}`}
                    onClick={onClose}
                    aria-current={active === item.id ? "true" : undefined}
                    className="flex min-h-[54px] items-center justify-between px-5 text-[17px] font-medium active:bg-lift"
                  >
                    {item.title}
                    <IoChevronForward
                      aria-hidden="true"
                      className="text-lg text-faint"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <ul className="mt-4 flex gap-3">
              {socials.map((social) => (
                <li key={social.id} className="flex-1">
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press flex min-h-[54px] items-center justify-center gap-2.5 rounded-[26px] bg-raised text-[17px] font-medium"
                  >
                    <SocialIcon id={social.id} />
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </dialog>
  );
}
