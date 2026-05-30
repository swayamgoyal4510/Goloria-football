-- ============================================================
-- Football Intelligence Platform — Initial Schema
-- Migration: 0001_initial_schema.sql
-- Applied:   npx wrangler d1 migrations apply football-intelligence --local
--            npx wrangler d1 migrations apply football-intelligence --remote
--
-- Design principles:
--   • All primary keys are TEXT slugs (e.g. 'wc-2022', 'argentina')
--     for human-readable URLs and stable cross-table references.
--   • Schema is competition-agnostic — every table uses competition_id
--     and season_id FKs, so adding UCL/PL/etc. requires only new rows,
--     not schema changes.
--   • D1 is SQLite-based: no SERIAL/AUTO_INCREMENT, no BOOLEAN type
--     (use INTEGER 0/1), TEXT for dates (ISO 8601 strings).
--   • Foreign key enforcement is opt-in in SQLite; enabled per-connection
--     in db.ts via PRAGMA foreign_keys = ON.
-- ============================================================

-- ────────────────────────────────────────────────────────────
-- Competitions
-- One row per competition. Only 'world-cup' is seeded in MVP;
-- the structure supports UCL, PL, La Liga, etc. with no changes.
-- ────────────────────────────────────────────────────────────
CREATE TABLE competitions (
    id          TEXT PRIMARY KEY,             -- 'world-cup', 'ucl', 'premier-league'
    name        TEXT NOT NULL,                -- 'FIFA World Cup'
    short_name  TEXT NOT NULL,                -- 'World Cup'
    code        TEXT NOT NULL UNIQUE,         -- 'WC', 'UCL', 'PL'
    type        TEXT NOT NULL DEFAULT 'TOURNAMENT',  -- 'TOURNAMENT' | 'LEAGUE' | 'CUP'
    region      TEXT,                         -- 'World', 'Europe', 'England'
    emblem_url  TEXT,
    accent_hsl  TEXT,                         -- CSS HSL value e.g. '45 90% 55%'
    created_at  TEXT DEFAULT (datetime('now'))
);

-- ────────────────────────────────────────────────────────────
-- Seasons / Editions
-- One row per competition-year pair.
-- For World Cup: 'wc-1998', 'wc-2002', ... 'wc-2022'.
-- For leagues: 'premier-league-2024-25'.
-- ────────────────────────────────────────────────────────────
CREATE TABLE seasons (
    id               TEXT PRIMARY KEY,        -- 'wc-2022'
    competition_id   TEXT NOT NULL REFERENCES competitions(id),
    label            TEXT NOT NULL,           -- '2022', '2024-25'
    year             INTEGER NOT NULL,        -- 2022 (start year for split seasons)
    start_date       TEXT,                    -- '2022-11-20'
    end_date         TEXT,                    -- '2022-12-18'
    host_country     TEXT,                    -- 'Qatar' (tournaments only)
    winner_team_id   TEXT,                    -- 'argentina'
    runner_up_id     TEXT,                    -- 'france'
    third_place_id   TEXT,                    -- 'croatia'
    golden_boot      TEXT,                    -- 'Kylian Mbappé' (plain text, not FK)
    golden_ball      TEXT,                    -- 'Lionel Messi'
    golden_glove     TEXT,                    -- 'Emiliano Martínez'
    total_goals      INTEGER,
    total_matches    INTEGER,
    total_attendance INTEGER,
    is_current       INTEGER DEFAULT 0,       -- 1 = currently active season
    created_at       TEXT DEFAULT (datetime('now'))
);

CREATE INDEX idx_seasons_competition ON seasons(competition_id);
CREATE INDEX idx_seasons_year        ON seasons(year);

