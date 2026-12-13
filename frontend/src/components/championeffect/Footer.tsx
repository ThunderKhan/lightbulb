import { Brand } from "./Brand";
import { BookingButton } from "./BookingButton";
import styles from "./Champion.module.css";
export function Footer() {
  return (
    <>
      <div className={styles.closing}>
        <h2 className={styles.h2}>
          <BookingButton className={styles.closingAsk}>
            <span>Ready to get started?</span>
            <span className="ce-sr"> Book a call</span>
          </BookingButton>
        </h2>
      </div>
      <footer className="ce-footer">
        <Brand />
        <span>© 2026 ChampionEffect Inc.</span>
        <nav aria-label="Footer navigation">
          <a href="https://api.championeffect.com/privacy">Privacy</a>
          <a href="https://api.championeffect.com/terms">Terms</a>
        </nav>
      </footer>
      <p className="ce-disclaimer">
        Independent frontend engineering study. Not affiliated with
        ChampionEffect. No personal information is collected.
      </p>
    </>
  );
}
