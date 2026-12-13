import styles from "../Champion.module.css";
import content from "@/data/championeffect/content.json";
import { RotatingRole } from "../motion/RotatingRole";
import { HeroChat } from "../demo/HeroChat";
import { BookingButton } from "../BookingButton";
export function HeroSection() {
  const hero = content.coachLanding.hero;
  return (
    <section className={styles.hero}>
      <div className="ce-container">
        <h1 className={styles.h1}>
          <span className="ce-sr">{hero.srHeading}</span>
          <span aria-hidden="true" className={styles.lead}>
            {hero.lead}
          </span>{" "}
          <RotatingRole />
        </h1>
        <p className={styles.sub}>{hero.sub}</p>
        <div className={styles.cta}>
          <BookingButton />
        </div>
        <HeroChat />
      </div>
    </section>
  );
}
