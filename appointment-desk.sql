CREATE TABLE visits (
  access_hash TEXT PRIMARY KEY NOT NULL,
  doctor TEXT NOT NULL,
  day TEXT NOT NULL,
  time TEXT NOT NULL,
  UNIQUE (doctor, day, time)
);
