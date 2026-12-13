/* eslint-disable @next/next/no-img-element */
import content from "@/data/championeffect/content.json";
import styles from "../Champion.module.css";
import { ChampionMark } from "../Brand";
import { BookingButton } from "../BookingButton";
function Lanes({ pair }: { pair: "admin" | "everyone" }) {
  const data = content.coachLanding.loop;
  const labels =
    pair === "admin"
      ? [data.needs, data.tracking]
      : [data.coaching, data.learnings];
  return (
    <div className={styles.lanes} data-pair={pair}>
      {labels.map((label, i) => (
        <div
          className={styles.lane}
          key={label}
          data-dir={i === 0 ? "fwd" : "back"}
        >
          <span className={styles.flow} aria-hidden="true">
            <span className={styles.track}>
              {Array.from({ length: 6 }, (_, n) => (
                <span key={n}>{label}</span>
              ))}
            </span>
          </span>
          <span className={styles.still}>{label}</span>
        </div>
      ))}
    </div>
  );
}
export function StrategySection() {
  const data = content.coachLanding.loop;
  return (
    <section id="strategy" className={styles.band}>
      <div className="ce-container">
        <h2 className={styles.h2}>
          {data.heading}
          <br />
          <em>{data.headingEm}</em>
        </h2>
        <div className={styles.loop} role="img" aria-label={data.label}>
          <div className={styles.node} data-node="admin">
            <span className={styles.ntile}>
              <img
                src="/sites/championeffect/person-5.webp"
                alt=""
                width={160}
                height={192}
              />
            </span>
            <b>{data.admin}</b>
          </div>
          <Lanes pair="admin" />
          <div className={styles.node} data-node="coach">
            <span className={styles.ndisc}>
              <ChampionMark />
            </span>
            <b>{data.coach}</b>
          </div>
          <Lanes pair="everyone" />
          <div className={styles.node} data-node="everyone">
            <span className={styles.ncrowd}>
              {[8, 1, 6, 7].map((i) => (
                <img
                  key={i}
                  src={`/sites/championeffect/person-${i}.webp`}
                  width={88}
                  height={88}
                  alt=""
                />
              ))}
            </span>
            <b>{data.everyone}</b>
          </div>
        </div>
        <div className={`${styles.cta} ${styles.ctaRow}`}>
          <BookingButton />
        </div>
      </div>
    </section>
  );
}
