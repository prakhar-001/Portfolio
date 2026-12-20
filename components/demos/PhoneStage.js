"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  IoBatteryFull,
  IoCellular,
  IoPause,
  IoPlay,
  IoWifi,
} from "react-icons/io5";

const WIDTH = 500;
const HEIGHT = 560;

// A phone drawn at true size, then scaled to fit its tile. The tile crops its foot.
export default function PhoneStage({
  demo,
  name,
  label,
  ground,
  dark = false,
  children,
}) {
  const { root, touch, playing, toggle, still } = demo;
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setScale(entry.contentRect.width / WIDTH),
    );
    observer.observe(root.current);
    return () => observer.disconnect();
  }, [root]);

  return (
    <div
      ref={root}
      className="relative w-full overflow-hidden rounded-[32px]"
      style={{ aspectRatio: `${WIDTH} / ${HEIGHT}`, background: ground }}
    >
      <div
        role="img"
        aria-label={label}
        className="absolute left-0 top-0 origin-top-left transition-opacity duration-300"
        style={{
          width: WIDTH,
          height: HEIGHT,
          transform: `scale(${scale})`,
          opacity: scale ? 1 : 0,
        }}
      >
        <div
          aria-hidden="true"
          className="absolute left-[45px] top-[48px] h-[864px] w-[410px] rounded-[64px] bg-[#0B0B0C] p-[10px] shadow-[inset_0_0_0_2px_#56565A,0_24px_60px_rgba(0,0,0,0.45)]"
        >
          <div
            data-screen
            className={`relative h-full w-full select-none overflow-hidden rounded-[54px] text-[15px] leading-tight ${
              dark ? "bg-black text-white" : "bg-[#F2F2F7] text-black"
            }`}
          >
            {children}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex h-[54px] items-center justify-between px-8 pt-1.5 text-[16px] font-semibold">
              <span>9:41</span>
              <span className="flex items-center gap-1.5 text-[17px]">
                <IoCellular />
                <IoWifi />
                <IoBatteryFull className="text-[22px]" />
              </span>
            </div>
            <span className="absolute left-1/2 top-[11px] z-40 h-[36px] w-[122px] -translate-x-1/2 rounded-full bg-black" />
            <AnimatePresence>
              {touch ? (
                <motion.span
                  key="touch"
                  className="pointer-events-none absolute z-50 -ml-[23px] -mt-[23px] h-[46px] w-[46px] rounded-full border border-white/50 bg-[#8E8E93]/50"
                  style={{ left: `${touch.x}%`, top: `${touch.y}%` }}
                  initial={{ opacity: 0, scale: 1.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.25 }}
                  transition={{ duration: 0.16 }}
                />
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {still ? null : (
        <button
          type="button"
          onClick={toggle}
          aria-label={`${playing ? "Pause" : "Play"} the ${name} demo`}
          className="press absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-full"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-sm text-white">
          {playing ? (
            <IoPause aria-hidden="true" />
          ) : (
            <IoPlay aria-hidden="true" className="translate-x-px" />
          )}
          </span>
        </button>
      )}
    </div>
  );
}
