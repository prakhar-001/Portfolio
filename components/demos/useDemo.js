"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Plays a small scripted story on a loop. It waits while the demo is off screen
// or paused, and shows a finished still when reduced motion is on.
export function useDemo({ initial, poster, script }) {
  const root = useRef(null);
  const gate = useRef({ open: false, waiting: [] });
  const [state, setState] = useState(initial);
  const [touch, setTouch] = useState(null);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(query.matches);
    update();
    query.addEventListener("change", update);
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(root.current);
    return () => {
      query.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    gate.current.open = playing && visible;
    if (gate.current.open) {
      gate.current.waiting.splice(0).forEach((resume) => resume());
    }
  }, [playing, visible]);

  useEffect(() => {
    if (still) {
      setState(poster);
      setTouch(null);
      return;
    }
    let live = true;
    setState(initial);

    const ready = () =>
      gate.current.open
        ? Promise.resolve()
        : new Promise((resolve) => gate.current.waiting.push(resolve));
    const wait = async (ms) => {
      await new Promise((resolve) => setTimeout(resolve, ms));
      await ready();
      if (!live) throw new Error("stopped");
    };
    const set = (patch) =>
      setState((now) => ({
        ...now,
        ...(typeof patch === "function" ? patch(now) : patch),
      }));
    // A finger lands on the target, presses, and lifts
    const tap = async (name) => {
      const screen = root.current?.querySelector("[data-screen]");
      const target = screen?.querySelector(`[data-tap="${name}"]`);
      if (!target) return;
      const outer = screen.getBoundingClientRect();
      const inner = target.getBoundingClientRect();
      setTouch({
        name,
        x: ((inner.x + inner.width / 2 - outer.x) / outer.width) * 100,
        y: ((inner.y + inner.height / 2 - outer.y) / outer.height) * 100,
      });
      await wait(260);
      setTouch(null);
      await wait(40);
    };

    (async () => {
      try {
        await ready();
        for (let round = 0; live; round += 1) {
          await script({ wait, set, tap, round });
        }
      } catch {
        // The demo was unmounted or reduced motion was switched on
      }
    })();

    return () => {
      live = false;
    };
    // The story itself never changes while the page is open
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still]);

  const toggle = useCallback(() => setPlaying((value) => !value), []);
  return { root, state, touch, playing, toggle, still };
}
