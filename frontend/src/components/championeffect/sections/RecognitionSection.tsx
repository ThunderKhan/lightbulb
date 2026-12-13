/* eslint-disable @next/next/no-img-element */
import content from "@/data/championeffect/content.json";
import styles from "../Champion.module.css";
import { ChampionMark } from "../Brand";
export function RecognitionSection() {
  const data = content.coachLanding.credit;
  return (
    <section id="recognition" className={styles.plain}>
      <div className="ce-container">
        <h2 className={styles.h2}>
          {data.heading}
          <br />
          <em>{data.headingEm}</em>
        </h2>
        <div className={styles.dm}>
          <div className={styles.frame}>
            <div className={styles.dmWin}>
              <div className={styles.msg}>
                <span className={`${styles.av} ${styles.coachAv}`}>
                  <ChampionMark />
                </span>
                <div className={styles.bd}>
                  <div className={styles.nm}>
                    ChampionEffect<time>{data.time}</time>
                  </div>
                  <p className={styles.tx}>{data.message}</p>
                  <div className={styles.impact}>
                    <p className={styles.big}>
                      {data.total}
                      <small>{data.teams}</small>
                    </p>
                    <ul className={styles.teamrows}>
                      {Object.values(data.rows).map((row, index) => (
                        <li key={row.team}>
                          <b>{row.team}</b>
                          <span className={styles.faces}>
                            {[
                              [1, 6, 7],
                              [4, 3],
                              [8, 5],
                            ][index].map((n, i) => (
                              <img
                                src={`/sites/championeffect/person-${n}.webp`}
                                alt=""
                                width={56}
                                height={56}
                                key={i}
                              />
                            ))}
                          </span>
                          <span>{row.what}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