-- ────────────────────────────────────────────────────────────
-- Teams
-- Shared across all competitions and seasons.
-- A team row is created once; it appears in many seasons.
-- ────────────────────────────────────────────────────────────
CREATE TABLE teams (
    id            TEXT PRIMARY KEY,           -- 'argentina', 'real-madrid'
    name          TEXT NOT NULL,              -- 'Argentina'
    short_name    TEXT NOT NULL,              -- 'Argentina'
    tla           TEXT NOT NULL,              -- 'ARG' (3-letter code)
    type          TEXT NOT NULL DEFAULT 'NATIONAL',  -- 'NATIONAL' | 'CLUB'
    country       TEXT,                       -- 'Argentina'
    crest_url     TEXT,                       -- URL to badge image
    confederation TEXT,                       -- 'CONMEBOL', 'UEFA', 'CAF', 'AFC', 'CONCACAF', 'OFC'
    founded       INTEGER,                    -- year
    venue         TEXT,                       -- home stadium name
    coach         TEXT,                       -- current coach name (plain text)
    created_at    TEXT DEFAULT (datetime('now'))
);

-- ────────────────────────────────────────────────────────────
-- Groups
-- 8 groups per WC edition (Group A–H).
-- Also used for UCL league phase groupings when added.
-- ────────────────────────────────────────────────────────────
CREATE TABLE groups (
    id         TEXT PRIMARY KEY,              -- 'wc-2022-group-a'
    season_id  TEXT NOT NULL REFERENCES seasons(id),
    name       TEXT NOT NULL,                 -- 'Group A'
    sort_order INTEGER DEFAULT 0              -- 0=A, 1=B, ... 7=H
);

CREATE INDEX idx_groups_season ON groups(season_id);

-- ────────────────────────────────────────────────────────────
-- Standings
-- One row per team per group.
-- For WC: 4 teams × 8 groups = 32 rows per edition.
-- ────────────────────────────────────────────────────────────
CREATE TABLE standings (
    id              TEXT PRIMARY KEY,         -- 'wc-2022-group-a-qatar'
    group_id        TEXT NOT NULL REFERENCES groups(id),
    season_id       TEXT NOT NULL REFERENCES seasons(id),
    team_id         TEXT NOT NULL REFERENCES teams(id),
    position        INTEGER NOT NULL,         -- 1–4
    played          INTEGER DEFAULT 0,
    won             INTEGER DEFAULT 0,
    drawn           INTEGER DEFAULT 0,
    lost            INTEGER DEFAULT 0,
    goals_for       INTEGER DEFAULT 0,
    goals_against   INTEGER DEFAULT 0,
    goal_difference INTEGER DEFAULT 0,
    points          INTEGER DEFAULT 0,
    form            TEXT                      -- e.g. 'W,D,L' (comma-separated)
);

CREATE INDEX idx_standings_group  ON standings(group_id);
CREATE INDEX idx_standings_season ON standings(season_id);
CREATE INDEX idx_standings_team   ON standings(team_id);

-- ────────────────────────────────────────────────────────────
-- Matches
-- 64 matches per WC edition.
-- stage values: 'GROUP' | 'ROUND_OF_16' | 'QUARTER_FINAL' |
--               'SEMI_FINAL' | 'THIRD_PLACE' | 'FINAL'
-- winner values: 'HOME' | 'AWAY' | 'DRAW' | NULL (not yet played)
-- status values: 'FINISHED' | 'SCHEDULED' | 'LIVE' | 'POSTPONED'
-- ────────────────────────────────────────────────────────────
CREATE TABLE matches (
    id           TEXT PRIMARY KEY,            -- 'wc-2022-final', 'wc-2022-group-a-1'
    season_id    TEXT NOT NULL REFERENCES seasons(id),
    stage        TEXT NOT NULL,               -- see stage values above
    group_id     TEXT REFERENCES groups(id),  -- NULL for knockout matches
    matchday     INTEGER,                     -- 1–3 for group stage
    home_team_id TEXT NOT NULL REFERENCES teams(id),
    away_team_id TEXT NOT NULL REFERENCES teams(id),
    home_score   INTEGER,                     -- NULL = not yet played
    away_score   INTEGER,
    home_pen     INTEGER,                     -- penalty shootout score (if applicable)
    away_pen     INTEGER,
    winner       TEXT,                        -- 'HOME' | 'AWAY' | 'DRAW' | NULL
    status       TEXT NOT NULL DEFAULT 'FINISHED',
    utc_date     TEXT NOT NULL,               -- ISO 8601: '2022-12-18T15:00:00Z'
    venue        TEXT,                        -- 'Lusail Stadium'
    city         TEXT,                        -- 'Lusail'
    attendance   INTEGER,
    referee      TEXT,
    created_at   TEXT DEFAULT (datetime('now'))
);

