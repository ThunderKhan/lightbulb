"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "motion/react";
import content from "@/data/championeffect/content.json";
import {
  buildWalkSchedule,
  walkSequence,
  type WalkTarget,
  type WalkEvent,
} from "@/data/championeffect/walkthrough";
import { ChampionMark } from "../Brand";
import styles from "../Champion.module.css";
type Box = { x: number; y: number; w: number; h: number };
type View = "lists" | "q4" | "drafts";
type Prompt = "closed" | "open" | "typed";
const initial = { view: "lists" as View, box: "closed" as Prompt };
const data = content.coachLanding.walk;
export function CoachingDemo() {
  const screen = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<number | null>(null);
  const [speaking, setSpeaking] = useState<"coach" | "marco" | null>(null);
  const [visible, setVisible] = useState(false);
  const [view, setView] = useState(initial);
  const [ring, setRing] = useState<Box | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const [ripple, setRipple] = useState(0);
  const [letters, setLetters] = useState<number | null>(null);
  const reduced = useReducedMotion();
  function bounds(target: WalkTarget) {
    const root = screen.current,
      node = root?.querySelector<HTMLElement>(`[data-t="${target}"]`);
    if (!root || !node) return null;
    const r = root.getBoundingClientRect(),
      b = node.getBoundingClientRect();
    return { x: b.left - r.left, y: b.top - r.top, w: b.width, h: b.height };
  }
  useLayoutEffect(() => {
    if (!reduced) return;
    const frame = requestAnimationFrame(() => setRing(bounds("box")));
    return () => cancelAnimationFrame(frame);
  }, [reduced, view.box]);
  useEffect(() => {
    const root = screen.current;
    if (!root) return;
    const event = (step: WalkEvent) => {
      switch (step.kind) {
        case "reset":
          setView(initial);
          setLetters(null);
          setRing(null);
          setPhase(null);
          setCursor({
            x: 0.42 * root.clientWidth,
            y: 0.85 * root.clientHeight,
          });
          break;
        case "speak": {
          const line = walkSequence[step.index!];
          setPhase(step.index!);
          setVisible(true);
          setSpeaking(line.who);
          break;
        }
        case "highlight":
          if (step.target) setRing(bounds(step.target));
          break;
        case "cursor": {
          const b = step.target ? bounds(step.target) : null;
          if (b)
            setCursor({ x: b.x + Math.min(b.w * 0.5, 60), y: b.y + b.h / 2 });
          break;
        }
        case "click":
          setRipple((n) => n + 1);
          setRing(null);
          if (step.target === "q4") setView({ view: "q4", box: "closed" });
          if (step.target === "ask") setView({ view: "q4", box: "open" });
          if (step.target === "box") setView({ view: "q4", box: "typed" });
          if (step.target === "send" || step.target === "review")
            setView({ view: "drafts", box: "typed" });
          break;
        case "type":
          setLetters(step.characters!);
          break;
        case "silence":
          setSpeaking(null);
          setVisible(false);
          break;
      }
    };
    if (reduced) {
      const frame = requestAnimationFrame(() => {
        setPhase(5);
        setSpeaking("coach");
        setVisible(true);
        setView({ view: "q4", box: "open" });
      });
      return () => cancelAnimationFrame(frame);
    }
    const schedule = buildWalkSchedule();
    const timeline = gsap.timeline({ paused: true, repeat: -1 });
    schedule.events.forEach((e) =>
      timeline.call(() => event(e), [], e.at / 1000),
    );
    timeline.call(() => setPhase(null), [], schedule.duration / 1000);
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          timeline.play();
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      timeline.kill();
    };
  }, [reduced]);
  const active = phase === null ? null : walkSequence[phase];
  function speaker(who: "coach" | "marco") {
    return (
      <>
        <div
          className={styles.speaker}
          data-side={who}
          data-speaking={speaking === who ? "" : undefined}
          aria-hidden="true"
        >
          <span
            className={
              who === "marco" ? styles.speakerFace : styles.speakerCoach
            }
          >
            {who === "coach" ? (
              <ChampionMark />
            ) : (
              <img
                src="/sites/championeffect/person-8.webp"
                alt=""
                width={120}
                height={144}
              />
            )}
          </span>
          <span className={styles.speakerName}>
            <b>{who === "marco" ? data.marco : data.coach}</b>
            <span className={styles.wave}>
              <i />
              <i />
              <i />
            </span>
          </span>
        </div>
        <div className={styles.zone} data-zone={who}>
          {active?.who === who ? (
            <p
              key={phase}
              className={styles.bubble}
              data-who={who}
              data-on={visible ? "" : undefined}
            >
              <span className="ce-sr">
                {who === "coach" ? "Coach" : "Marco"}:{" "}
              </span>
              {data.lines[active.line]}
            </p>
          ) : null}
        </div>
      </>
    );
  }
  return (
    <div className={styles.walk} role="group" aria-label={data.label}>
      {speaker("marco")}
      <div
        className={styles.screen}
        ref={screen}
        aria-hidden="true"
        data-view={view.view}
      >
        <div className={styles.bar}>
          <i />
          <i />
          <i />
        </div>
        <div className={styles.sbody}>
          <nav className={styles.snav}>
            {Object.entries(data.nav).map(([key, label]) => (
              <span key={key} data-on={key === "lists" ? "" : undefined}>
                {label}
              </span>
            ))}
          </nav>
          <div className={styles.smain}>
            <div className={styles.view}>
              {view.view === "lists" ? (
                <>
                  <div className={styles.vtitle}>
                    <b>{data.listsTitle}</b>
                  </div>
                  {Object.entries(data.lists).map(([key, label], i) => (
                    <div
                      className={styles.srow}
                      key={key}
                      data-t={key === "q4" ? "q4" : undefined}
                    >
                      <span>{label}</span>
                      <em>{[42, 18, 9, 64][i]} accounts</em>
                      <i />
                    </div>
                  ))}
                </>
              ) : view.view === "q4" ? (
                <>
                  <div className={styles.vtitle}>
                    <b>{data.lists.q4}</b>
                    <span className={styles.sbtn} data-t="ask">
                      {data.ask}
                    </span>
                  </div>
                  {view.box !== "closed" ? (
                    <div className={styles.abox} data-t="box">
                      <p data-typed={view.box === "typed" ? "" : undefined}>
                        {view.box === "typed"
                          ? data.typed.slice(0, letters ?? data.typed.length)
                          : data.placeholder}
                        {view.box === "typed" &&
                        letters !== null &&
                        letters < data.typed.length ? (
                          <span className={styles.caret} />
                        ) : null}
                      </p>
                      <span className={styles.send} data-t="send">
                        {data.send}
                      </span>
                    </div>
                  ) : null}
                  {Object.entries(data.accountRows).map(([key, label]) => (
                    <div key={key} className={styles.srow}>
                      <span>{label}</span>
                      <em>
                        {data.industries[key as keyof typeof data.industries]}
                      </em>
                      <i />
                    </div>
                  ))}
                </>
              ) : (
                <>
                  <div className={styles.vtitle}>
                    <b>{data.draftsTitle}</b>
                    <span className={styles.sbtn} data-t="review">
                      {data.review}
                    </span>
                  </div>
                  {Object.entries(data.drafts).map(([key, text]) => (
                    <div className={styles.draft} key={key}>
                      <b>
                        {key === "umbrella"
                          ? data.umbrella
                          : data.accountRows[
                              key as keyof typeof data.accountRows
                            ]}
                      </b>
                      <span>{text}</span>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
        {ring ? (
          <span
            className={styles.ring}
            style={{
              left: ring.x - 6,
              top: ring.y - 6,
              width: ring.w + 12,
              height: ring.h + 12,
            }}
          />
        ) : null}
        {cursor ? (
          <>
            {ripple > 0 ? (
              <span
                key={ripple}
                className={styles.ripple}
                style={{ left: cursor.x - 18, top: cursor.y - 18 }}
              />
            ) : null}
            <svg
              className={styles.cursor}
              viewBox="0 0 24 24"
              style={{ left: cursor.x, top: cursor.y }}
            >
              <path
                d="M4 2l16 10-7 1.5L9.5 21z"
                fill="#26211a"
                stroke="#fff"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </>
        ) : null}
      </div>
      {speaker("coach")}
    </div>
  );
}
