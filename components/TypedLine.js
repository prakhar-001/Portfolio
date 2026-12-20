"use client";

import { useEffect, useRef, useState } from "react";

const TYPE_MS = 55;
const ERASE_MS = 28;
const HOLD_MS = 2500;
const GAP_MS = 300;

// Types each phrase, holds it, erases it, then moves to the next one.
// The first phrase is in the page from the start, so the line is never empty
// on load. With reduced motion on, it simply stays there.
export default function TypedLine({ phrases, className = "" }) {
  const root = useRef(null);
  const [text, setText] = useState(phrases[0]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    let visible = false;
    let index = 0;
    let length = phrases[0].length;
    let erasing = true;

    const step = () => {
      const phrase = phrases[index];
      length += erasing ? -1 : 1;
      setText(phrase.slice(0, length));

      let delay = erasing ? ERASE_MS : TYPE_MS;
      if (erasing && length === 0) {
        erasing = false;
        index = (index + 1) % phrases.length;
        delay = GAP_MS;
      } else if (!erasing && length === phrase.length) {
        erasing = true;
        delay = HOLD_MS;
      }
      timer = setTimeout(step, delay);
    };

    // Runs only while the line is on screen
    const update = () => {
      clearTimeout(timer);
      if (reduced.matches) {
        index = 0;
        length = phrases[0].length;
        erasing = true;
        setText(phrases[0]);
      } else if (visible && phrases.length > 1) {
        const whole = erasing && length === phrases[index].length;
        timer = setTimeout(step, whole ? HOLD_MS : TYPE_MS);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(root.current);
    reduced.addEventListener("change", update);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      reduced.removeEventListener("change", update);
    };
  }, [phrases]);

  return (
    <p ref={root} className={className}>
      <span className="sr-only">{phrases.join(". ")}.</span>
      <span aria-hidden="true" className="whitespace-nowrap">
        {text}
        <span className="caret" />
      </span>
    </p>
  );
}
