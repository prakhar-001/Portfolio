"use client";
import * as HoverCardPrimitive from "@radix-ui/react-hover-card";
import Image from "next/image";
import { encode } from "qss";
import React from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

export const LinkPreview = ({
  children,
  url,
  label,
  className,
  width = 400,
  height = 250,
  quality = 50,
}) => {
  const params = encode({
    url,
    screenshot: true,
    meta: false,
    embed: "screenshot.url",
    colorScheme: "dark",
    "viewport.isMobile": true,
    "viewport.deviceScaleFactor": 1,
    "viewport.width": width * 3,
    "viewport.height": height * 3,
  });
  const src = `https://api.microlink.io/?${params}`;

  const [isOpen, setOpen] = React.useState(false);
  const [preload, setPreload] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const reduceMotion = useReducedMotion();

  // Fetch the screenshot after the page has loaded, and only on devices that
  // can hover, so it never slows down the first view or uses phone data.
  React.useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) {
      return;
    }
    const timer = setTimeout(() => setPreload(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const x = useMotionValue(0);
  const translateX = useSpring(x, { stiffness: 100, damping: 15 });

  const handleMouseMove = (event) => {
    if (reduceMotion) return;
    const targetRect = event.currentTarget.getBoundingClientRect();
    const eventOffsetX = event.clientX - targetRect.left;
    x.set((eventOffsetX - targetRect.width / 2) / 2);
  };

  return (
    <>
      {preload && !failed ? (
        <div className="hidden">
          <Image
            src={src}
            width={width}
            height={height}
            quality={quality}
            loading="eager"
            alt=""
            onError={() => setFailed(true)}
          />
        </div>
      ) : null}

      <HoverCardPrimitive.Root
        openDelay={50}
        closeDelay={100}
        onOpenChange={setOpen}
      >
        <HoverCardPrimitive.Trigger
          onMouseMove={handleMouseMove}
          className={cn(className)}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
        >
          {children}
        </HoverCardPrimitive.Trigger>

        <HoverCardPrimitive.Content
          className="z-50 [transform-origin:var(--radix-hover-card-content-transform-origin)]"
          side="bottom"
          align="center"
          sideOffset={10}
          collisionPadding={16}
        >
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: -12, scale: 0.7, filter: "blur(8px)" }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                  transition: { type: "spring", bounce: 0, duration: 0.4 },
                }}
                className="material rounded-[22px]"
                style={{ x: translateX, transformOrigin: "var(--radix-hover-card-content-transform-origin)" }}
              >
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  className="block p-1.5"
                >
                  {failed ? (
                    <span
                      className="flex flex-col justify-end gap-1 rounded-2xl bg-panel p-6 text-ink"
                      style={{ width, height }}
                    >
                      <span className="text-2xl font-semibold">{label}</span>
                      <span className="break-all text-muted">
                        {url.replace(/^https?:\/\/(www\.)?|\/$/g, "")}
                      </span>
                    </span>
                  ) : (
                    <Image
                      src={src}
                      width={width}
                      height={height}
                      quality={quality}
                      loading="eager"
                      className="rounded-2xl bg-panel"
                      alt={`Preview of ${label}`}
                      onError={() => setFailed(true)}
                    />
                  )}
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </HoverCardPrimitive.Content>
      </HoverCardPrimitive.Root>
    </>
  );
};
