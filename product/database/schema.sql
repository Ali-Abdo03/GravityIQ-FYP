-- Leagues table
CREATE TABLE IF NOT EXISTS leagues (
  id INTEGER PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50),
  logo TEXT,
  country_name VARCHAR(255),
  country_code VARCHAR(10)
);

-- Teams table
CREATE TABLE IF NOT EXISTS teams (
  id INTEGER PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  logo TEXT,
  league_id INTEGER REFERENCES leagues(id)
);

-- Matches table
CREATE TABLE IF NOT EXISTS matches (
  id INTEGER PRIMARY KEY,
  league_id INTEGER REFERENCES leagues(id),
  home_team VARCHAR(255) NOT NULL,
  away_team VARCHAR(255) NOT NULL,
  date TIMESTAMP,
  status VARCHAR(50)
);

-- Indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_matches_league ON matches(league_id);
CREATE INDEX IF NOT EXISTS idx_teams_league ON teams(league_id);
