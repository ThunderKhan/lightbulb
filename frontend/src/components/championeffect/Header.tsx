import { Brand } from "./Brand";
import { BookingButton } from "./BookingButton";
export function Header() {
  return (
    <header className="ce-header">
      <div className="ce-container">
        <Brand />
        <nav aria-label="Main navigation">
          <a
            href="https://championeffect.com/login"
            className="ce-button ce-outline"
            target="_blank"
            rel="noreferrer"
          >
            Sign in
          </a>
          <BookingButton />
        </nav>
      </div>
    </header>
  );
}
