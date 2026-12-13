CREATE TABLE lightbulb_runtime (
  id integer PRIMARY KEY CHECK (id = 1),
  version integer NOT NULL CHECK (version > 0),
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
INSERT INTO lightbulb_runtime (id, version) VALUES (1, 1);
