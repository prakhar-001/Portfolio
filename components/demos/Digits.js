"use client";

import { motion } from "framer-motion";

// A number whose changed digits roll to their new value
export default function Digits({ value, height }) {
  const text = value.toLocaleString("en-IN");
  return (
    <span className="inline-flex tabular-nums" style={{ height }}>
      {[...text].map((character, index) => {
        const key = text.length - index;
        if (!/\d/.test(character)) {
          return (
            <span key={`mark-${key}`} style={{ lineHeight: `${height}px` }}>
              {character}
            </span>
          );
        }
        return (
          <span key={key} className="overflow-hidden" style={{ height }}>
            <motion.span
              className="flex flex-col"
              initial={false}
              animate={{ y: -Number(character) * height }}
              transition={{ type: "spring", bounce: 0, duration: 0.7 }}
            >
              {"0123456789".split("").map((digit) => (
                <span
                  key={digit}
                  className="block text-center"
                  style={{ height, lineHeight: `${height}px` }}
                >
                  {digit}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
