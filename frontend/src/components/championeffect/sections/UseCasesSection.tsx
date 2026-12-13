"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import content from "@/data/championeffect/content.json";
import {
  filterUseCases,
  jobs,
  type Job,
} from "@/data/championeffect/use-cases";
import styles from "../Champion.module.css";
function Reels({ job }: { job: Job }) {
  const filtered = useMemo(() => filterUseCases(job), [job]);
  const count = filtered.length;
  const repeated = [...filtered, ...filtered, ...filtered];
  const [company, setCompany] = useState(count);
  const [useCase, setUseCase] = useState(count);
  const [animated, setAnimated] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || count < 2) return;
    let interval: ReturnType<typeof setInterval>;
    const pending: ReturnType<typeof setTimeout>[] = [];
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(interval);
      if (entry.isIntersecting)
        interval = setInterval(() => {
          setAnimated(true);
          setCompany((index) => index + 1);
          pending.push(setTimeout(() => setUseCase((index) => index + 1), 260));
        }, 2800);
    });
    if (root.current) observer.observe(root.current);
    return () => {
      observer.disconnect();
      clearInterval(interval);
      pending.forEach(clearTimeout);
    };
  }, [count, reduced]);
  useEffect(() => {
    if (useCase < count * 2) return;
    const timer = setTimeout(() => {
      setAnimated(false);
      setCompany((index) => index - count);
      setUseCase((index) => index - count);
    }, 1300);
    return () => clearTimeout(timer);
  }, [useCase, count]);
  return (
    <div ref={root}>
      <div
        className={styles.machine}
        data-animate={animated ? "" : undefined}
        aria-hidden="true"
      >
        {(["company", "useCase"] as const).map((kind) => (
          <div key={kind} className={styles.reel} data-reel={kind}>
            <span className={styles.slot} />
            <div
              className={styles.strip}
              style={{
                transform: `translateY(calc(${-(kind === "company" ? company - 1 : useCase - 1)} * var(--row)))`,
              }}
            >
              {repeated.map((item, i) => (
                <div className={styles.item} key={item.key + i}>
                  {kind === "useCase" ? (
                    <span className={styles.itemCompany}>{item.company}</span>
                  ) : null}
                  <b>{item[kind]}</b>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <ul
        className="ce-sr"
        aria-label="Public AI use cases from well-known companies, by job"
      >
        {filtered.map((item) => (
          <li key={item.key}>
            {item.company}: {item.useCase}
          </li>
        ))}
      </ul>
    </div>
  );
}
export function UseCasesSection() {
  const [job, setJob] = useState<Job>("all");
  const data = content.coachLanding.uses;
  return (
    <section id="use-cases" className={styles.usesBand}>
      <div className="ce-container">
        <h2 className={styles.h2}>
          {data.heading}
          <br />
          <em>{data.headingEm}</em>
          <br />
          {data.headingEnd}
        </h2>
        <Reels key={job} job={job} />
        <p className="ce-sr" aria-live="polite">
          Showing use cases for {data.jobs[job]}.
        </p>
        <div className={styles.jobs} role="group" aria-label={data.jobsLabel}>
          {jobs.map((value) => (
            <button
              type="button"
              key={value}
              aria-pressed={value === job}
              onClick={() => setJob(value)}
            >
              {data.jobs[value]}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