CREATE INDEX idx_matches_season ON matches(season_id);
CREATE INDEX idx_matches_stage  ON matches(season_id, stage);
CREATE INDEX idx_matches_home   ON matches(home_team_id);
CREATE INDEX idx_matches_away   ON matches(away_team_id);
CREATE INDEX idx_matches_date   ON matches(utc_date);
CREATE INDEX idx_matches_group  ON matches(group_id);

-- ────────────────────────────────────────────────────────────
-- Players
-- Shared across seasons. One row per real-world person.
-- ────────────────────────────────────────────────────────────
CREATE TABLE players (
    id          TEXT PRIMARY KEY,             -- 'lionel-messi', 'kylian-mbappe'
    name        TEXT NOT NULL,               -- 'Lionel Messi'
    nationality TEXT,                         -- 'Argentina'
    position    TEXT,                         -- 'Forward' | 'Midfielder' | 'Defender' | 'Goalkeeper'
    birth_date  TEXT,                         -- '1987-06-24'
    created_at  TEXT DEFAULT (datetime('now'))
);

-- ────────────────────────────────────────────────────────────
-- Player Stats (per player per season)
-- One row per player per competition season.
-- Used for top scorers, assists leaderboards, etc.
-- ────────────────────────────────────────────────────────────
CREATE TABLE player_stats (
    id           TEXT PRIMARY KEY,            -- 'wc-2022-kylian-mbappe'
    season_id    TEXT NOT NULL REFERENCES seasons(id),
    player_id    TEXT NOT NULL REFERENCES players(id),
    team_id      TEXT NOT NULL REFERENCES teams(id),
    appearances  INTEGER DEFAULT 0,
    goals        INTEGER DEFAULT 0,
    assists      INTEGER DEFAULT 0,
    yellow_cards INTEGER DEFAULT 0,
    red_cards    INTEGER DEFAULT 0,
    minutes      INTEGER DEFAULT 0
);

CREATE INDEX idx_pstats_season ON player_stats(season_id);
CREATE INDEX idx_pstats_player ON player_stats(player_id);
CREATE INDEX idx_pstats_goals  ON player_stats(season_id, goals DESC);

-- ────────────────────────────────────────────────────────────
-- Match Events (goals, cards, substitutions per match)
-- Optional enrichment — populates match detail pages.
-- type values: 'GOAL' | 'OWN_GOAL' | 'PENALTY_GOAL' |
--              'PENALTY_MISS' | 'YELLOW' | 'RED' | 'RED_YELLOW' |
--              'SUB_IN' | 'SUB_OUT'
-- ────────────────────────────────────────────────────────────
CREATE TABLE match_events (
    id               TEXT PRIMARY KEY,
    match_id         TEXT NOT NULL REFERENCES matches(id),
    minute           INTEGER NOT NULL,
    extra_minute     INTEGER,                 -- added time (e.g. 90+3 → minute=90, extra_minute=3)
    type             TEXT NOT NULL,           -- see type values above
    player_id        TEXT REFERENCES players(id),
    assist_player_id TEXT REFERENCES players(id),
    team_id          TEXT NOT NULL REFERENCES teams(id),
    detail           TEXT                     -- 'Left foot', 'Header', 'Tiki-taka', etc.
);

CREATE INDEX idx_events_match ON match_events(match_id);
CREATE INDEX idx_events_type  ON match_events(type);
