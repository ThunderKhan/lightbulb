import styles from "../Champion.module.css";
import content from "@/data/championeffect/content.json";
import { CoachingDemo } from "../demo/CoachingDemo";
import { BookingButton } from "../BookingButton";
export function CoachingSection() {
  const data = content.coachLanding.walk;
  return (
    <section id="walk" className={styles.band}>
      <div className="ce-container">
        <h2 className={styles.h2}>
          {data.heading}
          <br />
          <em>{data.headingEm}</em>
        </h2>
        <CoachingDemo />
        <div className={`${styles.cta} ${styles.ctaRow}`}>
          <BookingButton />
        </div>
      </div>
    </section>
  );
}
