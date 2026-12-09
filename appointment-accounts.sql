CREATE TABLE accounts (id TEXT PRIMARY KEY, handle TEXT NOT NULL UNIQUE, salt TEXT, proof TEXT, recovery TEXT, version INTEGER NOT NULL DEFAULT 0);
--> statement-breakpoint
CREATE TABLE account_sessions (digest TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id), version INTEGER NOT NULL, expires INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX session_expiry ON account_sessions(expires);
--> statement-breakpoint
CREATE TABLE login_limits (id TEXT PRIMARY KEY, count INTEGER NOT NULL, expires INTEGER NOT NULL);
--> statement-breakpoint
ALTER TABLE visits ADD COLUMN account_id TEXT REFERENCES accounts(id);
--> statement-breakpoint
CREATE INDEX account_visits ON visits(account_id);
