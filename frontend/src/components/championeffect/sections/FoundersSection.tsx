/* eslint-disable @next/next/no-img-element */
import styles from "../Champion.module.css";
import content from "@/data/championeffect/content.json";
const profiles = [
  {
    key: "kevin" as const,
    href: "https://www.linkedin.com/in/kevin-law-4b526525/",
  },
  { key: "emre" as const, href: "https://www.linkedin.com/in/emresimdi/" },
];
export function FoundersSection() {
  const data = content.team;
  return (
    <section className={styles.teamWhy} id="why">
      <div className={`ce-container ${styles.teamFrame}`}>
        <div
          className={`${styles.teamFounders} ce-reveal`}
          data-reveal=""
          aria-label={data.foundersLabel}
        >
          {profiles.map(({ key, href }, i) => (
            <figure key={key} className={styles.teamFounder}>
              <span
                className={`${styles.teamTile} ${i === 0 ? styles.teamT1 : styles.teamT2}`}
              >
                <img
                  src={`/sites/championeffect/founder-${key}.webp`}
                  width={600}
                  height={800}
                  alt={data[key].name}
                  loading="lazy"
                />
              </span>
              <figcaption>
                <span className={styles.teamName}>
                  {data[key].name}
                  <a
                    className={styles.teamLi}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${data[key].name} on LinkedIn`}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5.4 7.7H2.1V22h3.3V7.7ZM3.7 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm5.3 5.7h3.2v2h.1c.4-.8 1.5-2.2 3.7-2.2 4 0 4.8 2.6 4.8 6V22h-3.4v-7.5c0-1.8 0-4.1-2.5-4.1s-2.9 2-2.9 4V22H9V7.7Z" />
                    </svg>
                  </a>
                </span>
                <small>{data.role}</small>
                <small className={styles.teamPrev}>
                  {data[key].previously}
                </small>
              </figcaption>
            </figure>
          ))}
        </div>
        <div>
          <h2>{data.heading}</h2>
          <p className={styles.teamQuote}>{data.quote}</p>
          <p className="ce-lede">{data.p1}</p>
          <p className="ce-lede">{data.p2}</p>
        </div>
      </div>
    </section>
  );
}
