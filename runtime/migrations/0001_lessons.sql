CREATE TABLE lightbulb_lessons (
  id uuid PRIMARY KEY,
  owner_hash char(64) NOT NULL,
  state jsonb NOT NULL,
  version integer NOT NULL DEFAULT 0 CHECK (version >= 0),
  turns integer NOT NULL DEFAULT 0 CHECK (turns BETWEEN 0 AND 20),
  last_turn timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL DEFAULT now() + interval '7 days'
);
--> statement-breakpoint
CREATE INDEX lightbulb_lessons_owner ON lightbulb_lessons(owner_hash, expires_at);
--> statement-breakpoint
CREATE INDEX lightbulb_lessons_expiry ON lightbulb_lessons(expires_at);
--> statement-breakpoint
UPDATE lightbulb_runtime SET version = 2 WHERE id = 1;
