"use client";
import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
export function BookingButton({
  className = "",
  children = "Book a call",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);
  return (
    <>
      <button
        type="button"
        className={className || "ce-button"}
        onClick={() => setOpen(true)}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        onCancel={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
        className="ce-booking"
        aria-label="Booking information"
      >
        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <button
                type="button"
                aria-label="Close booking information"
                onClick={() => setOpen(false)}
                className="ce-booking-close"
              >
                ×
              </button>
              <h2>Book a call</h2>
              <p>
                This is an independent frontend study. Booking is handled on
                ChampionEffect’s official website; no information is collected
                here.
              </p>
              <a
                className="ce-button"
                href="https://championeffect.com/"
                target="_blank"
                rel="noreferrer"
              >
                Open the official website ↗
              </a>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Back to the demonstration
              </Button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </dialog>
    </>
  );
}
