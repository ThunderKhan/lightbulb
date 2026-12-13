"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import styles from "../Champion.module.css";
const roles = [
  "sales rep.",
  "support agent.",
  "product manager.",
  "engineer.",
  "marketer.",
  "recruiter.",
];
export function RotatingRole() {
  const [state, setState] = useState({ on: 0, out: -1 });
  const [paused, setPaused] = useState(false);
  const [width, setWidth] = useState<number>();
  const root = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const node = root.current;
    if (!node) return;
    const measure = () => {
      const active = node.children[state.on] as HTMLElement;
      setWidth(active?.getBoundingClientRect().width);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    void document.fonts.ready.then(measure);
    measure();
    return () => observer.disconnect();
  }, [state.on]);
  useEffect(() => {
    if (paused || reduced) return;
    const timer = setInterval(
      () =>
        setState((previous) => ({
          on: (previous.on + 1) % roles.length,
          out: previous.on,
        })),
      2600,
    );
    return () => clearInterval(timer);
  }, [paused, reduced]);
  return (
    <span
      ref={root}
      className={`${styles.rotator} ${styles.fit} ${styles.role}`}
      aria-hidden="true"
      data-rotator
      data-role={roles[state.on]}
      style={{ width }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {roles.map((role, i) => (
        <span
          key={role}
          className={styles.phrase}
          data-on={i === state.on ? "" : undefined}
          data-out={i === state.out ? "" : undefined}
        >
          {role}
        </span>
      ))}
    </span>
  );
}
